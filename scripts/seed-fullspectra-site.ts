import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Seed script for fullspectra.io content in local Miniflare D1 SQLite.
 * Run from websites-cms:
 *   node --experimental-strip-types scripts/seed-fullspectra-site.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'fullspectra.io';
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
    id: 'fs_settings_default',
    site_id: 'fullspectra.io',
    collection: 'site_settings',
    slug: 'default',
    title: 'FullSpectra Site Settings',
    data: {
      title: 'FullSpectra Site Settings',
      slug: 'default',
      siteTitle: 'FullSpectra',
      tagline: 'Eventual Consistency for Microservices—Correct, Manageable, and Observable',
      defaultMetaDescription:
        'A GraphQL CQRS gateway, asynchronous WASM workers, and seamless PostgreSQL connection pooling—unified in SpectraConsole with end-to-end causal observability.',
      githubUrl: 'https://github.com/brainendeavor',
      docsUrl: 'https://fullspectra.io/#showcase',
      copyrightText: 'MIT / Apache-2.0 License © 2026 BrainEndeavor LLC. All rights reserved.',
    },
  },
  {
    id: 'fs_page_home',
    site_id: 'fullspectra.io',
    collection: 'pages',
    slug: 'home',
    title: 'FullSpectra — Eventual Consistency for Microservices—Correct, Manageable, and Observable',
    data: {
      title: 'FullSpectra — Eventual Consistency for Microservices—Correct, Manageable, and Observable',
      slug: 'home',
      badgeText: 'SPECTRAGQL · SPECTRAFLUX · SPECTRAPG · SPECTRACONSOLE',
      subtitle: 'A GraphQL CQRS gateway, asynchronous WASM workers, and seamless PostgreSQL connection pooling—unified in SpectraConsole.',
      description:
        'A GraphQL CQRS gateway, asynchronous WASM workers, and seamless PostgreSQL connection pooling—unified in SpectraConsole with end-to-end causal observability.',
      content: 'FullSpectra is the unified home of SpectraGQL, SpectraFlux, SpectraPG, and SpectraConsole.',
      template: 'standard',
    },
  },

  // =========================================================================
  // PAGE SECTIONS (home)
  // Alt Hero (#4 backup):
  //   title: 'Manageable Microservices. Reliable Eventual Consistency. Deep Observability.'
  //   description: 'GraphQL CQRS routing, deterministic async WASM execution, and seamless PostgreSQL pooling—observed and controlled as one in SpectraConsole.'
  // =========================================================================
  {
    id: 'fs_sec_hero',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Eventual Consistency for Microservices—Correct, Manageable, and Observable.',
    data: {
      title: 'Eventual Consistency for Microservices—Correct, Manageable, and Observable.',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'SPECTRAGQL · SPECTRAFLUX · SPECTRAPG · INTRODUCING SPECTRACONSOLE',
      description:
        'A GraphQL CQRS gateway, asynchronous WASM workers, and seamless PostgreSQL connection pooling—unified in SpectraConsole with end-to-end causal observability.',
      primaryCtaText: 'Meet SpectraConsole',
      primaryCtaUrl: '#console',
      secondaryCtaText: 'Explore the Stack',
      secondaryCtaUrl: '#suite',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_specs',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-specs',
    title: 'Engineered for Incremental Adoption & Zero-Friction DX',
    data: {
      title: 'Engineered for Incremental Adoption & Zero-Friction DX',
      slug: 'home-specs',
      pageSlug: 'home',
      sectionKey: 'specs',
      badgeText: 'ECOSYSTEM SPECIFICATIONS',
      description:
        'Every Spectra service ships as a focused Rust binary with its own repository and documentation—while SpectraConsole discovers capabilities automatically over a private network.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_suite',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-suite',
    title: 'Three Standalone Services. One Unified Control Plane.',
    data: {
      title: 'Three Standalone Services. One Unified Control Plane.',
      slug: 'home-suite',
      pageSlug: 'home',
      sectionKey: 'suite',
      badgeText: 'THE FULLSPECTRA SUITE',
      description:
        'Each runtime continues to live at its own domain and GitHub repository for independent adoption—and plugs seamlessly into SpectraConsole via the v1 Discovery Contract.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_console',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-console',
    title: 'Introducing SpectraConsole: Sidecar to Standalone Hub',
    data: {
      title: 'Introducing SpectraConsole: Sidecar to Standalone Hub',
      slug: 'home-console',
      pageSlug: 'home',
      sectionKey: 'console',
      badgeText: 'NEW · UNIFIED UI & DX CONTROL PLANE',
      description:
        'A single < 20 MB Rust BFF proxy and capability-driven Web Components UI that matches how you deploy—from local auto-discovery to single-service sidecars to multi-service production hubs.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_synergies',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-synergies',
    title: 'Progressive Cross-Service Synergies',
    data: {
      title: 'Progressive Cross-Service Synergies',
      slug: 'home-synergies',
      pageSlug: 'home',
      sectionKey: 'synergies',
      badgeText: 'AUTOMATIC CAPABILITY ACTIVATION',
      description:
        'Start with one service and get a crisp, dedicated control plane. Connect two or more complementary Spectra services and SpectraConsole automatically unlocks unified cross-layer views.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_architecture',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'Edge-to-Postgres Data Plane, Private Control Plane',
    data: {
      title: 'Edge-to-Postgres Data Plane, Private Control Plane',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'UNIFIED ARCHITECTURE',
      description:
        'Internal service admin ports stay strictly inside your private network (*.railway.internal, *.svc.cluster.local, or 127.0.0.1). SpectraConsole handles operator authentication and server-side token injection.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_showcase',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-showcase',
    title: 'Quick Start, Discovery Contract & Deployment Blueprints',
    data: {
      title: 'Quick Start, Discovery Contract & Deployment Blueprints',
      slug: 'home-showcase',
      pageSlug: 'home',
      sectionKey: 'showcase',
      badgeText: 'DEVELOPER EXPERIENCE',
      description:
        'Run locally with zero configuration using --auto-discover, pair a sidecar with a single env var, or unify a full multi-service cluster with spectra-console.toml.',
      order: 70,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_faq',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-faq',
    title: 'Ecosystem & SpectraConsole FAQ',
    data: {
      title: 'Ecosystem & SpectraConsole FAQ',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'ARCHITECTURE & ADOPTION',
      description:
        'Answers on standalone adoption, repository boundaries, SpectraConsole public release timing, private-network security, and embedded UI quarantine.',
      order: 80,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_cta',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-cta',
    title: 'Start with One Service. Grow into FullSpectra.',
    data: {
      title: 'Start with One Service. Grow into FullSpectra.',
      slug: 'home-cta',
      pageSlug: 'home',
      sectionKey: 'cta',
      badgeText: 'STANDALONE-FIRST OPEN SOURCE',
      description:
        'Explore SpectraGQL, SpectraFlux, and SpectraPG on GitHub today—and stay tuned as SpectraConsole opens its public repository soon.',
      primaryCtaText: 'Browse BrainEndeavor on GitHub',
      primaryCtaUrl: 'https://github.com/brainendeavor',
      secondaryCtaText: 'Read Discovery Contract',
      secondaryCtaUrl: '#showcase',
      order: 90,
      enabled: true,
    },
  },

  // =========================================================================
  // HERO PROOF STRIP (feature_cards: hero_proof)
  // =========================================================================
  {
    id: 'fs_proof_1',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'proof-standalone',
    title: 'Standalone-First Adoption',
    data: {
      title: 'Standalone-First Adoption',
      slug: 'proof-standalone',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 10,
    },
  },
  {
    id: 'fs_proof_2',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'proof-binary',
    title: '< 20 MB Rust Console Binary',
    data: {
      title: '< 20 MB Rust Console Binary',
      slug: 'proof-binary',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 20,
    },
  },
  {
    id: 'fs_proof_3',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'proof-private-bff',
    title: 'Zero Public Admin Ports',
    data: {
      title: 'Zero Public Admin Ports',
      slug: 'proof-private-bff',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 30,
    },
  },
  {
    id: 'fs_proof_4',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'proof-license',
    title: 'MIT / Apache-2.0 Dual-Licensed',
    data: {
      title: 'MIT / Apache-2.0 Dual-Licensed',
      slug: 'proof-license',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 40,
    },
  },

  // =========================================================================
  // BENCHMARKS / SPECIFICATIONS
  // =========================================================================
  {
    id: 'fs_bench_1',
    site_id: 'fullspectra.io',
    collection: 'benchmarks',
    slug: 'bench-stack',
    title: 'Modular Rust Stack',
    data: {
      title: 'Modular Rust Stack',
      slug: 'bench-stack',
      metricLabel: 'Ecosystem Topology',
      metricValue: '3 + 1',
      subtext: 'SpectraGQL, SpectraFlux, and SpectraPG run independently—unified by SpectraConsole.',
      order: 10,
    },
  },
  {
    id: 'fs_bench_2',
    site_id: 'fullspectra.io',
    collection: 'benchmarks',
    slug: 'bench-footprint',
    title: 'Console Binary Footprint',
    data: {
      title: 'Console Binary Footprint',
      slug: 'bench-footprint',
      metricLabel: 'SpectraConsole Binary',
      metricValue: '< 20 MB',
      subtext: 'Single axum + reqwest + rust-embed binary with standards-based Web Components UI.',
      order: 20,
    },
  },
  {
    id: 'fs_bench_3',
    site_id: 'fullspectra.io',
    collection: 'benchmarks',
    slug: 'bench-ports',
    title: 'Zero Public Admin Ports',
    data: {
      title: 'Zero Public Admin Ports',
      slug: 'bench-ports',
      metricLabel: 'Exposed Admin Ports',
      metricValue: '0',
      subtext: 'BFF proxy runs on your private network, injecting per-service tokens server-side with zero CORS.',
      order: 30,
    },
  },
  {
    id: 'fs_bench_4',
    site_id: 'fullspectra.io',
    collection: 'benchmarks',
    slug: 'bench-discovery',
    title: 'Discovery Contract v1',
    data: {
      title: 'Discovery Contract v1',
      slug: 'bench-discovery',
      metricLabel: 'Plugin Discovery',
      metricValue: 'v1 Auto',
      subtext: 'Probes /admin/api/v1/status to dynamically mount only the UI plugins matching active capabilities.',
      order: 40,
    },
  },

  // =========================================================================
  // THE FULLSPECTRA SUITE (projects collection — 100% SlottD-editable links/stages)
  // =========================================================================
  {
    id: 'fs_proj_gql',
    site_id: 'fullspectra.io',
    collection: 'projects',
    slug: 'spectragql',
    title: 'SpectraGQL',
    data: {
      title: 'SpectraGQL',
      slug: 'spectragql',
      category: 'opensource',
      badgeText: 'GraphQL CQRS & Event Gateway · :8000',
      description:
        'Wire-speed GraphQL CQRS gateway with deterministic UUIDv7 command receipts, AsyncAPI generation, and durable event sinks into Kafka, NATS, Redis, or HTTP—exposing full control-plane telemetry to SpectraConsole.',
      destinationUrl: 'https://spectragql.dev',
      githubUrl: 'https://github.com/brainendeavor/SpectraGQL',
      stage: 'Live',
      order: 10,
    },
  },
  {
    id: 'fs_proj_flux',
    site_id: 'fullspectra.io',
    collection: 'projects',
    slug: 'spectraflux',
    title: 'SpectraFlux',
    data: {
      title: 'SpectraFlux',
      slug: 'spectraflux',
      category: 'opensource',
      badgeText: 'Async WASM Worker Chassis · :3001',
      description:
        'High-density WebAssembly execution chassis running isolated async Fluxcells with sub-millisecond cold starts, monotonic HLC causal guards, and durable steps to drive reliable eventual consistency without container sprawl.',
      destinationUrl: 'https://spectraflux.dev',
      githubUrl: 'https://github.com/brainendeavor/SpectraFlux',
      stage: 'Live',
      order: 20,
    },
  },
  {
    id: 'fs_proj_pg',
    site_id: 'fullspectra.io',
    collection: 'projects',
    slug: 'spectrapg',
    title: 'SpectraPG',
    data: {
      title: 'SpectraPG',
      slug: 'spectrapg',
      category: 'opensource',
      badgeText: 'PGv3 Pooler, Observability & PostgREST · :6433',
      description:
        '100% PgBouncer-compatible PostgreSQL wire pooler with global prepared statement caching, zero-overhead wire observability, N+1 burst detection, and direct-to-pool PostgREST—drop in with zero app changes.',
      destinationUrl: 'https://spectrapg.dev',
      githubUrl: 'https://github.com/brainendeavor/SpectraPG',
      stage: 'Live',
      order: 30,
    },
  },
  {
    id: 'fs_proj_console',
    site_id: 'fullspectra.io',
    collection: 'projects',
    slug: 'spectraconsole',
    title: 'SpectraConsole',
    data: {
      title: 'SpectraConsole',
      slug: 'spectraconsole',
      category: 'opensource',
      badgeText: 'Unified Control Plane & Observability · :9090',
      description:
        'Single < 20 MB Rust BFF proxy and capability-driven Web Components UI unifying SpectraGQL, SpectraFlux, and SpectraPG. Auto-discovers capabilities, injects admin tokens server-side, and unlocks live topology, end-to-end UUIDv7 causal traces, and coordinated lockdown.',
      destinationUrl: '#console',
      githubUrl: '',
      stage: 'Private Preview · Public Repo Soon',
      order: 40,
    },
  },

  // =========================================================================
  // SPECTRACONSOLE DEPLOYMENT MODES (feature_cards: console_modes)
  // =========================================================================
  {
    id: 'fs_mode_sidecar',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'mode-sidecar',
    title: 'Single-Service Sidecar',
    data: {
      title: 'Single-Service Sidecar',
      slug: 'mode-sidecar',
      pageSlug: 'home',
      sectionKey: 'console_modes',
      badgeText: 'MODE 01 · 1 SERVICE',
      summary: 'Running only SpectraGQL, SpectraFlux, or SpectraPG? Pair SpectraConsole alongside that single service with zero config files.',
      content: 'Set SPECTRA_TARGETS="gql=http://127.0.0.1:8000" and quarantine the embedded UI with [admin] enable_ui = false.',
      order: 10,
    },
  },
  {
    id: 'fs_mode_hub',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'mode-hub',
    title: 'Standalone Multi-Service Hub',
    data: {
      title: 'Standalone Multi-Service Hub',
      slug: 'mode-hub',
      pageSlug: 'home',
      sectionKey: 'console_modes',
      badgeText: 'MODE 02 · 2+ SERVICES / ENVS',
      summary: 'Running multiple Spectra services or environments? Replace per-service sidecars with one centralized SpectraConsole hub.',
      content: 'Point spectra-console.toml at internal targets (*.railway.internal, *.svc.cluster.local) behind a single SPECTRA_CONSOLE_TOKEN.',
      order: 20,
    },
  },
  {
    id: 'fs_mode_autodiscover',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'mode-autodiscover',
    title: 'Local Dev Auto-Discover',
    data: {
      title: 'Local Dev Auto-Discover',
      slug: 'mode-autodiscover',
      pageSlug: 'home',
      sectionKey: 'console_modes',
      badgeText: 'MODE 03 · ZERO-CONFIG DX',
      summary: 'Developing locally? Launch SpectraConsole with a single flag and let it find every running Spectra process on your machine.',
      content: 'spectra-console --auto-discover probes :8000 (GQL), :3001 (Flux), and :6433 (PG) and mounts matching plugins immediately.',
      order: 30,
    },
  },

  // =========================================================================
  // PROGRESSIVE SYNERGIES (feature_cards: synergies)
  // =========================================================================
  {
    id: 'fs_syn_topology',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'synergy-topology',
    title: 'Live Architecture Topology',
    data: {
      title: 'Live Architecture Topology',
      slug: 'synergy-topology',
      pageSlug: 'home',
      sectionKey: 'synergies',
      badgeText: 'TOPOLOGY · ANY 2+ SERVICES',
      summary: 'Automatically activates a live topology graph across all connected SpectraGQL, SpectraFlux, and SpectraPG instances.',
      content: 'Inspect health, version parity, active capabilities, and upstream connectivity across your entire deployment in real time.',
      order: 10,
    },
  },
  {
    id: 'fs_syn_traces',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'synergy-causal-traces',
    title: 'End-to-End Causal Traces',
    data: {
      title: 'End-to-End Causal Traces',
      slug: 'synergy-causal-traces',
      pageSlug: 'home',
      sectionKey: 'synergies',
      badgeText: 'CAUSAL_TRACES · GQL + FLUX OR PG',
      summary: 'Correlate a single edge UUIDv7 command receipt in SpectraGQL through Fluxcell WASM execution all the way to PostgreSQL wire queries in SpectraPG.',
      content: 'Debug latency spikes and N+1 bursts across service boundaries without stitching together separate tracing backends.',
      order: 20,
    },
  },
  {
    id: 'fs_syn_security',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'synergy-security-hub',
    title: 'Coordinated Security Hub',
    data: {
      title: 'Coordinated Security Hub',
      slug: 'synergy-security-hub',
      pageSlug: 'home',
      sectionKey: 'synergies',
      badgeText: 'SECURITY_HUB · GQL + FLUX',
      summary: 'Trigger a coordinated emergency lockdown across gateway routes and WASM chassis killswitches with a single action.',
      content: 'POST /_console/api/v1/lockdown fans out authenticated killswitch commands over your private network in milliseconds.',
      order: 30,
    },
  },
  {
    id: 'fs_syn_quarantine',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'synergy-ui-quarantine',
    title: 'Embedded UI Quarantine & Standards UI',
    data: {
      title: 'Embedded UI Quarantine & Standards UI',
      slug: 'synergy-ui-quarantine',
      pageSlug: 'home',
      sectionKey: 'synergies',
      badgeText: 'ENABLE_UI = FALSE · WEB COMPONENTS',
      summary: 'Set [admin] enable_ui = false on each service so HTML dashboards return 404 while JSON control-plane APIs stay active for SpectraConsole.',
      content: 'Built with Custom Elements v1, Shadow DOM, Constructable Stylesheets, and a zero-dependency Flux store embedded directly into the Rust binary.',
      order: 40,
    },
  },

  // =========================================================================
  // CODE SHOWCASES
  // =========================================================================
  {
    id: 'fs_code_1',
    site_id: 'fullspectra.io',
    collection: 'code_showcases',
    slug: 'code-autodiscover',
    title: 'Zero-Config Local Auto-Discovery',
    data: {
      title: 'Zero-Config Local Auto-Discovery',
      slug: 'code-autodiscover',
      tabName: 'Local Auto-Discover',
      badgeText: 'LOCAL DX · ZERO CONFIG',
      description: 'Run SpectraConsole locally and automatically discover SpectraGQL (:8000), SpectraFlux (:3001), and SpectraPG (:6433).',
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
          description: 'Static Web Components assets are embedded via rust-embed and served from the same origin as the BFF proxy.',
        },
      ]),
      order: 10,
    },
  },
  {
    id: 'fs_code_2',
    site_id: 'fullspectra.io',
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
          title: 'Docker Ready',
          description: 'Includes ready-to-use Docker Compose and Kubernetes sidecar manifests in deploy/.',
        },
      ]),
      order: 20,
    },
  },
  {
    id: 'fs_code_3',
    site_id: 'fullspectra.io',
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
    id: 'fs_code_4',
    site_id: 'fullspectra.io',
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
          title: 'Extensible Service Plugins',
          description: 'Supports spectragql, spectraflux, spectrapg, or custom plugin identifiers conforming to the v1 contract.',
        },
      ]),
      order: 40,
    },
  },

  // =========================================================================
  // FAQS
  // =========================================================================
  {
    id: 'fs_faq_1',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-standalone',
    title: 'Do I have to adopt all three Spectra services to use FullSpectra or SpectraConsole?',
    data: {
      title: 'Do I have to adopt all three Spectra services to use FullSpectra or SpectraConsole?',
      slug: 'faq-standalone',
      question: 'Do I have to adopt all three Spectra services to use FullSpectra or SpectraConsole?',
      category: 'Adoption',
      answer:
        'No. The FullSpectra ecosystem is strictly standalone-first. You can drop SpectraPG in front of PostgreSQL, run SpectraGQL at your API edge, or deploy SpectraFlux WASM workers independently—and pair SpectraConsole as a single-service sidecar. Combining two or more services simply unlocks additional cross-service synergies automatically.',
      order: 10,
    },
  },
  {
    id: 'fs_faq_2',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-separate-sites-repos',
    title: 'Why does each Spectra service keep its own website and Git repository?',
    data: {
      title: 'Why does each Spectra service keep its own website and Git repository?',
      slug: 'faq-separate-sites-repos',
      question: 'Why does each Spectra service keep its own website and Git repository?',
      category: 'Ecosystem',
      answer:
        'Each service solves a focused infrastructure problem with its own release cadence, benchmarks, and issue tracker: spectragql.dev (brainendeavor/SpectraGQL), spectraflux.dev (brainendeavor/SpectraFlux), and spectrapg.dev (brainendeavor/SpectraPG). FullSpectra.io brings the ecosystem together without forcing teams into a monolithic repository.',
      order: 20,
    },
  },
  {
    id: 'fs_faq_3',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-console-public-repo',
    title: 'When will the SpectraConsole repository be public?',
    data: {
      title: 'When will the SpectraConsole repository be public?',
      slug: 'faq-console-public-repo',
      question: 'When will the SpectraConsole repository be public?',
      category: 'SpectraConsole',
      answer:
        'SpectraConsole is currently in private preview as we finalize v1 discovery integrations and deployment blueprints across SpectraGQL, SpectraFlux, and SpectraPG. The repository will be opened publicly under MIT / Apache-2.0 dual licensing soon.',
      order: 30,
    },
  },
  {
    id: 'fs_faq_4',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-bff-security',
    title: 'How does SpectraConsole secure internal admin ports?',
    data: {
      title: 'How does SpectraConsole secure internal admin ports?',
      slug: 'faq-bff-security',
      question: 'How does SpectraConsole secure internal admin ports?',
      category: 'Security',
      answer:
        'SpectraConsole runs an axum-based Rust BFF proxy inside your private network (such as Railway internal DNS, Kubernetes ClusterIP, or localhost). Individual service admin ports never need public ingress, and per-service admin tokens (SPECTRA_ADMIN_TOKEN, FLUX_ADMIN_TOKEN, SPECTRA_PG_ADMIN_TOKEN) are injected server-side behind a single operator token (SPECTRA_CONSOLE_TOKEN).',
      order: 40,
    },
  },
  {
    id: 'fs_faq_5',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-enable-ui-false',
    title: 'What happens to each service’s built-in admin UI when using SpectraConsole?',
    data: {
      title: 'What happens to each service’s built-in admin UI when using SpectraConsole?',
      slug: 'faq-enable-ui-false',
      question: 'What happens to each service’s built-in admin UI when using SpectraConsole?',
      category: 'Architecture',
      answer:
        'Following the Embedded UI Quarantine convention, you set [admin] enable_ui = false on each underlying service. That causes HTML dashboard routes (/admin, /dashboard, /ui) to return 404 JSON while keeping all control-plane JSON APIs and /admin/api/v1/status active for SpectraConsole.',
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

  console.log(`✅ Seeded ${records.length} published records for fullspectra.io!`);
}

runSeed();
