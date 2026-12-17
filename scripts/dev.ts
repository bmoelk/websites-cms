import { spawn, type ChildProcess } from 'child_process';

const BRIDGE_HEALTH_URL = 'http://127.0.0.1:8788/health';
const extraArgs = process.argv.slice(2);
const bridgeArgs = ['tsx', 'scripts/git-bridge.ts', ...(extraArgs.includes('--strict') ? ['--strict'] : [])];

let bridgeProc: ChildProcess | null = null;
let wranglerProc: ChildProcess | null = null;
let shuttingDown = false;

function cleanup(exitCode?: number) {
  if (shuttingDown) return;
  shuttingDown = true;

  if (bridgeProc && !bridgeProc.killed && bridgeProc.exitCode === null) {
    try {
      bridgeProc.kill('SIGTERM');
    } catch {}
  }
  if (wranglerProc && !wranglerProc.killed && wranglerProc.exitCode === null) {
    try {
      wranglerProc.kill('SIGTERM');
    } catch {}
  }

  if (exitCode !== undefined) {
    setTimeout(() => process.exit(exitCode), 150).unref();
  }
}

process.on('SIGINT', () => cleanup(130));
process.on('SIGTERM', () => cleanup(143));

async function waitForBridgeReady(child: ChildProcess, timeoutMs = 8000): Promise<void> {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      if (child.exitCode !== 0) {
        throw new Error(`Git Bridge exited with code ${child.exitCode}. Aborting dev startup.`);
      }
      // Exit code 0 means Rust Briefcase is already providing the bridge on 8788
      const res = await fetch(BRIDGE_HEALTH_URL, { signal: AbortSignal.timeout(1000) }).catch(() => null);
      if (res && res.ok) return;
      throw new Error('Git Bridge exited cleanly, but http://127.0.0.1:8788/health is not responding.');
    }

    try {
      const res = await fetch(BRIDGE_HEALTH_URL, { signal: AbortSignal.timeout(800) });
      if (res.ok) {
        const json = (await res.json()) as { bridge?: string; pid?: number };
        // Ensure we are talking to our newly spawned bridge (or Rust Briefcase), not an old process mid-shutdown
        if (json.bridge === 'slottd-briefcase' || (json.bridge === 'slottd-git-bridge' && json.pid)) {
          return;
        }
      }
    } catch {}

    await new Promise((r) => setTimeout(r, 200));
  }

  throw new Error('Timed out waiting for Git Bridge on http://127.0.0.1:8788/health.');
}

async function main() {
  bridgeProc = spawn('npx', bridgeArgs, { stdio: 'inherit' });

  try {
    await waitForBridgeReady(bridgeProc);
  } catch (err: any) {
    console.error(`❌ [dev] ${err.message}`);
    cleanup(1);
    return;
  }

  wranglerProc = spawn('npx', ['wrangler', 'dev', '--port', '8787', '--ip', '127.0.0.1'], {
    stdio: 'inherit',
  });

  wranglerProc.on('exit', (code) => {
    cleanup(code ?? 0);
  });

  wranglerProc.on('error', (err) => {
    console.error(`❌ [dev] Failed to launch wrangler dev: ${err.message}`);
    cleanup(1);
  });
}

main();
