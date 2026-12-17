import http from 'http';
import { execSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const cmsRootDir = path.resolve(__dirname, '..');

const PORT = 8788;
const HOST = '127.0.0.1';
const defaultNeutralRepo = '/Users/bmo/code/websites-git-repos/brainendeavor.com';

function resolveRepoForSite(siteId?: string, declaredRepo?: string): string {
  const candidates = [
    declaredRepo,
    siteId ? path.resolve('/Users/bmo/code/websites-git-repos', siteId) : null,
    defaultNeutralRepo,
  ].filter(Boolean) as string[];

  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, '.git'))) {
      return candidate;
    }
  }
  return declaredRepo || defaultNeutralRepo;
}

function parseJsonBody(req: http.IncomingMessage): Promise<any> {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(data || '{}'));
      } catch {
        resolve({});
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  // Set CORS headers so Studio UI and Worker can call the bridge
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = req.url || '/';

  // 1. Health check
  if (url === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(
      JSON.stringify({
        status: 'ok',
        bridge: 'slottd-git-bridge',
        port: PORT,
        pid: process.pid,
        endpoints: ['/exec/release', '/exec/fetch', '/exec/diff', '/exec/load', '/exec/setup-repo', '/exec/tag-details'],
      })
    );
    return;
  }

  // 1b. Graceful shutdown (loopback-only, used when replacing a stale bridge)
  if (url === '/shutdown' && req.method === 'POST') {
    const remote = req.socket.remoteAddress || '';
    if (remote !== '127.0.0.1' && remote !== '::1' && remote !== '::ffff:127.0.0.1') {
      res.writeHead(403, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Forbidden' }));
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'shutting_down', pid: process.pid }));
    setTimeout(() => {
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(0), 500).unref();
    }, 25);
    return;
  }

  // 2. Execute release (Export from D1, commit, tag, push via host SSH)
  if (url === '/exec/release' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const siteId = body.siteId?.trim();
    if (!siteId) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: "siteId is required for Git release operations; the 'default' site concept has been abolished." }));
      return;
    }
    const repoPath = resolveRepoForSite(siteId, body.repoPath?.trim());
    if (!repoPath) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: "repoPath is required for Git release operations." }));
      return;
    }

    const tag = body.tag || `release-${Date.now()}`;
    const message = body.message || `chore(content): release snapshot ${tag}`;
    const push = body.push !== false;
    const remoteUrl = body.url?.trim();
    const branch = body.branch?.trim() || 'main';

    let outputLog = '';

    try {
      const hasLocalGit = fs.existsSync(path.join(repoPath, '.git'));
      let workingDir = repoPath;
      let tempDir: string | null = null;

      if (!hasLocalGit) {
        if (!remoteUrl) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: false,
            error: `Declared repository '${repoPath}' has no .git directory and no remote URL was provided for an ephemeral clone.`,
          }));
          return;
        }
        tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'slottd-bridge-release-'));
        workingDir = tempDir;
        outputLog += `⚡ [Bridge] No local clone declared at ${repoPath}. Using ephemeral scratch clone at ${tempDir}.\n`;
        execSync(`git clone --depth 1 --branch "${branch}" "${remoteUrl}" "${tempDir}"`, { encoding: 'utf8' });
      } else {
        outputLog += `📂 [Bridge] Releasing directly in local repository: ${repoPath}\n`;
      }

      const force = body.force === true || body.useLocal === true;

      if (hasLocalGit && push) {
        try {
          execSync(`git -C "${workingDir}" fetch origin "${branch}"`, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'] });
          const behindCount = parseInt(
            execSync(`git -C "${workingDir}" rev-list --count HEAD..origin/"${branch}"`, { encoding: 'utf8' }).trim(),
            10
          ) || 0;

          if (behindCount > 0) {
            const diffFiles = execSync(`git -C "${workingDir}" diff --name-only HEAD..origin/"${branch}"`, { encoding: 'utf8' })
              .trim()
              .split('\n')
              .map(f => f.trim())
              .filter(Boolean);

            const conflictingFiles = diffFiles.filter(f => f.endsWith('.json') || f.endsWith('.md'));
            if (conflictingFiles.length > 0 && !force) {
              res.writeHead(409, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: false,
                conflict: true,
                conflictingFiles,
                remoteCommits: behindCount,
                message: `Upstream changes detected in ${conflictingFiles.length} document(s). Choose resolution: Overwrite Remote (Use Local) or Save as Draft (Safe).`,
              }));
              return;
            }

            if (conflictingFiles.length === 0) {
              outputLog += `[Bridge] Fast-forwarding upstream disjoint changes (${diffFiles.join(', ')})...\n`;
              execSync(`git -C "${workingDir}" merge --ff-only origin/"${branch}"`, { encoding: 'utf8' });
            }
          }
        } catch (fetchErr: any) {
          outputLog += `[Bridge] Upstream drift check notice: ${fetchErr.message}\n`;
        }
      }

      // Step A: Trigger fresh export from D1 to content files
      outputLog += `[Bridge] Exporting active D1 database to ${workingDir} (site: ${siteId})...\n`;
      try {
        const exportOutput = execSync(`npx tsx scripts/sync-git.ts --export --site=${siteId}`, {
          cwd: cmsRootDir,
          encoding: 'utf8',
        });
        outputLog += exportOutput.trim() + '\n';
      } catch (exportErr: any) {
        outputLog += `[Notice] Export warning: ${exportErr.message}\n`;
      }

      // Step B: Git add, commit, tag
      outputLog += `[Bridge] Staging changes in ${workingDir}...\n`;
      execSync(`git -C "${workingDir}" add -A`, { encoding: 'utf8' });

      outputLog += `[Bridge] Creating commit...\n`;
      const commitRes = execSync(
        `git -C "${workingDir}" commit -m "${message.replace(/"/g, '\\"')}" || true`,
        { encoding: 'utf8' }
      );
      if (commitRes.trim()) outputLog += commitRes.trim() + '\n';

      outputLog += `[Bridge] Creating annotated tag '${tag}'...\n`;
      const tagRes = execSync(
        `git -C "${workingDir}" tag -a "${tag.replace(/"/g, '\\"')}" -m "${message.replace(/"/g, '\\"')}" || true`,
        { encoding: 'utf8' }
      );
      if (tagRes.trim()) outputLog += tagRes.trim() + '\n';

      // Step C: Push via host SSH key
      if (push) {
        outputLog += `[Bridge] Pushing commit and tag to Git remote...\n`;
        const forceFlag = force ? ' --force-with-lease' : '';
        const pushRes = execSync(
          `git -C "${workingDir}" push${forceFlag} origin HEAD && git -C "${workingDir}" push origin "${tag.replace(/"/g, '\\"')}"`,
          { encoding: 'utf8' }
        );
        if (pushRes.trim()) outputLog += pushRes.trim() + '\n';
        outputLog += `✅ Release '${tag}' successfully pushed to remote!\n`;
      } else {
        outputLog += `✓ Tagged locally (push skipped per options).\n`;
      }

      // Step D: Record git_release in activity_log
      try {
        const detailsJson = JSON.stringify({ tag, branch, isLocal: hasLocalGit, pushed: push }).replace(/'/g, "''");
        execSync(
          `npx wrangler d1 execute DB --local --command="INSERT INTO activity_log (id, site_id, timestamp, actor, action, collection, document_id, document_title, details) VALUES ('act_${Date.now()}', '${siteId}', ${Date.now()}, 'bridge@localhost', 'git_release', '_git', '${tag}', 'Release ${tag}', '${detailsJson}');"`,
          { cwd: cmsRootDir, encoding: 'utf8' }
        );
      } catch (logErr: any) {
        outputLog += `[Notice] git_release activity log notice: ${logErr.message}\n`;
      }

      if (tempDir && fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true, force: true });
      }

      const successMsg = hasLocalGit
        ? `Successfully created and pushed release '${tag}' directly in local repository (${repoPath})!`
        : `Successfully created and pushed release '${tag}' via ephemeral scratch clone!`;

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          success: true,
          isLocal: hasLocalGit,
          message: successMsg,
          output: outputLog.trim(),
        })
      );
    } catch (err: any) {
      const errDetail = err.stdout || err.stderr || err.message;
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          success: false,
          error: `Git operation failed: ${err.message}`,
          output: outputLog + '\n' + errDetail,
        })
      );
    }
    return;
  }

  // 3. Fetch remote tags
  if (url === '/exec/fetch' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const repoPath = resolveRepoForSite(body.siteId?.trim(), body.repoPath?.trim());
    if (!repoPath) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "repoPath is required" }));
      return;
    }
    try {
      const fetchOutput = execSync(`git -C "${repoPath}" fetch --tags origin`, { encoding: 'utf8' });
      const tagsRaw = execSync(`git -C "${repoPath}" tag -l --sort=-creatordate`, { encoding: 'utf8' });
      const tags = tagsRaw.split('\n').map((t) => t.trim()).filter(Boolean);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, tags, output: fetchOutput || 'Tags fetched successfully.' }));
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message, output: err.stdout || err.stderr || err.message }));
    }
    return;
  }

  // 4. Git diff preview
  if (url === '/exec/diff' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const repoPath = resolveRepoForSite(body.siteId?.trim(), body.repoPath?.trim());
    if (!repoPath) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: "repoPath is required" }));
      return;
    }
    const tag = body.tag || '';
    try {
      const diffOutput = execSync(`git -C "${repoPath}" diff --stat "${tag}"`, { encoding: 'utf8' });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, output: diffOutput || 'Working directory matches tag (0 changes).' }));
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message, output: err.stdout || err.stderr || err.message }));
    }
    return;
  }

  // 5. Setup / Adopt Local Repository (/exec/setup-repo)
  if (url === '/exec/setup-repo' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const remoteUrl = body.remoteUrl?.trim();
    const repoPath = body.repoPath?.trim();
    const branch = body.branch?.trim() || 'main';

    if (!remoteUrl) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'remoteUrl is required' }));
      return;
    }
    if (!repoPath) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'repoPath is required' }));
      return;
    }

    try {
      if (fs.existsSync(path.join(repoPath, '.git'))) {
        // Adopt existing local repo
        try {
          const curRemote = execSync(`git -C "${repoPath}" remote get-url origin`, { encoding: 'utf8' }).trim();
          if (curRemote !== remoteUrl) {
            execSync(`git -C "${repoPath}" remote set-url origin "${remoteUrl}"`);
          }
        } catch {
          execSync(`git -C "${repoPath}" remote add origin "${remoteUrl}"`);
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          isExisting: true,
          repoPath,
          message: `Existing local repository adopted at ${repoPath}`,
        }));
        return;
      }

      // Clone new repo
      fs.mkdirSync(repoPath, { recursive: true });
      execSync(`git clone --branch "${branch}" "${remoteUrl}" "${repoPath}"`, { encoding: 'utf8' });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        isExisting: false,
        repoPath,
        message: `Successfully cloned remote repository into ${repoPath}`,
      }));
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: `Failed to set up repository at ${repoPath}: ${err.message}`,
      }));
    }
    return;
  }

  // 6. Tag details (/exec/tag-details)
  if (url === '/exec/tag-details' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const repoPath = resolveRepoForSite(body.siteId?.trim(), body.repoPath?.trim());
    const tag = body.tag?.trim();
    if (!tag) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'tag is required' }));
      return;
    }
    if (!repoPath || !fs.existsSync(path.join(repoPath, '.git'))) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: `Invalid or missing local repository at ${repoPath}` }));
      return;
    }

    try {
      // 1. Message: Try annotated tag contents first, fallback to commit message
      let message = '';
      try {
        message = execSync(`git -C "${repoPath}" tag -l --format="%(contents)" "${tag.replace(/"/g, '\\"')}"`, { encoding: 'utf8' }).trim();
      } catch {}

      if (!message) {
        try {
          message = execSync(`git -C "${repoPath}" log -1 --format="%B" "${tag.replace(/"/g, '\\"')}"`, { encoding: 'utf8' }).trim();
        } catch {}
      }

      // 2. Metadata (SHA, Author, Date)
      let commitSha: string | undefined;
      let author: string | undefined;
      let date: string | undefined;
      try {
        const metaRaw = execSync(`git -C "${repoPath}" log -1 --format="%H%x1f%an <%ae>%x1f%aI" "${tag.replace(/"/g, '\\"')}"`, { encoding: 'utf8' }).trim();
        const parts = metaRaw.split('\x1f');
        if (parts.length >= 3) {
          commitSha = parts[0];
          author = parts[1];
          date = parts[2];
        }
      } catch {}

      if (!message && !commitSha) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: false,
          error: `Tag ${tag} not found in repository ${repoPath}`,
        }));
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        tag,
        commitSha,
        message: message || `Release ${tag}`,
        author,
        date,
      }));
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: `Failed to retrieve details for tag ${tag}: ${err.message}`,
      }));
    }
    return;
  }

  // 7. Load Tag Content (/exec/load) — Zero working tree contamination via git archive -> temp dir
  if (url === '/exec/load' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const tag = (body.tag || '').trim();
    const repoPath = resolveRepoForSite(body.siteId?.trim(), body.repoPath?.trim());
    const remoteUrl = (body.url || '').trim();
    const contentSubpath = (body.contentPath || '').trim().replace(/^\/+|\/+$/g, '');

    if (!tag) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'tag is required', items: [] }));
      return;
    }

    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'slottd-load-tag-'));
    try {
      let extracted = false;
      const safeTag = tag.replace(/"/g, '\\"');

      if (repoPath && fs.existsSync(path.join(repoPath, '.git'))) {
        let hasLocalTag = false;
        try {
          execSync(`git -C "${repoPath}" rev-parse --verify "refs/tags/${safeTag}"`, { stdio: 'ignore' });
          hasLocalTag = true;
        } catch {
          try {
            execSync(`git -C "${repoPath}" fetch --tags origin`, { stdio: 'ignore' });
            execSync(`git -C "${repoPath}" rev-parse --verify "refs/tags/${safeTag}"`, { stdio: 'ignore' });
            hasLocalTag = true;
          } catch {}
        }

        if (hasLocalTag) {
          execSync(`git -C "${repoPath}" archive "${safeTag}" | tar -x -C "${tempDir}"`, {
            shell: '/bin/sh',
            encoding: 'utf8',
          });
          extracted = true;
        }
      }

      if (!extracted && remoteUrl) {
        execSync(`git clone --depth 1 --branch "${safeTag}" "${remoteUrl.replace(/"/g, '\\"')}" "${tempDir}"`, {
          encoding: 'utf8',
        });
        extracted = true;
      }

      if (!extracted) {
        throw new Error(`Tag '${tag}' not found in local repository '${repoPath}' and could not be cloned from remote.`);
      }

      let baseDir = tempDir;
      if (contentSubpath && fs.existsSync(path.join(tempDir, contentSubpath)) && fs.statSync(path.join(tempDir, contentSubpath)).isDirectory()) {
        baseDir = path.join(tempDir, contentSubpath);
      } else if (fs.existsSync(path.join(tempDir, 'content')) && fs.statSync(path.join(tempDir, 'content')).isDirectory()) {
        baseDir = path.join(tempDir, 'content');
      }

      const ignoredDirs = new Set(['.git', 'node_modules', 'dist', 'src', 'public', 'scripts', 'tests', 'docs', 'packages', 'coverage', '.github']);
      const collections = fs.readdirSync(baseDir).filter((entry) => {
        if (entry.startsWith('.') || ignoredDirs.has(entry)) return false;
        try {
          return fs.statSync(path.join(baseDir, entry)).isDirectory();
        } catch {
          return false;
        }
      });

      const items: any[] = [];
      for (const col of collections) {
        const colDir = path.join(baseDir, col);
        const jsonFiles = fs.readdirSync(colDir).filter((f) => f.endsWith('.json'));
        for (const jsonFile of jsonFiles) {
          let doc: any = null;
          try {
            doc = JSON.parse(fs.readFileSync(path.join(colDir, jsonFile), 'utf8'));
          } catch {
            continue;
          }
          if (!doc || typeof doc !== 'object') continue;

          const slug = doc.slug || jsonFile.replace(/\.json$/, '');
          const customData = doc.data && typeof doc.data === 'object' ? { ...doc.data } : {};
          const companionMdPath = path.join(colDir, `${slug}.md`);
          if (fs.existsSync(companionMdPath)) {
            customData.content = fs.readFileSync(companionMdPath, 'utf8');
          }

          items.push({
            id: doc.id || `doc-${col}-${slug}`,
            collection: col,
            slug,
            title: doc.title || slug,
            status: doc.status || 'published',
            schemaVersion: doc.schema_version || doc.schemaVersion || 1,
            publishAt: doc.publish_at || doc.publishAt || null,
            data: customData,
            createdAt: doc.created_at || doc.createdAt || Date.now(),
            updatedAt: doc.updated_at || doc.updatedAt || Date.now(),
          });
        }
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, items }));
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: false,
        error: `Failed to load tag content: ${err.message}`,
        items: [],
      }));
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Endpoint not found on Git bridge' }));
});

const STRICT_MODE = process.argv.includes('--strict') || process.env.SLOTTD_BRIDGE_STRICT === '1';

async function probeExistingBridge(): Promise<{ bridge?: string; pid?: number } | null> {
  try {
    const res = await fetch(`http://${HOST}:${PORT}/health`, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) return null;
    return (await res.json()) as { bridge?: string; pid?: number };
  } catch {
    return null;
  }
}

function findPidOnPort(port: number): number | null {
  try {
    const out = execSync(`lsof -ti :${port} -sTCP:LISTEN`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    const first = out.split(/\s+/)[0];
    const parsed = Number(first);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

async function replaceStaleBridge(existing: { pid?: number }): Promise<boolean> {
  try {
    const res = await fetch(`http://${HOST}:${PORT}/shutdown`, {
      method: 'POST',
      signal: AbortSignal.timeout(1500),
    });
    if (res.ok) {
      await new Promise((r) => setTimeout(r, 300));
      return true;
    }
  } catch {}

  const targetPid = existing.pid || findPidOnPort(PORT);
  if (targetPid && targetPid !== process.pid) {
    try {
      process.kill(targetPid, 'SIGTERM');
      await new Promise((r) => setTimeout(r, 400));
      return true;
    } catch {}
  }
  return false;
}

let retriedAfterReplace = false;

server.on('error', async (err: NodeJS.ErrnoException) => {
  if (err.code !== 'EADDRINUSE') {
    console.error(`❌ [Git Bridge] Failed to start on http://${HOST}:${PORT}: ${err.message}`);
    process.exit(1);
  }

  const existing = await probeExistingBridge();
  if (existing?.bridge === 'slottd-briefcase') {
    console.log(`ℹ️ [Git Bridge] SlottD Briefcase is already providing the bridge on http://${HOST}:${PORT} — reusing it.`);
    process.exit(0);
  }

  if (existing?.bridge === 'slottd-git-bridge') {
    const stalePid = existing.pid || findPidOnPort(PORT);
    if (STRICT_MODE || retriedAfterReplace) {
      console.error(
        `❌ [Git Bridge] A stale slottd-git-bridge process${stalePid ? ` (PID ${stalePid})` : ''} is already listening on http://${HOST}:${PORT}.` +
        (stalePid ? ` Stop it with: kill ${stalePid}` : '')
      );
      process.exit(1);
    }

    console.log(`♻️ [Git Bridge] Replacing stale slottd-git-bridge${stalePid ? ` (PID ${stalePid})` : ''} on http://${HOST}:${PORT}...`);
    retriedAfterReplace = true;
    const replaced = await replaceStaleBridge(existing);
    if (replaced) {
      server.listen(PORT, HOST);
      return;
    }

    console.error(
      `❌ [Git Bridge] Could not stop stale slottd-git-bridge${stalePid ? ` (PID ${stalePid})` : ''} on port ${PORT}.` +
      (stalePid ? ` Please run: kill ${stalePid}` : '')
    );
    process.exit(1);
  }

  const unknownPid = findPidOnPort(PORT);
  console.error(
    `❌ [Git Bridge] Port ${PORT} is already in use by another process${unknownPid ? ` (PID ${unknownPid})` : ''}. Refusing to start.`
  );
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`🔌 SlottD Universal Git Bridge active on http://${HOST}:${PORT} (PID ${process.pid})`);
  console.log(`   Target Content Repository: ${defaultNeutralRepo}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 500).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
