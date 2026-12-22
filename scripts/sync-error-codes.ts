#!/usr/bin/env tsx
/**
 * Idempotent Error Code Catalog Syncer -> SlottD (/items/error_codes or local D1)
 *
 * Reads a code-adjacent `docs/error-codes.json` (or all default Spectra seed catalogs
 * via `--defaults`) and upserts each entry into SlottD under that product's `site_id`.
 *
 * Usage:
 *   npm run sync:errors -- --file ../SpectraGQL/docs/error-codes.json
 *   npm run sync:errors:defaults -- --api https://cms.example.com
 *   npm run seed:errors   # equivalent to --defaults --local-d1
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_SEED_FILES = [
  'spectragql.error-codes.json',
  'spectraflux.error-codes.json',
  'spectrapg.error-codes.json',
  'spectraconsole.error-codes.json',
];

interface ErrorCodeInput {
  code: string;
  title: string;
  stage: string;
  category?: string;
  severity?: 'error' | 'warning' | 'fatal';
  nature: string;
  causes: string[];
  remedies: string[];
  verification: string;
  related?: string[];
  deprecatedBy?: string | null;
  order?: number;
}

interface ErrorCatalogFile {
  service: string;
  serviceLabel: string;
  siteId: string;
  canonicalBaseUrl: string;
  canonicalPath?: string;
  repoDocUrl?: string;
  errors: ErrorCodeInput[];
}

function parseArgs(argv: string[]) {
  const args: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dry-run') {
      args.dryRun = true;
    } else if (a === '--defaults') {
      args.defaults = true;
    } else if (a === '--local-d1') {
      args.localD1 = true;
    } else if (a === '--remote-d1') {
      args.remoteD1 = true;
    } else if (a.startsWith('--') && i + 1 < argv.length) {
      args[a.slice(2)] = argv[++i];
    }
  }
  return args;
}

function validateCatalog(raw: any, filePath: string): ErrorCatalogFile {
  const required = ['service', 'serviceLabel', 'siteId', 'canonicalBaseUrl', 'errors'];
  for (const field of required) {
    if (!raw || raw[field] === undefined || raw[field] === null || raw[field] === '') {
      throw new Error(`[sync-error-codes] Missing required top-level field "${field}" in ${filePath}`);
    }
  }
  if (!Array.isArray(raw.errors)) {
    throw new Error(`[sync-error-codes] "errors" must be an array in ${filePath}`);
  }

  const seen = new Set<string>();
  for (const err of raw.errors) {
    if (!err.code || !err.title || !err.stage || !err.nature || !err.verification) {
      throw new Error(
        `[sync-error-codes] Error entry "${err.code || '<missing code>'}" is missing required fields in ${filePath}`
      );
    }
    const norm = String(err.code).trim().toUpperCase();
    if (seen.has(norm)) {
      throw new Error(`[sync-error-codes] Duplicate error code "${norm}" in ${filePath}`);
    }
    seen.add(norm);
    if (!Array.isArray(err.causes) || !Array.isArray(err.remedies)) {
      throw new Error(
        `[sync-error-codes] Entry "${norm}" must define "causes" and "remedies" as string arrays`
      );
    }
  }
  return raw as ErrorCatalogFile;
}

function buildPayload(catalog: ErrorCatalogFile, item: ErrorCodeInput, index: number) {
  const code = item.code.trim().toUpperCase();
  const slug = code.toLowerCase();
  const category = item.category || code.split('-')[1] || 'GENERAL';

  return {
    code,
    slug,
    payload: {
      site_id: catalog.siteId,
      slug,
      status: 'published',
      title: item.title,
      data: {
        code,
        slug,
        service: catalog.service,
        serviceLabel: catalog.serviceLabel,
        category,
        stage: item.stage,
        severity: item.severity || 'error',
        title: item.title,
        nature: item.nature,
        causes: JSON.stringify(item.causes),
        remedies: JSON.stringify(item.remedies),
        verification: item.verification,
        related: JSON.stringify(item.related || []),
        canonicalBaseUrl: catalog.canonicalBaseUrl,
        canonicalPath: catalog.canonicalPath || '/docs/errors',
        deprecatedBy: item.deprecatedBy || '',
        repoDocUrl: catalog.repoDocUrl || '',
        order: item.order ?? (index + 1) * 10,
      },
    },
  };
}

function findLocalD1Sqlite(): string {
  const baseDir = path.resolve(
    __dirname,
    '../.wrangler/state/v3/d1/miniflare-D1DatabaseObject'
  );
  if (!fs.existsSync(baseDir)) {
    throw new Error(`Local D1 directory not found: ${baseDir}`);
  }
  const files = fs.readdirSync(baseDir).filter((f) => f.endsWith('.sqlite'));
  if (!files.length) {
    throw new Error('No .sqlite file found in miniflare D1 directory.');
  }
  return path.join(baseDir, files[0]);
}

function syncCatalogToLocalD1(catalog: ErrorCatalogFile, dryRun: boolean) {
  const dbPath = findLocalD1Sqlite();
  console.log(
    `🔄 Seeding ${catalog.errors.length} error codes for ${catalog.serviceLabel} (site_id: ${catalog.siteId}) -> local D1${dryRun ? ' [DRY RUN]' : ''}`
  );

  if (dryRun) {
    for (let i = 0; i < catalog.errors.length; i++) {
      const { code, slug } = buildPayload(catalog, catalog.errors[i], i);
      console.log(`  [dry-run] upsert ${catalog.siteId}/${slug} (${code}: ${catalog.errors[i].title})`);
    }
    return;
  }

  const db = new DatabaseSync(dbPath);
  const now = Date.now();
  const upsert = db.prepare(`
    INSERT INTO documents (
      id, site_id, collection, slug, title, status, schema_version,
      data, draft_status, created_at, updated_at
    ) VALUES (
      ?, ?, 'error_codes', ?, ?, 'published', 1,
      ?, 'none', ?, ?
    )
    ON CONFLICT(site_id, collection, slug) DO UPDATE SET
      title = excluded.title,
      data = excluded.data,
      status = 'published',
      updated_at = excluded.updated_at
  `);

  for (let i = 0; i < catalog.errors.length; i++) {
    const item = catalog.errors[i];
    const { code, slug, payload } = buildPayload(catalog, item, i);
    const id = `err_${catalog.service}_${slug.replace(/[^a-z0-9]+/g, '_')}`;
    upsert.run(
      id,
      payload.site_id,
      payload.slug,
      payload.title,
      JSON.stringify(payload.data),
      now,
      now
    );
    console.log(`  ✓ upserted ${code}`);
  }

  console.log(`✅ Local D1 seed complete for ${catalog.siteId}: ${catalog.errors.length} records.`);
}

function sqlQuote(val: string): string {
  return `'${val.replace(/'/g, "''")}'`;
}

function syncCatalogsToRemoteD1(catalogs: ErrorCatalogFile[], dryRun: boolean) {
  const now = Date.now();
  const statements: string[] = [];

  for (const catalog of catalogs) {
    console.log(
      `🔄 Preparing ${catalog.errors.length} error codes for ${catalog.serviceLabel} (site_id: ${catalog.siteId}) -> remote D1${dryRun ? ' [DRY RUN]' : ''}`
    );
    for (let i = 0; i < catalog.errors.length; i++) {
      const item = catalog.errors[i];
      const { code, slug, payload } = buildPayload(catalog, item, i);
      const id = `err_${catalog.service}_${slug.replace(/[^a-z0-9]+/g, '_')}`;
      if (dryRun) {
        console.log(`  [dry-run] upsert ${catalog.siteId}/${slug} (${code}: ${item.title})`);
        continue;
      }
      statements.push(
        `INSERT INTO documents (id, site_id, collection, slug, title, status, schema_version, data, draft_status, created_at, updated_at) VALUES (${sqlQuote(id)}, ${sqlQuote(payload.site_id)}, 'error_codes', ${sqlQuote(payload.slug)}, ${sqlQuote(payload.title)}, 'published', 1, ${sqlQuote(JSON.stringify(payload.data))}, 'none', ${now}, ${now}) ON CONFLICT(site_id, collection, slug) DO UPDATE SET title = excluded.title, data = excluded.data, status = 'published', updated_at = excluded.updated_at;`
      );
    }
  }

  if (dryRun) return;

  const tmpSql = path.join(os.tmpdir(), `slottd-sync-errors-${now}.sql`);
  try {
    fs.writeFileSync(tmpSql, statements.join('\n') + '\n', 'utf8');
    execFileSync(
      'npx',
      [
        'wrangler',
        'd1',
        'execute',
        'brainendeavor-slottd-db',
        '--remote',
        '--yes',
        '-c',
        'wrangler.overrides.toml',
        '--file',
        tmpSql,
      ],
      { cwd: path.resolve(__dirname, '..'), stdio: 'inherit' }
    );
    console.log(`✅ Remote D1 sync complete: ${statements.length} error codes upserted.`);
  } finally {
    if (fs.existsSync(tmpSql)) fs.unlinkSync(tmpSql);
  }
}

async function syncCatalogToApi(
  catalog: ErrorCatalogFile,
  apiUrl: string,
  headers: Record<string, string>,
  dryRun: boolean
) {
  console.log(
    `🔄 Syncing ${catalog.errors.length} error codes for ${catalog.serviceLabel} (site_id: ${catalog.siteId}) -> ${apiUrl}${dryRun ? ' [DRY RUN]' : ''}`
  );

  let created = 0;
  let updated = 0;

  for (let i = 0; i < catalog.errors.length; i++) {
    const item = catalog.errors[i];
    const { code, slug, payload } = buildPayload(catalog, item, i);

    if (dryRun) {
      console.log(`  [dry-run] upsert ${catalog.siteId}/${slug} (${code}: ${item.title})`);
      continue;
    }

    const lookupUrl = `${apiUrl}/items/error_codes?filter[site_id][_eq]=${encodeURIComponent(catalog.siteId)}&filter[slug][_eq]=${encodeURIComponent(slug)}&limit=1`;
    const lookupRes = await fetch(lookupUrl, { headers });
    if (!lookupRes.ok) {
      throw new Error(`Failed querying ${lookupUrl}: HTTP ${lookupRes.status} ${await lookupRes.text()}`);
    }
    const lookupJson: any = await lookupRes.json();
    const existing = Array.isArray(lookupJson.data) ? lookupJson.data[0] : null;

    if (existing?.id) {
      const patchRes = await fetch(`${apiUrl}/items/error_codes/${existing.id}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(payload),
      });
      if (!patchRes.ok) {
        throw new Error(`Failed updating ${code} (${existing.id}): HTTP ${patchRes.status} ${await patchRes.text()}`);
      }
      updated++;
      console.log(`  ✓ updated ${code} (${existing.id})`);
    } else {
      const postRes = await fetch(`${apiUrl}/items/error_codes`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      if (!postRes.ok) {
        throw new Error(`Failed creating ${code}: HTTP ${postRes.status} ${await postRes.text()}`);
      }
      created++;
      console.log(`  + created ${code}`);
    }
  }

  console.log(`✅ Sync complete for ${catalog.siteId}: ${created} created, ${updated} updated.`);
}

function loadDevVarsToken(): string {
  const devVarsPath = path.resolve(__dirname, '../.dev.vars');
  if (!fs.existsSync(devVarsPath)) return '';
  const content = fs.readFileSync(devVarsPath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    if (key === 'ADMIN_API_KEY' || key === 'CMS_API_KEY') {
      return trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    }
  }
  return '';
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const fileArg = args.file as string | undefined;
  const useDefaults = Boolean(args.defaults);
  const useLocalD1 = Boolean(args.localD1);
  const useRemoteD1 = Boolean(args.remoteD1);
  const dryRun = Boolean(args.dryRun);

  if (!fileArg && !useDefaults) {
    console.error(
      'Usage: npm run sync:errors -- (--file <path/to/error-codes.json> | --defaults) [--local-d1 | --remote-d1 | --api URL] [--dry-run]'
    );
    process.exit(1);
  }

  const targetFiles: string[] = [];
  if (useDefaults) {
    const seedDir = path.resolve(__dirname, '../../websites/_shared/spectra-docs/seed');
    for (const filename of DEFAULT_SEED_FILES) {
      const fullPath = path.join(seedDir, filename);
      if (!fs.existsSync(fullPath)) {
        throw new Error(`[sync-error-codes] Default seed catalog not found: ${fullPath}`);
      }
      targetFiles.push(fullPath);
    }
  }
  if (fileArg) {
    targetFiles.push(path.resolve(process.cwd(), fileArg));
  }

  const apiUrl = String(args.api || process.env.CMS_API_URL || 'http://127.0.0.1:8787').replace(/\/+$/, '');
  const token = String(
    args.token || process.env.ADMIN_API_KEY || process.env.CMS_API_KEY || loadDevVarsToken()
  );
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const catalogs: ErrorCatalogFile[] = [];
  for (const resolvedFile of targetFiles) {
    const rawJson = JSON.parse(fs.readFileSync(resolvedFile, 'utf8'));
    catalogs.push(validateCatalog(rawJson, resolvedFile));
  }

  if (useRemoteD1) {
    syncCatalogsToRemoteD1(catalogs, dryRun);
    return;
  }

  for (const catalog of catalogs) {
    if (useLocalD1) {
      syncCatalogToLocalD1(catalog, dryRun);
    } else {
      await syncCatalogToApi(catalog, apiUrl, headers, dryRun);
    }
  }
}

main().catch((err) => {
  console.error('❌ Sync failed:', err);
  process.exit(1);
});
