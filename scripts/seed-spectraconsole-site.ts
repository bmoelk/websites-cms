import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Seed script for spectraconsole.dev content in local Miniflare D1 SQLite.
 * Run from websites-cms:
 *   node --experimental-strip-types scripts/seed-spectraconsole-site.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'spectraconsole.dev';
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
    id: 'sc_settings_default',
    site_id: 'spectraconsole.dev',
    collection: 'site_settings',
    slug: 'default',
    title: 'SpectraConsole Site Settings',
    data: {
      title: 'SpectraConsole Site Settings',
      slug: 'default',
      siteTitle: 'SpectraConsole',
      tagline: 'Unified Control Plane & Causal Observability for the Spectra Stack',
      defaultMetaDescription:
        'Unified developer-experience control plane and causal observability across your microservices—connecting SpectraGQL, SpectraFlux, and SpectraPG with zero public admin ports.',
      githubUrl: 'https://github.com/brainendeavor/SpectraConsole',
      docsUrl: 'https://spectraconsole.dev/#showcase',
      copyrightText: 'MIT / Apache-2.0 License © 2026 BrainEndeavor LLC. All rights reserved.',
    },
  },
  {
    id: 'sc_page_home',
    site_id: 'spectraconsole.dev',
    collection: 'pages',
    slug: 'home',
    title: 'SpectraConsole — Unified Control Plane & Causal Observability',
    data: {
      title: 'SpectraConsole — Unified Control Plane & Causal Observability',
      slug: 'home',
      badgeText: 'RUST BFF PROXY · WEB COMPONENTS UI · DISCOVERY CONTRACT V1',
      subtitle: 'Unified DX observability, end-to-end UUIDv7 causal tracing, and live operational control across SpectraGQL, SpectraFlux, and SpectraPG—from single-service sidecar to multi-service hub.',
      description:
        'Unified developer-experience control plane and causal observability across your microservices—connecting SpectraGQL, SpectraFlux, and SpectraPG with zero public admin ports.',
      content: 'SpectraConsole is the unified control plane and observability hub for the FullSpectra ecosystem.',
      template: 'standard',
    },
  },

  // =========================================================================
  // PAGE SECTIONS (home)
  // =========================================================================
  {
    id: 'sc_sec_hero',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Unified Control Plane & Causal Observability—Zero Public Admin Ports.',
    data: {
      title: 'Unified Control Plane & Causal Observability—Zero Public Admin Ports.',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'UNIFIED MICROSERVICES OBSERVABILITY · CONTROL PLANE',
      description:
        'First-class developer experience and end-to-end causal observability across your microservices architecture—unifying SpectraGQL, SpectraFlux, and SpectraPG from local auto-discovery to multi-service production hubs.',
      primaryCtaText: 'Quick Start & Config',
      primaryCtaUrl: '#showcase',
      secondaryCtaText: 'View on GitHub',
      secondaryCtaUrl: 'https://github.com/brainendeavor/SpectraConsole',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_specs',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-specs',
    title: 'Engineered for Private Networks & Zero-Friction Operations',
    data: {
      title: 'Engineered for Private Networks & Zero-Friction Operations',
      slug: 'home-specs',
      pageSlug: 'home',
      sectionKey: 'specs',
      badgeText: 'APPLIANCE SPECIFICATIONS',
      description:
        'Lightweight single-binary Rust BFF proxy (axum + reqwest + rust-embed) with standards-based Custom Elements v1—no Node runtime, no browser-exposed secrets, and no CORS configuration.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_capabilities',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-capabilities',
    title: 'Sidecar to Standalone Hub. One Binary, Every Topology.',
    data: {
      title: 'Sidecar to Standalone Hub. One Binary, Every Topology.',
      slug: 'home-capabilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'MODES & CAPABILITIES',
      description:
        'Attach SpectraConsole to a single service today or unify an entire multi-region Spectra stack tomorrow—plugins and cross-service synergies activate automatically.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_architecture',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'Private-Network BFF Architecture & Embedded UI Quarantine',
    data: {
      title: 'Private-Network BFF Architecture & Embedded UI Quarantine',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'SYSTEM ARCHITECTURE',
      description:
        'Operators authenticate once with SPECTRA_CONSOLE_TOKEN. SpectraConsole proxies requests over your private network, injecting per-service admin tokens server-side while underlying services keep HTML UIs quarantined.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_ecosystem',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-ecosystem',
    title: 'One Control Plane. Full Visibility Across Every Spectra Service.',
    data: {
      title: 'One Control Plane. Full Visibility Across Every Spectra Service.',
      slug: 'home-ecosystem',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'UNIFIED OBSERVABILITY & TRACEABILITY',
      description:
        'SpectraConsole unifies observability, causal traceability, and live operational control across SpectraGQL, SpectraFlux, and SpectraPG—turning independent services into one coherent, inspectable system.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_showcase',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-showcase',
    title: 'Quick Start, Deployment Blueprints & Discovery Contract',
    data: {
      title: 'Quick Start, Deployment Blueprints & Discovery Contract',
      slug: 'home-showcase',
      pageSlug: 'home',
      sectionKey: 'showcase',
      badgeText: 'DEVELOPER EXPERIENCE',
      description:
        'Launch locally with --auto-discover, pair a sidecar via environment variables, or unify an entire cluster with spectra-console.toml.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_faq',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-faq',
    title: 'SpectraConsole Architecture & Security FAQ',
    data: {
      title: 'SpectraConsole Architecture & Security FAQ',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'SECURITY & OPERATIONS',
      description:
        'Answers on private-network BFF proxying, token isolation, embedded UI quarantine, Web Components UI, and multi-environment scaling.',
      order: 70,
      enabled: true,
    },
  },
  {
    id: 'sc_sec_cta',
    site_id: 'spectraconsole.dev',
    collection: 'page_sections',
    slug: 'home-cta',
    title: 'Observe & Control Your Spectra Stack from One Binary.',
    data: {
      title: 'Observe & Control Your Spectra Stack from One Binary.',
      slug: 'home-cta',
      pageSlug: 'home',
      sectionKey: 'cta',
      badgeText: 'OPEN SOURCE · MIT / APACHE-2.0',
      description:
        'Run spectra-console --auto-discover on your workstation or deploy it as a private-network control plane alongside SpectraGQL, SpectraFlux, and SpectraPG.',
      primaryCtaText: 'View SpectraConsole on GitHub',
      primaryCtaUrl: 'https://github.com/brainendeavor/SpectraConsole',
      secondaryCtaText: 'Explore FullSpectra Ecosystem',
      secondaryCtaUrl: 'https://fullspectra.io',
      order: 80,
      enabled: true,
    },
  },

  // =========================================================================
  // HERO PROOF STRIP (feature_cards: hero_proof)
  // =========================================================================
  {
    id: 'sc_proof_1',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'proof-binary',
    title: 'End-to-End UUIDv7 Causal Traces',
    data: {
      title: 'End-to-End UUIDv7 Causal Traces',
      slug: 'proof-binary',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 10,
    },
  },
  {
    id: 'sc_proof_2',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'proof-zero-ports',
    title: 'Zero Public Admin Ports',
    data: {
      title: 'Zero Public Admin Ports',
      slug: 'proof-zero-ports',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 20,
    },
  },
  {
    id: 'sc_proof_3',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'proof-discovery',
    title: 'Discovery Contract v1',
    data: {
      title: 'Discovery Contract v1',
      slug: 'proof-discovery',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 30,
    },
  },
  {
    id: 'sc_proof_4',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'proof-web-components',
    title: 'Zero-Dep Web Components UI',
    data: {
      title: 'Zero-Dep Web Components UI',
      slug: 'proof-web-components',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 40,
    },
  },

  // =========================================================================
  // BENCHMARKS / SPECIFICATIONS
  // =========================================================================
  {
    id: 'sc_bench_1',
    site_id: 'spectraconsole.dev',
    collection: 'benchmarks',
    slug: 'bench-binary',
    title: 'Lightweight Rust Binary',
    data: {
      title: 'Lightweight Rust Binary',
      slug: 'bench-binary',
      metricLabel: 'Deployment Footprint',
      metricValue: '1 Binary',
      subtext: 'Lightweight single Rust binary (axum + rust-embed) with zero Node.js runtime or external static server.',
      order: 40,
    },
  },
  {
    id: 'sc_bench_2',
    site_id: 'spectraconsole.dev',
    collection: 'benchmarks',
    slug: 'bench-ports',
    title: 'Exposed Admin Ports',
    data: {
      title: 'Exposed Admin Ports',
      slug: 'bench-ports',
      metricLabel: 'Public Admin Ports',
      metricValue: '0',
      subtext: 'All service admin APIs stay strictly on private internal DNS; BFF injects tokens server-side.',
      order: 20,
    },
  },
  {
    id: 'sc_bench_3',
    site_id: 'spectraconsole.dev',
    collection: 'benchmarks',
    slug: 'bench-discovery',
    title: 'Discovery Contract v1',
    data: {
      title: 'Discovery Contract v1',
      slug: 'bench-discovery',
      metricLabel: 'Plugin Mounting',
      metricValue: 'v1 Auto',
      subtext: 'Probes /admin/api/v1/status every poll interval to mount matching service plugins dynamically.',
      order: 30,
    },
  },
  {
    id: 'sc_bench_4',
    site_id: 'spectraconsole.dev',
    collection: 'benchmarks',
    slug: 'bench-auth',
    title: 'Unified Operator Auth',
    data: {
      title: 'Unified Operator Auth',
      slug: 'bench-auth',
      metricLabel: 'Operator Credentials',
      metricValue: '1 Token',
      subtext: 'Authenticate once with SPECTRA_CONSOLE_TOKEN; per-service tokens never touch the browser.',
      order: 40,
    },
  },

  // =========================================================================
  // DEPLOYMENT MODES (feature_cards: modes)
  // =========================================================================
  {
    id: 'sc_mode_sidecar',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'mode-sidecar',
    title: 'Single-Service Sidecar',
    data: {
      title: 'Single-Service Sidecar',
      slug: 'mode-sidecar',
      pageSlug: 'home',
      sectionKey: 'modes',
      badgeText: 'MODE 01 · 1 SERVICE',
      summary: 'Running only SpectraGQL, SpectraFlux, or SpectraPG? Pair SpectraConsole alongside that single service with zero config files.',
      content: 'Set SPECTRA_TARGETS="gql=http://127.0.0.1:8000" and quarantine the embedded UI with [admin] enable_ui = false.',
      order: 10,
    },
  },
  {
    id: 'sc_mode_hub',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'mode-hub',
    title: 'Standalone Multi-Service Hub',
    data: {
      title: 'Standalone Multi-Service Hub',
      slug: 'mode-hub',
      pageSlug: 'home',
      sectionKey: 'modes',
      badgeText: 'MODE 02 · 2+ SERVICES / ENVS',
      summary: 'Running multiple Spectra services or environments? Replace per-service sidecars with one centralized SpectraConsole hub.',
      content: 'Point spectra-console.toml at internal targets (*.railway.internal, *.svc.cluster.local) behind a single SPECTRA_CONSOLE_TOKEN.',
      order: 20,
    },
  },
  {
    id: 'sc_mode_autodiscover',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'mode-autodiscover',
    title: 'Local Dev Auto-Discover',
    data: {
      title: 'Local Dev Auto-Discover',
      slug: 'mode-autodiscover',
      pageSlug: 'home',
      sectionKey: 'modes',
      badgeText: 'MODE 03 · ZERO-CONFIG DX',
      summary: 'Developing locally? Launch SpectraConsole with a single flag and let it find every running Spectra process on your machine.',
      content: 'spectra-console --auto-discover probes :8000 (GQL), :3001 (Flux), and :6433 (PG) and mounts matching plugins immediately.',
      order: 30,
    },
  },

  // =========================================================================
  // SIX CORE CAPABILITIES (feature_cards: capabilities)
  // =========================================================================
  {
    id: 'sc_cap_bff',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-bff-proxy',
    title: 'Private-Network Rust BFF Proxy',
    data: {
      title: 'Private-Network Rust BFF Proxy',
      slug: 'cap-bff-proxy',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'AXUM · ZERO CORS',
      icon: '01',
      summary: 'Serves the embedded UI and proxies all target admin API calls from the same origin, injecting per-service Bearer tokens server-side.',
      content: 'Eliminates browser-side admin secrets, public admin ingress rules, and cross-origin headaches across Railway, Kubernetes, and WireGuard.',
      order: 10,
    },
  },
  {
    id: 'sc_cap_discovery',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-discovery-v1',
    title: 'Capability-Driven Plugin Mounting',
    data: {
      title: 'Capability-Driven Plugin Mounting',
      slug: 'cap-discovery-v1',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'DISCOVERY V1',
      icon: '02',
      summary: 'Polls GET /admin/api/v1/status on each target to detect service type, version, auth status, and exact active capabilities.',
      content: 'Navigation tabs and UI modules appear only for live capabilities—never showing dead screens or unconfigured stubs.',
      order: 20,
    },
  },
  {
    id: 'sc_cap_quarantine',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-ui-quarantine',
    title: 'Embedded UI Quarantine',
    data: {
      title: 'Embedded UI Quarantine',
      slug: 'cap-ui-quarantine',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ENABLE_UI = FALSE',
      icon: '03',
      summary: 'Set [admin] enable_ui = false on SpectraGQL, SpectraFlux, and SpectraPG so standalone HTML dashboards return 404 while JSON APIs stay active.',
      content: 'Consolidates operator UX into one hardened control plane without duplicating frontend attack surfaces on data-plane binaries.',
      order: 30,
    },
  },
  {
    id: 'sc_cap_topology',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-topology',
    title: 'Live Architecture Topology',
    data: {
      title: 'Live Architecture Topology',
      slug: 'cap-topology',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'SYNERGY · 2+ SERVICES',
      icon: '04',
      summary: 'Automatically activates a live topology map whenever two or more Spectra services are connected to the same console.',
      content: 'Monitor health dots, version parity, upstream connectivity, and active capabilities across your entire fleet in real time.',
      order: 40,
    },
  },
  {
    id: 'sc_cap_traces',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-causal-traces',
    title: 'End-to-End UUIDv7 Causal Traces',
    data: {
      title: 'End-to-End UUIDv7 Causal Traces',
      slug: 'cap-causal-traces',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'SYNERGY · GQL + FLUX/PG',
      icon: '05',
      summary: 'Follow a single edge UUIDv7 command receipt from SpectraGQL through SpectraFlux WASM execution all the way to PostgreSQL wire queries in SpectraPG.',
      content:
        "Automatic end-to-end through SpectraFlux Fluxcells; existing apps opt into DB-level trace correlation via transaction-local set_config('request.spectra.trace_id', $1, true) or cache-safe SQLCommenter tags.",
      order: 50,
    },
  },
  {
    id: 'sc_cap_security',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'cap-security-hub',
    title: 'Coordinated Security Hub & Lockdown',
    data: {
      title: 'Coordinated Security Hub & Lockdown',
      slug: 'cap-security-hub',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'SYNERGY · KILLSWITCH',
      icon: '06',
      summary: 'Trigger a coordinated emergency lockdown across SpectraGQL edge routes and SpectraFlux WASM killswitches in one authenticated action.',
      content: 'POST /_console/api/v1/lockdown fans out authenticated containment commands over your private network in milliseconds.',
      order: 60,
    },
  },

  // =========================================================================
  // ECOSYSTEM SERVICE PLUGINS (feature_cards: ecosystem)
  // =========================================================================
  {
    id: 'sc_eco_gql',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'eco-spectragql',
    title: 'SpectraGQL Observability',
    data: {
      title: 'SpectraGQL Observability',
      slug: 'eco-spectragql',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'EDGE GATEWAY · :8000',
      icon: 'spectragql',
      summary: 'Trace live GraphQL traffic and UUIDv7 receipts, inspect AsyncAPI schemas, audit event sinks, manage upstream DNS rescans, and rotate gateway tokens.',
      content: 'Unifies: routes · schema · traffic · eventsink · workers · scheduler · tokens · asyncapi · security',
      linkUrl: 'https://spectragql.dev',
      linkText: 'Explore spectragql.dev ↗',
      order: 10,
    },
  },
  {
    id: 'sc_eco_flux',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'eco-spectraflux',
    title: 'SpectraFlux Observability',
    data: {
      title: 'SpectraFlux Observability',
      slug: 'eco-spectraflux',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'WASM CHASSIS · :3001',
      icon: 'spectraflux',
      summary: 'Follow async execution across isolated WebAssembly Fluxcells (with automatic DB trace propagation on pooled PostgreSQL transactions), inspect queue depth and DLQs, verify HLC causal guards, and trip worker killswitches.',
      content: 'Unifies: fluxcells · queue · processing · dlq · hlc · storage · security · config',
      linkUrl: 'https://spectraflux.dev',
      linkText: 'Explore spectraflux.dev ↗',
      order: 20,
    },
  },
  {
    id: 'sc_eco_pg',
    site_id: 'spectraconsole.dev',
    collection: 'feature_cards',
    slug: 'eco-spectrapg',
    title: 'SpectraPG Observability',
    data: {
      title: 'SpectraPG Observability',
      slug: 'eco-spectrapg',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'PGV3 POOLER · :6433',
      icon: 'spectrapg',
      summary: 'Correlate wire-level PostgreSQL queries with upstream traces via transaction-local set_config or cache-safe SQLCommenter (automatic from SpectraFlux), monitor pool saturation and prepared-statement cache hits, catch N+1 bursts, and inspect PostgREST.',
      content: 'Unifies: pools · databases · stmt_cache · queries · n_plus_1 · postgrest · config',
      linkUrl: 'https://spectrapg.dev',
      linkText: 'Explore spectrapg.dev ↗',
      order: 30,
    },
  },

  // =========================================================================
  // CODE SHOWCASES
  // =========================================================================
  {
    id: 'sc_code_1',
    site_id: 'spectraconsole.dev',
    collection: 'code_showcases',
    slug: 'code-autodiscover',
    title: 'Zero-Config Local Auto-Discovery',
    data: {
      title: 'Zero-Config Local Auto-Discovery',
      slug: 'code-autodiscover',
      tabName: 'Local Auto-Discover',
      badgeText: 'LOCAL DX · ZERO CONFIG',
      description: 'Probe local default ports (:8000 GQL, :3001 Flux, :6433 PG) and mount matching control-plane plugins automatically.',
      codeTitle: 'Terminal — Local Development',
      language: 'bash',
      code: `# Probe local default ports (:8000 GQL, :3001 Flux, :6433 PG)
spectra-console --auto-discover

# Console UI & BFF API ready at:
# -> http://127.0.0.1:9090`,
      callouts: JSON.stringify([
        {
          title: 'Capability-Driven Mounting',
          description: 'Only navigation items and plugins matching live discovered services are loaded in the UI.',
        },
        {
          title: 'Zero CORS Hassle',
          description: 'Standards-based Web Components assets are embedded via rust-embed and served from the same origin.',
        },
      ]),
      order: 10,
    },
  },
  {
    id: 'sc_code_2',
    site_id: 'spectraconsole.dev',
    collection: 'code_showcases',
    slug: 'code-sidecar',
    title: 'Single-Service Sidecar (Zero Config File)',
    data: {
      title: 'Single-Service Sidecar (Zero Config File)',
      slug: 'code-sidecar',
      tabName: 'Sidecar Mode',
      badgeText: '1 SERVICE · ENV-ONLY SETUP',
      description: 'Attach SpectraConsole directly to a single Spectra service using environment variables—no TOML file required.',
      codeTitle: 'Shell — Single-Service Sidecar',
      language: 'bash',
      code: `SPECTRA_TARGETS="gql=http://127.0.0.1:8000" \\
SPECTRA_ADMIN_TOKEN="your-gql-admin-token" \\
SPECTRA_CONSOLE_TOKEN="your-operator-token" \\
spectra-console`,
      callouts: JSON.stringify([
        {
          title: 'Server-Side Token Injection',
          description: 'Operators authenticate once with SPECTRA_CONSOLE_TOKEN; per-service tokens never reach the browser.',
        },
        {
          title: 'Container Ready',
          description: 'Pairs cleanly with Docker Compose, Railway private networking, or Kubernetes pod sidecars.',
        },
      ]),
      order: 20,
    },
  },
  {
    id: 'sc_code_3',
    site_id: 'spectraconsole.dev',
    collection: 'code_showcases',
    slug: 'code-hub-toml',
    title: 'Multi-Service Standalone Hub Configuration',
    data: {
      title: 'Multi-Service Standalone Hub Configuration',
      slug: 'code-hub-toml',
      tabName: 'Standalone Hub',
      badgeText: 'FULL STACK · SPECTRA-CONSOLE.TOML',
      description: 'Connect SpectraGQL, SpectraFlux, and SpectraPG into one unified control plane to unlock topology, causal traces, and coordinated lockdown.',
      codeTitle: 'spectra-console.toml',
      language: 'toml',
      code: `[server]
bind_addr = "0.0.0.0:9090"
admin_token_env = "SPECTRA_CONSOLE_TOKEN"
poll_interval_secs = 5
proxy_timeout_ms = 5000

[[targets]]
id = "gql"
name = "Edge Gateway"
url = "http://spectragql.internal:8000"
token_env = "SPECTRA_ADMIN_TOKEN"

[[targets]]
id = "flux"
name = "Flux Chassis"
url = "http://spectraflux.internal:3001"
token_env = "FLUX_ADMIN_TOKEN"

[[targets]]
id = "pg"
name = "Postgres Pooler"
url = "http://spectrapg.internal:6433"
token_env = "SPECTRA_PG_ADMIN_TOKEN"`,
      callouts: JSON.stringify([
        {
          title: 'Private Network Only',
          description: 'Works seamlessly over *.railway.internal, *.svc.cluster.local, WireGuard, or localhost.',
        },
        {
          title: 'Multi-Environment Support',
          description: 'Add as many [[targets]] blocks as needed across staging, regional clusters, or isolated databases.',
        },
      ]),
      order: 30,
    },
  },
  {
    id: 'sc_code_4',
    site_id: 'spectraconsole.dev',
    collection: 'code_showcases',
    slug: 'code-discovery-contract',
    title: 'Spectra Admin Discovery Contract (v1)',
    data: {
      title: 'Spectra Admin Discovery Contract (v1)',
      slug: 'code-discovery-contract',
      tabName: 'Discovery Contract',
      badgeText: 'OPEN CONTRACT · /ADMIN/API/V1/STATUS',
      description: 'Any service in the FullSpectra ecosystem plugs into SpectraConsole by exposing an unauthenticated metadata status endpoint and quarantining its embedded HTML UI.',
      codeTitle: 'GET /admin/api/v1/status',
      language: 'json',
      code: `{
  "service": "spectragql",
  "version": "0.4.0",
  "api_prefix": "/admin/api/v1",
  "auth_required": true,
  "capabilities": [
    "routes",
    "schema",
    "traffic",
    "eventsink",
    "workers",
    "scheduler",
    "tokens",
    "asyncapi",
    "security",
    "config"
  ]
}`,
      callouts: JSON.stringify([
        {
          title: 'Embedded UI Quarantine',
          description: 'Set [admin] enable_ui = false on services so HTML routes return 404 while JSON control APIs remain active.',
        },
        {
          title: 'Diagnostic Error Codes',
          description: 'Mismatched tokens or unreachable targets surface structured SC-CFG-* error codes with exact remediation steps.',
        },
      ]),
      order: 40,
    },
  },

  // =========================================================================
  // FAQS
  // =========================================================================
  {
    id: 'sc_faq_1',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-standalone-sidecar',
    title: 'Can I use SpectraConsole with just one Spectra service?',
    data: {
      title: 'Can I use SpectraConsole with just one Spectra service?',
      slug: 'faq-standalone-sidecar',
      question: 'Can I use SpectraConsole with just one Spectra service?',
      category: 'Adoption',
      answer:
        'Yes. SpectraConsole is designed for incremental adoption. You can run it as a single-service sidecar next to SpectraGQL, SpectraFlux, or SpectraPG using a single SPECTRA_TARGETS environment variable—no TOML file required. Adding more targets later automatically unlocks cross-service topology, causal traces, and coordinated lockdown.',
      order: 10,
    },
  },
  {
    id: 'sc_faq_2',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-bff-security',
    title: 'How does SpectraConsole secure internal admin ports and tokens?',
    data: {
      title: 'How does SpectraConsole secure internal admin ports and tokens?',
      slug: 'faq-bff-security',
      question: 'How does SpectraConsole secure internal admin ports and tokens?',
      category: 'Security',
      answer:
        'SpectraConsole runs an axum-based Rust BFF proxy inside your private network (Railway internal DNS, Kubernetes ClusterIP, WireGuard, or localhost). Individual service admin ports never need public ingress, and per-service admin tokens (SPECTRA_ADMIN_TOKEN, FLUX_ADMIN_TOKEN, SPECTRA_PG_ADMIN_TOKEN) are injected strictly server-side behind one operator token (SPECTRA_CONSOLE_TOKEN).',
      order: 20,
    },
  },
  {
    id: 'sc_faq_3',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-enable-ui-false',
    title: 'What does [admin] enable_ui = false do on managed services?',
    data: {
      title: 'What does [admin] enable_ui = false do on managed services?',
      slug: 'faq-enable-ui-false',
      question: 'What does [admin] enable_ui = false do on managed services?',
      category: 'Architecture',
      answer:
        'Following the Embedded UI Quarantine convention, setting [admin] enable_ui = false disables HTML dashboard routes (/admin, /dashboard, /ui) so they return 404 JSON while keeping all control-plane JSON APIs and /admin/api/v1/status active for SpectraConsole.',
      order: 30,
    },
  },
  {
    id: 'sc_faq_4',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-web-components',
    title: 'Why is the SpectraConsole UI built with Web Components instead of a heavy SPA framework?',
    data: {
      title: 'Why is the SpectraConsole UI built with Web Components instead of a heavy SPA framework?',
      slug: 'faq-web-components',
      question: 'Why is the SpectraConsole UI built with Web Components instead of a heavy SPA framework?',
      category: 'Architecture',
      answer:
        'Using standards-based Custom Elements v1, Shadow DOM, and Constructable Stylesheets embedded directly into the lightweight single Rust binary via rust-embed eliminates Node.js runtime bloat, avoids hydration overhead, and delivers instant page loads with clean UI isolation.',
      order: 40,
    },
  },
  {
    id: 'sc_faq_5',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-error-codes',
    title: 'How do I troubleshoot target connection or token mismatches?',
    data: {
      title: 'How do I troubleshoot target connection or token mismatches?',
      slug: 'faq-error-codes',
      question: 'How do I troubleshoot target connection or token mismatches?',
      category: 'Operations',
      answer:
        'SpectraConsole emits structured diagnostic error codes (such as SC-CFG-0001 for missing target tokens and SC-CFG-0002 for mismatched tokens) documented in the Spectra Error Code Catalog at spectraconsole.dev/docs/errors (and consolidated across all services at fullspectra.io/docs/errors)—making troubleshooting fast for both human operators and AI coding agents.',
      order: 50,
    },
  },
  {
    id: 'sc_faq_6',
    site_id: 'spectraconsole.dev',
    collection: 'faqs',
    slug: 'faq-db-trace-propagation',
    title: 'What is required to trace requests all the way into PostgreSQL?',
    data: {
      title: 'What is required to trace requests all the way into PostgreSQL?',
      slug: 'faq-db-trace-propagation',
      question: 'What is required to trace requests all the way into PostgreSQL?',
      category: 'Observability',
      answer:
        "SpectraFlux Fluxcells propagate trace context automatically on every pooled PostgreSQL transaction. Existing apps opt into DB-level correlation by reading traceparent (or x-spectra-request-id) from incoming HTTP headers and either executing SELECT set_config('request.spectra.trace_id', $1, true) once per transaction (auto-cleared on COMMIT/ROLLBACK) or prepending SQLCommenter /* traceparent='...' */ tags (zero extra round-trip; SpectraPG's normalize_sql() strips /* ... */ before hashing so prepared statement caching stays 100% intact).",
      order: 60,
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

  console.log(`✅ Seeded ${records.length} published records for spectraconsole.dev!`);
}

runSeed();
