#!/usr/bin/env tsx
/**
 * Idempotent Error Code Catalog Syncer -> SlottD (/items/error_codes)
 *
 * Reads a code-adjacent `docs/error-codes.json` from a Spectra product repo
 * and upserts each entry into SlottD under that product's `site_id`.
 *
 * Usage:
 *   npm run sync:errors -- --file ../SpectraGQL/docs/error-codes.json
 *   npm run sync:errors -- --file ../SpectraGQL/docs/error-codes.json --api https://cms.example.com --dry-run
 */
import fs from 'node:fs';
import path from 'node:path';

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

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const fileArg = args.file as string | undefined;
  if (!fileArg) {
    console.error('Usage: npm run sync:errors -- --file <path/to/error-codes.json> [--api URL] [--dry-run]');
    process.exit(1);
  }

  const resolvedFile = path.resolve(process.cwd(), fileArg);
  const rawJson = JSON.parse(fs.readFileSync(resolvedFile, 'utf8'));
  const catalog = validateCatalog(rawJson, resolvedFile);

  const apiUrl = String(args.api || process.env.CMS_API_URL || 'http://127.0.0.1:8787').replace(/\/+$/, '');
  const token = String(args.token || process.env.ADMIN_API_KEY || process.env.CMS_API_KEY || '');
  const dryRun = Boolean(args.dryRun);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  console.log(
    `🔄 Syncing ${catalog.errors.length} error codes for ${catalog.serviceLabel} (site_id: ${catalog.siteId}) -> ${apiUrl}${dryRun ? ' [DRY RUN]' : ''}`
  );

  let created = 0;
  let updated = 0;

  for (let i = 0; i < catalog.errors.length; i++) {
    const item = catalog.errors[i];
    const code = item.code.trim().toUpperCase();
    const slug = code.toLowerCase();
    const category = item.category || code.split('-')[1] || 'GENERAL';

    const payload = {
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
        order: item.order ?? (i + 1) * 10,
      },
    };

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

main().catch((err) => {
  console.error('❌ Sync failed:', err);
  process.exit(1);
});
