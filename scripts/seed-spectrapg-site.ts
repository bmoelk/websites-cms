import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Seed script for spectrapg.dev content in local Miniflare D1 SQLite.
 * Run from websites-cms:
 *   node --experimental-strip-types scripts/seed-spectrapg-site.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'spectrapg.dev';
  collection: string;
  slug: string;
  title: string;
  data: Record<string, any>;
}

const records: SeedRecord[] = [
  // =========================================================================
  // SITE SETTINGS & MASTER PAGE
  // =========================================================================
  {
    id: 'spg_settings_default',
    site_id: 'spectrapg.dev',
    collection: 'site_settings',
    slug: 'default',
    title: 'SpectraPG Site Settings',
    data: {
      title: 'SpectraPG Site Settings',
      slug: 'default',
      siteTitle: 'SpectraPG',
      tagline: 'Drop-In PostgreSQL Pooling, Observability & Instant REST',
      defaultMetaDescription:
        'Zero-touch 100% PgBouncer-compatible PostgreSQL proxy and execution appliance built in Rust with global statement caching, zero-overhead wire observability, and direct-to-pool PostgREST.',
      githubUrl: 'https://github.com/brainendeavor/SpectraPG',
      docsUrl: 'https://github.com/brainendeavor/SpectraPG#readme',
      copyrightText: 'MIT License © 2026 BrainEndeavor LLC. All rights reserved.',
    },
  },
  {
    id: 'spg_page_home',
    site_id: 'spectrapg.dev',
    collection: 'pages',
    slug: 'home',
    title: 'SpectraPG — Drop-In PostgreSQL Pooling, Observability & Instant REST',
    data: {
      title: 'SpectraPG — Drop-In PostgreSQL Pooling, Observability & Instant REST',
      slug: 'home',
      badgeText: 'PGv3 · RUST',
      subtitle: 'Zero-touch 100% PgBouncer-compatible PostgreSQL proxy and execution appliance.',
      description:
        'Transaction pooling, global statement caching, zero-overhead wire observability, and direct-to-pool PostgREST in a single Rust binary.',
      content: 'SpectraPG is a standalone-first PostgreSQL wire pooler and execution appliance.',
      template: 'standard',
    },
  },

  // =========================================================================
  // PAGE SECTIONS (home)
  // =========================================================================
  {
    id: 'spg_sec_hero',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Drop-In PostgreSQL Pooling + Observability + Instant REST',
    data: {
      title: 'Drop-In PostgreSQL Pooling + Observability + Instant REST',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: '100% PGBOUNCER DROP-IN · ZERO APP CHANGES · BUILT IN RUST',
      description:
        'Point any ORM, driver, or psql session at SpectraPG for multiplexed transaction pooling, global prepared statement caching, zero-overhead wire diagnostics, and direct-to-pool PostgREST in one binary.',
      primaryCtaText: 'Quick Start & Config',
      primaryCtaUrl: '#showcase',
      secondaryCtaText: 'Explore Architecture',
      secondaryCtaUrl: '#architecture',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_specs',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-specs',
    title: 'Engineered for Zero-Touch Wire Precision',
    data: {
      title: 'Engineered for Zero-Touch Wire Precision',
      slug: 'home-specs',
      pageSlug: 'home',
      sectionKey: 'specs',
      badgeText: 'APPLIANCE SPECIFICATIONS',
      description:
        'Every architectural decision keeps the PGv3 execution path lean, deterministic, and isolated—moving heavy diagnostics completely off the hot path.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_capabilities',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-capabilities',
    title: 'One Service. Four PostgreSQL Superpowers.',
    data: {
      title: 'One Service. Four PostgreSQL Superpowers.',
      slug: 'home-capabilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'CORE CAPABILITIES',
      description:
        'Drop SpectraPG in front of PostgreSQL with zero application code changes and zero SQL comment tags—getting transaction pooling, global prepared statements, wire observability, and PostgREST in one lean Rust service.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_architecture',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'Zero-Copy Wire Execution & Non-Blocking Telemetry',
    data: {
      title: 'Zero-Copy Wire Execution & Non-Blocking Telemetry',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'SYSTEM ARCHITECTURE',
      description:
        'Zero-copy Bytes framing keeps PGv3 multiplexing and PostgREST compilation blazing fast, while an asynchronous wire tap decodes parameters, spots N+1 bursts, and enforces strict per-database vertical isolation.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_ecosystem',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-ecosystem',
    title: 'Standalone First. Even Better with SpectraGQL & SpectraFlux.',
    data: {
      title: 'Standalone First. Even Better with SpectraGQL & SpectraFlux.',
      slug: 'home-ecosystem',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'SPECTRA ECOSYSTEM SYNERGY',
      description:
        'SpectraPG delivers full value on its own with any PostgreSQL app—and progressively unlocks end-to-end causal tracing and pooled prepared statement reuse when paired with SpectraGQL and SpectraFlux.',
      order: 45,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_showcase',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-showcase',
    title: 'From Zero-Config CLI to Multi-Database Isolation',
    data: {
      title: 'From Zero-Config CLI to Multi-Database Isolation',
      slug: 'home-showcase',
      pageSlug: 'home',
      sectionKey: 'showcase',
      badgeText: 'QUICK START & PROTOCOL EXAMPLES',
      description:
        'Launch with a single command or configure isolated per-database vertical slices via spectra-pg.toml and 12-factor SPECTRA_PG__* environment variables.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_faq',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-faq',
    title: 'Architecture & Operational FAQ',
    data: {
      title: 'Architecture & Operational FAQ',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'TECHNICAL DETAILS',
      description:
        'How SpectraPG handles Extended Query Protocol prepared statements, zero-overhead observability, strict database isolation, and standalone adoption.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'spg_sec_cta',
    site_id: 'spectrapg.dev',
    collection: 'page_sections',
    slug: 'home-cta',
    title: 'Complete the Spectra CQRS & Event-Driven Stack',
    data: {
      title: 'Complete the Spectra CQRS & Event-Driven Stack',
      slug: 'home-cta',
      pageSlug: 'home',
      sectionKey: 'cta',
      badgeText: 'SPECTRA ECOSYSTEM',
      description:
        'Run SpectraPG standalone today as your drop-in PostgreSQL wire pooler and PostgREST engine—then pair it with SpectraGQL and SpectraFlux for end-to-end causal observability across GraphQL, WASM workers, and SQL.',
      primaryCtaText: 'Explore SpectraGQL ↗',
      primaryCtaUrl: 'https://spectragql.dev',
      secondaryCtaText: 'Explore SpectraFlux ↗',
      secondaryCtaUrl: 'https://spectraflux.dev',
      order: 70,
      enabled: true,
    },
  },

  // =========================================================================
  // HERO PROOF STRIP (feature_cards: home / hero_proof)
  // =========================================================================
  {
    id: 'spg_proof_1',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'proof-pgbouncer',
    title: '100% PgBouncer Drop-In',
    data: {
      title: '100% PgBouncer Drop-In',
      slug: 'proof-pgbouncer',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 10,
    },
  },
  {
    id: 'spg_proof_2',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'proof-prepared',
    title: 'Global Statement Cache',
    data: {
      title: 'Global Statement Cache',
      slug: 'proof-prepared',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 20,
    },
  },
  {
    id: 'spg_proof_3',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'proof-observe',
    title: 'Zero-Overhead Wire Observability',
    data: {
      title: 'Zero-Overhead Wire Observability',
      slug: 'proof-observe',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 30,
    },
  },
  {
    id: 'spg_proof_4',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'proof-postgrest',
    title: 'Direct-to-Pool PostgREST',
    data: {
      title: 'Direct-to-Pool PostgREST',
      slug: 'proof-postgrest',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 40,
    },
  },
  {
    id: 'spg_proof_5',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'proof-isolation',
    title: 'Strict Multi-DB Vertical Isolation',
    data: {
      title: 'Strict Multi-DB Vertical Isolation',
      slug: 'proof-isolation',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 50,
    },
  },

  // =========================================================================
  // BENCHMARKS / APPLIANCE SPECS
  // =========================================================================
  {
    id: 'spg_bench_1',
    site_id: 'spectrapg.dev',
    collection: 'benchmarks',
    slug: 'zero-copy-tap',
    title: 'Zero-Overhead Wire Tap',
    data: {
      title: 'Zero-Overhead Wire Tap',
      slug: 'zero-copy-tap',
      metricLabel: 'Wire Tap Cost',
      metricValue: 'O(1)',
      subtext:
        'Reference-counted Bytes slices cloned asynchronously to diagnostics—zero blocking on SQL execution.',
      order: 10,
    },
  },
  {
    id: 'spg_bench_2',
    site_id: 'spectrapg.dev',
    collection: 'benchmarks',
    slug: 'single-binary-ports',
    title: 'Unified Single-Binary Surfaces',
    data: {
      title: 'Unified Single-Binary Surfaces',
      slug: 'single-binary-ports',
      metricLabel: 'Deployment Footprint',
      metricValue: '1 Binary',
      subtext:
        'PGv3 transaction pooler, built-in HTML Admin UI & Prometheus metrics, and PostgREST CRUD & RPC in one service.',
      order: 20,
    },
  },
  {
    id: 'spg_bench_3',
    site_id: 'spectrapg.dev',
    collection: 'benchmarks',
    slug: 'pgbouncer-compat',
    title: 'PgBouncer Protocol Compatibility',
    data: {
      title: 'PgBouncer Protocol Compatibility',
      slug: 'pgbouncer-compat',
      metricLabel: 'PgBouncer Compatible',
      metricValue: '100%',
      subtext:
        'Drop-in DATABASE_URL replacement for Prisma, Drizzle, Kysely, sqlx, pgx, SQLAlchemy, and psql admin commands.',
      order: 30,
    },
  },
  {
    id: 'spg_bench_4',
    site_id: 'spectrapg.dev',
    collection: 'benchmarks',
    slug: 'shared-mutable-state',
    title: 'Guaranteed Multi-Database Isolation',
    data: {
      title: 'Guaranteed Multi-Database Isolation',
      slug: 'shared-mutable-state',
      metricLabel: 'DB Isolation',
      metricValue: 'Guaranteed',
      subtext:
        'Dedicated connection pools, statement caches, OID catalogs, telemetry rings, and JWT secrets per database.',
      order: 40,
    },
  },

  // =========================================================================
  // TOP 4 SUPERPOWERS (feature_cards: home / superpowers)
  // =========================================================================
  {
    id: 'spg_super_1',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'super-pooling',
    title: 'Transaction Pooling',
    data: {
      title: 'Transaction Pooling',
      slug: 'super-pooling',
      pageSlug: 'home',
      sectionKey: 'superpowers',
      badgeText: 'PGv3 WIRE',
      icon: '01',
      summary: '100% PgBouncer-compatible multiplexing that frees PostgreSQL connections the instant a transaction goes idle.',
      order: 10,
    },
  },
  {
    id: 'spg_super_2',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'super-statements',
    title: 'Global Statement Cache',
    data: {
      title: 'Global Statement Cache',
      slug: 'super-statements',
      pageSlug: 'home',
      sectionKey: 'superpowers',
      badgeText: 'EXTENDED PROTOCOL',
      icon: '02',
      summary: 'Deduplicates prepared statements across every client and worker—solving transaction-pooling statement collisions.',
      order: 20,
    },
  },
  {
    id: 'spg_super_3',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'super-observability',
    title: 'Wire Observability',
    data: {
      title: 'Wire Observability',
      slug: 'super-observability',
      pageSlug: 'home',
      sectionKey: 'superpowers',
      badgeText: 'ZERO OVERHEAD',
      icon: '03',
      summary: 'Async N+1 burst detection, idle-in-tx alerts, column bloat tracking, and reconstructed error SQL with $1..$N params.',
      order: 30,
    },
  },
  {
    id: 'spg_super_4',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'super-postgrest',
    title: 'Instant PostgREST',
    data: {
      title: 'Instant PostgREST',
      slug: 'super-postgrest',
      pageSlug: 'home',
      sectionKey: 'superpowers',
      badgeText: 'ZERO HOP',
      icon: '04',
      summary: 'Direct-to-pool HTTP/JSON CRUD, nested FK embedding, JWT Row-Level Security, RPC, and live OpenAPI 3.1.',
      order: 40,
    },
  },

  // =========================================================================
  // CORE CAPABILITIES (feature_cards: home / capabilities)
  // =========================================================================
  {
    id: 'spg_cap_1',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-pgv3-pooler',
    title: 'Smart PGv3 Transaction Pooler',
    data: {
      title: 'Smart PGv3 Transaction Pooler',
      slug: 'cap-pgv3-pooler',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'PGv3 · HOT PATH',
      icon: '01',
      summary:
        'Multiplexes thousands of client connections onto a compact pool of physical PostgreSQL backends, releasing connections immediately upon ReadyForQuery (\'Z\') with status \'I\' (Idle).',
      content:
        'Preserves session SET vars (TimeZone, search_path, application_name, role) and supports SHOW POOLS, SHOW STATS, SHOW CLIENTS, PAUSE, RESUME, and RELOAD.',
      order: 10,
    },
  },
  {
    id: 'spg_cap_2',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-global-statements',
    title: 'Global Statement Cache',
    data: {
      title: 'Global Statement Cache',
      slug: 'cap-global-statements',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'PREPARED STATEMENTS',
      icon: '02',
      summary:
        'Intercepts Extended Query Protocol Parse (\'P\'), Describe (\'D\'), Bind (\'B\'), and Close (\'C\') frames—hashing normalized SQL and parameter OIDs into deterministic global statement IDs.',
      content:
        'Shares prepared statements across all clients and worker processes, eliminating redundant parse/plan overhead and fixing transaction-pooling collisions automatically.',
      order: 20,
    },
  },
  {
    id: 'spg_cap_3',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-observability',
    title: 'Zero-Overhead Wire Observability',
    data: {
      title: 'Zero-Overhead Wire Observability',
      slug: 'cap-observability',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'NON-BLOCKING',
      icon: '03',
      summary:
        'Clones zero-copy Bytes slices asynchronously to detect N+1 query bursts (with = ANY($1) rewrite hints), idle-in-transaction bottlenecks, and oversized JSONB/TEXT column payloads.',
      content:
        'Decodes binary/text $1..$N parameters on ErrorResponse (\'E\') for full SQL reconstruction, paired with a built-in HTML dashboard and Prometheus /metrics.',
      order: 30,
    },
  },
  {
    id: 'spg_cap_4',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-postgrest',
    title: 'Direct-to-Pool PostgREST CRUD & RPC',
    data: {
      title: 'Direct-to-Pool PostgREST CRUD & RPC',
      slug: 'cap-postgrest',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ZERO HOP',
      icon: '04',
      summary:
        'Introspects pg_catalog into a lock-free ArcSwap<CatalogSnapshot> and compiles GET, POST upsert, PATCH, DELETE, and POST /rpc/:proc into single-query json_agg / row_to_json SQL.',
      content:
        'Executes directly against spectrapg-pool with nested foreign-key embedding, JWT / x-spectra-* Row-Level Security (SET LOCAL role), and auto-generated OpenAPI 3.1.',
      order: 40,
    },
  },
  {
    id: 'spg_cap_5',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-multi-db',
    title: 'Strict Multi-Database Vertical Isolation',
    data: {
      title: 'Strict Multi-Database Vertical Isolation',
      slug: 'cap-multi-db',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ZERO WILDCARDS',
      icon: '05',
      summary:
        'Each configured database runs as an isolated vertical slice: dedicated TransactionPool, prepared statement cache, CatalogCache, ObservabilityEngine, and RestConfig.',
      content:
        'Rejects unconfigured DBs with FATAL 3D000, enforces per-DB allowed_users (FATAL 28000), and generates ring::rand CancelRequest secret keys.',
      order: 50,
    },
  },
  {
    id: 'spg_cap_6',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'cap-spectra-correlation',
    title: 'Progressive Causal Value Correlation',
    data: {
      title: 'Progressive Causal Value Correlation',
      slug: 'cap-spectra-correlation',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ZERO SQL COMMENTS',
      icon: '06',
      summary:
        '100% standalone by default. When paired with SpectraGQL or SpectraFlux, correlates GraphQL operations and Fluxcell sagas to exact PGv3 wire queries via scalar & FK fingerprinting.',
      content:
        'Automatically chains returned DataRow foreign keys (e.g. customer_id) so downstream SQL queries link back to the originating trace with zero code instrumentation.',
      order: 60,
    },
  },

  // =========================================================================
  // SPECTRA ECOSYSTEM SYNERGY CARDS (feature_cards: home / ecosystem)
  // =========================================================================
  {
    id: 'spg_eco_1',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'eco-standalone',
    title: 'Standalone-First by Design',
    data: {
      title: 'Standalone-First by Design',
      slug: 'eco-standalone',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'ZERO LOCK-IN',
      icon: '01',
      summary:
        'Adopt SpectraPG today as a 100% drop-in PgBouncer replacement with Prisma, Drizzle, Kysely, SQLAlchemy, sqlx, tokio-postgres, pgx, or psql—no other Spectra services required.',
      content:
        'Even within the full Spectra family, SpectraPG stays decoupled: point your DATABASE_URL at SpectraPG and get pooling, global statement caching, diagnostics, and PostgREST immediately.',
      order: 10,
    },
  },
  {
    id: 'spg_eco_2',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'eco-spectragql',
    title: 'SpectraGQL Edge Gateway Synergy',
    data: {
      title: 'SpectraGQL Edge Gateway Synergy',
      slug: 'eco-spectragql',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'GRAPHQL -> SQL TRACING',
      icon: '02',
      summary:
        'When paired with SpectraGQL, the gateway registers active GraphQL operations and scalar inputs with SpectraPG’s Admin API. SpectraPG automatically correlates wire-level SQL queries back to the exact GraphQL resolver and trace ID.',
      content:
        'Zero SQL comment pollution—prepared statement cache hit rates stay at 100%, and returned DataRow foreign keys chain multi-hop resolver queries into a single causal trace.',
      linkText: 'Explore SpectraGQL ↗',
      linkUrl: 'https://spectragql.dev',
      order: 20,
    },
  },
  {
    id: 'spg_eco_3',
    site_id: 'spectrapg.dev',
    collection: 'feature_cards',
    slug: 'eco-spectraflux',
    title: 'SpectraFlux WASM Worker Synergy',
    data: {
      title: 'SpectraFlux WASM Worker Synergy',
      slug: 'eco-spectraflux',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'FLUXCELL -> POOLED TX',
      icon: '03',
      summary:
        'SpectraFlux runs high-density WebAssembly micro-workers that execute prepare_cached() statements inside PostgresTx. SpectraPG pools thousands of ephemeral worker checkouts onto compact physical PostgreSQL backends.',
      content:
        'Shared global prepared statements eliminate cold-parse penalties across worker pools, while causal correlation links asynchronous Fluxcell event sagas directly to their underlying SQL transactions.',
      linkText: 'Explore SpectraFlux ↗',
      linkUrl: 'https://spectraflux.dev',
      order: 30,
    },
  },

  // =========================================================================
  // CODE SHOWCASES (4 tabs sourced directly from SpectraPG repo)
  // =========================================================================
  {
    id: 'spg_code_1',
    site_id: 'spectrapg.dev',
    collection: 'code_showcases',
    slug: 'quick-start-cli',
    title: 'Zero-Config Single-Binary Launch',
    data: {
      title: 'Zero-Config Single-Binary Launch',
      slug: 'quick-start-cli',
      tabName: '1. Quick Start CLI',
      badgeText: 'STAGE 1 · DROP-IN PGBOUNCER',
      description:
        'Start SpectraPG pointing at any PostgreSQL upstream and immediately expose PGv3 transaction pooling, the Admin/Metrics UI, and PostgREST.',
      codeTitle: 'Terminal',
      language: 'bash',
      code: `# Launch SpectraPG in standalone mode (zero app code changes)
spectrapg \\
  --upstream postgresql://postgres:postgres@127.0.0.1:5432/postgres \\
  --listen 0.0.0.0:6432 \\
  --admin 0.0.0.0:6433 \\
  --rest 0.0.0.0:3000

# Connect any ORM or psql directly to the transaction pooler
psql postgresql://postgres:postgres@127.0.0.1:6432/postgres

# Inspect live pools using standard PgBouncer admin commands
psql postgresql://postgres@127.0.0.1:6432/spectrapg -c "SHOW POOLS;"`,
      callouts: JSON.stringify([
        {
          title: 'PgBouncer Virtual Admin Console',
          description:
            'Connect to the virtual spectrapg or pgbouncer database for SHOW POOLS, SHOW STATS, SHOW CLIENTS, PAUSE, and RESUME.',
        },
        {
          title: 'Built-In Telemetry Dashboard',
          description:
            'Open the Admin UI for real-time N+1 burst alerts, reconstructed error SQL, bloat diagnostics, and Prometheus /metrics.',
        },
      ]),
      order: 10,
    },
  },
  {
    id: 'spg_code_2',
    site_id: 'spectrapg.dev',
    collection: 'code_showcases',
    slug: 'multi-db-toml',
    title: 'Strict Multi-Database Vertical Slices',
    data: {
      title: 'Strict Multi-Database Vertical Slices',
      slug: 'multi-db-toml',
      tabName: '2. spectra-pg.toml',
      badgeText: 'STAGE 2 · STRICT ISOLATION',
      description:
        'Serve multiple databases from one process with isolated pools, statement caches, catalogs, observability rings, and per-DB JWT secrets. Wildcards are rejected at startup.',
      codeTitle: 'spectra-pg.toml',
      language: 'toml',
      code: `[server]
listen_addr = "0.0.0.0:6432"
admin_addr  = "0.0.0.0:6433"
rest_addr   = "0.0.0.0:3000"
enable_rest = true

[pool]
mode = "transaction"
global_statement_cache = true
max_cached_statements_per_backend = 512

[observability]
ring_buffer_capacity = 4096
n_plus_one_threshold = 5
idle_in_tx_warn_ms   = 250
bloat_column_warn_bytes = 65536

[databases.app_primary]
url = "postgresql://primary_user:secret@db-host:5432/app_primary"
pool_size = 20
allowed_users = ["primary_user", "app_service"]
jwt_secret = "primary-hmac-secret"
enable_rest = true

[databases.app_analytics]
url = "postgresql://analytics_user:secret@db-host:5432/app_analytics"
pool_size = 10
allowed_users = ["analytics_user"]
enable_rest = false`,
      callouts: JSON.stringify([
        {
          title: 'Exact-Match Routing Only',
          description:
            'Unconfigured database names are rejected immediately on the wire with PostgreSQL FATAL 3D000—zero wildcard fallbacks.',
        },
        {
          title: '12-Factor Environment Overrides',
          description:
            'Every setting can also be provided via SPECTRA_PG__DATABASES__APP_PRIMARY__URL or -d app_primary=... CLI flags.',
        },
      ]),
      order: 20,
    },
  },
  {
    id: 'spg_code_3',
    site_id: 'spectrapg.dev',
    collection: 'code_showcases',
    slug: 'postgrest-crud-rpc',
    title: 'Direct-to-Pool PostgREST Embedding & RPC',
    data: {
      title: 'Direct-to-Pool PostgREST Embedding & RPC',
      slug: 'postgrest-crud-rpc',
      tabName: '3. PostgREST & RPC',
      badgeText: 'STAGE 3 · ZERO-HOP REST',
      description:
        'Compile nested foreign-key queries, upserts, and stored procedures directly against spectrapg-pool and the live ArcSwap<CatalogSnapshot> with no extra localhost proxy hop.',
      codeTitle: 'HTTP / PostgREST Syntax',
      language: 'http',
      code: `# 1. Nested Many-to-One & One-to-Many FK embedding (compiled to single json_agg SQL)
GET /orders?select=id,total_cents,users(id,email),line_items(sku,qty)&total_cents=gte.5000&order=id.desc&limit=20 HTTP/1.1
Host: 127.0.0.1:3000
Authorization: Bearer <jwt_token>
X-Spectra-Database: app_primary

# 2. Upsert with ON CONFLICT (<primary_key>) DO UPDATE
POST /orders HTTP/1.1
Content-Type: application/json
Prefer: resolution=merge-duplicates

{"id": "ord_991", "user_id": "cust_777", "total_cents": 12900}

# 3. Stored procedure RPC & live OpenAPI 3.1 schema
POST /rpc/recalculate_ledger HTTP/1.1
GET  /openapi.json HTTP/1.1`,
      callouts: JSON.stringify([
        {
          title: 'Lock-Free Catalog Introspection',
          description:
            'pg_catalog tables, columns, primary keys, and bidirectional FK graphs are cached in ArcSwap<CatalogSnapshot> and refreshed via LISTEN/NOTIFY.',
        },
        {
          title: 'Transaction-Scoped RLS',
          description:
            'Verified JWT claims set SET LOCAL role and SET LOCAL request.jwt.claims inside the pooled transaction before releasing the backend.',
        },
      ]),
      order: 30,
    },
  },
  {
    id: 'spg_code_4',
    site_id: 'spectrapg.dev',
    collection: 'code_showcases',
    slug: 'causal-correlation',
    title: 'Zero-Touch Causal Value & FK Fingerprinting',
    data: {
      title: 'Zero-Touch Causal Value & FK Fingerprinting',
      slug: 'causal-correlation',
      tabName: '4. Spectra Correlation',
      badgeText: 'STAGE 4 · OPTIONAL ECOSYSTEM',
      description:
        'SpectraGQL or SpectraFlux registers active operation trace IDs and scalar values via the Admin API. SpectraPG links matching wire parameters and chained DataRow foreign keys automatically.',
      codeTitle: 'POST /api/v1/correlate/operations',
      language: 'json',
      code: `{
  "database": "app_primary",
  "trace_id": "trace-abc-123",
  "operation_name": "GetOrderDetails",
  "service": "SpectraGQL",
  "scalar_values": ["ord_991"]
}

// Automatic Wire Correlation Flow (Zero SQL Comments):
// 1. spectrapg-observe decodes $1 = "ord_991" on SELECT * FROM orders WHERE id = $1
// 2. Links query to GetOrderDetails (trace-abc-123)
// 3. Extracts FK customer_id = "cust_777" from DataRow into causal value set
// 4. Automatically links downstream SELECT * FROM customers WHERE id = $1 ("cust_777")`,
      callouts: JSON.stringify([
        {
          title: 'Zero SQL Comment Pollution',
          description:
            'No /* traceparent=... */ comments needed—preserving 100% prepared statement cache hit rates across every client.',
        },
        {
          title: 'Chained Foreign-Key Propagation',
          description:
            'Returned FK values from the first DataRow automatically correlate multi-hop queries within the same GraphQL request or Fluxcell saga.',
        },
      ]),
      order: 40,
    },
  },

  // =========================================================================
  // TECHNICAL FAQS
  // =========================================================================
  {
    id: 'spg_faq_1',
    site_id: 'spectrapg.dev',
    collection: 'faqs',
    slug: 'faq-standalone',
    title: 'Do I need SpectraGQL or SpectraFlux to run SpectraPG?',
    data: {
      title: 'Do I need SpectraGQL or SpectraFlux to run SpectraPG?',
      slug: 'faq-standalone',
      question: 'Do I need SpectraGQL or SpectraFlux to run SpectraPG?',
      category: 'Adoption',
      answer:
        'No. SpectraPG is standalone-first by design. Point any standard PostgreSQL client or ORM (Prisma, Drizzle, Kysely, SQLAlchemy, sqlx, tokio-postgres, pgx, psql) at SpectraPG with zero application code changes. Ecosystem correlation with SpectraGQL and SpectraFlux is completely optional and progressive.',
      order: 10,
    },
  },
  {
    id: 'spg_faq_2',
    site_id: 'spectrapg.dev',
    collection: 'faqs',
    slug: 'faq-prepared-statements',
    title: 'How does SpectraPG support prepared statements in transaction pooling mode?',
    data: {
      title: 'How does SpectraPG support prepared statements in transaction pooling mode?',
      slug: 'faq-prepared-statements',
      question: 'How does SpectraPG support prepared statements in transaction pooling mode?',
      category: 'Protocol',
      answer:
        'Traditional transaction poolers struggle when client-local prepared statement names collide or vanish across backend checkouts. SpectraPG intercepts Extended Query Protocol Parse, Describe, Bind, and Close frames, normalizes the SQL, hashes it with its parameter OIDs into a deterministic global identifier, and coordinates that prepared statement across every physical backend in the pool.',
      order: 20,
    },
  },
  {
    id: 'spg_faq_3',
    site_id: 'spectrapg.dev',
    collection: 'faqs',
    slug: 'faq-observability-overhead',
    title: 'Does wire-level observability slow down SQL queries?',
    data: {
      title: 'Does wire-level observability slow down SQL queries?',
      slug: 'faq-observability-overhead',
      question: 'Does wire-level observability slow down SQL queries?',
      category: 'Performance',
      answer:
        'No. SpectraPG separates the hot path (spectrapg-protocol + spectrapg-pool) from the cold path (spectrapg-observe). On the hot path, it performs an O(1) reference-count clone of zero-copy Bytes slices and forwards them asynchronously to a lock-free ring buffer. Parameter decoding ($1..$N), N+1 burst detection, error SQL reconstruction, and bloat inspection all execute off the hot path.',
      order: 30,
    },
  },
  {
    id: 'spg_faq_4',
    site_id: 'spectrapg.dev',
    collection: 'faqs',
    slug: 'faq-multi-db-isolation',
    title: 'How does multi-database isolation prevent cross-tenant leakage?',
    data: {
      title: 'How does multi-database isolation prevent cross-tenant leakage?',
      slug: 'faq-multi-db-isolation',
      question: 'How does multi-database isolation prevent cross-tenant leakage?',
      category: 'Security',
      answer:
        'Every database configured in spectra-pg.toml gets its own isolated vertical slice: dedicated TransactionPool, global statement cache, CatalogCache (so pg_class.oid values never collide), ObservabilityEngine ring buffer, and PostgREST JWT/RLS settings. Wildcards ("*") and fallback defaults are forbidden—unconfigured DBs are rejected with FATAL 3D000, and CancelRequest secret keys are generated with ring::rand::SystemRandom.',
      order: 40,
    },
  },
  {
    id: 'spg_faq_5',
    site_id: 'spectrapg.dev',
    collection: 'faqs',
    slug: 'faq-postgrest',
    title: 'How is the built-in PostgREST engine different from running standalone PostgREST?',
    data: {
      title: 'How is the built-in PostgREST engine different from running standalone PostgREST?',
      slug: 'faq-postgrest',
      question: 'How is the built-in PostgREST engine different from running standalone PostgREST?',
      category: 'PostgREST',
      answer:
        'spectrapg-rest runs inside the same Rust binary and executes compiled single-query json_agg / row_to_json SQL directly against spectrapg-pool—eliminating the extra localhost TCP hop and separate connection pool. It shares the live ArcSwap<CatalogSnapshot> for bidirectional foreign-key embedding, enforces JWT/RLS via SET LOCAL role, and serves auto-generated OpenAPI 3.1 specs out of the box.',
      order: 50,
    },
  },
];

function findD1Sqlite(): string {
  const baseDir = path.resolve(
    __dirname,
    '../.wrangler/state/v3/d1/miniflare-D1DatabaseObject'
  );
  if (!fs.existsSync(baseDir)) {
    throw new Error(`D1 directory not found: ${baseDir}`);
  }
  const files = fs.readdirSync(baseDir).filter((f) => f.endsWith('.sqlite'));
  if (!files.length) {
    throw new Error('No .sqlite file found in miniflare D1 directory.');
  }
  return path.join(baseDir, files[0]);
}

function runSeed() {
  const dbPath = findD1Sqlite();
  console.log(`Connecting to local D1: ${dbPath}`);
  const db = new DatabaseSync(dbPath);
  const now = Date.now();

  const upsert = db.prepare(`
    INSERT INTO documents (
      id, site_id, collection, slug, title, status, schema_version,
      data, draft_status, created_at, updated_at
    ) VALUES (
      ?, ?, ?, ?, ?, 'published', 1,
      ?, 'none', ?, ?
    )
    ON CONFLICT(site_id, collection, slug) DO UPDATE SET
      title = excluded.title,
      data = excluded.data,
      status = 'published',
      updated_at = excluded.updated_at
  `);

  for (const rec of records) {
    upsert.run(
      rec.id,
      rec.site_id,
      rec.collection,
      rec.slug,
      rec.title,
      JSON.stringify(rec.data),
      now,
      now
    );
  }

  console.log(`✅ Seeded ${records.length} published records for spectrapg.dev!`);
}

runSeed();
