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
        'A GraphQL CQRS gateway, asynchronous WASM workers, seamless PostgreSQL pooling, and a unified Rust control plane—built with strict contracts for modern engineering and AI-assisted teams.',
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
      subtitle: 'A GraphQL CQRS gateway, asynchronous WASM workers, seamless PostgreSQL connection pooling, and unified causal observability.',
      description:
        'A GraphQL CQRS gateway, asynchronous WASM workers, seamless PostgreSQL pooling, and a unified Rust control plane—built with strict contracts for modern engineering and AI-assisted teams.',
      content: 'FullSpectra is the unified ecosystem of SpectraGQL, SpectraFlux, SpectraPG, and SpectraConsole.',
      template: 'standard',
    },
  },

  // =========================================================================
  // PAGE SECTIONS (home)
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
      badgeText: 'SPECTRAGQL · SPECTRAFLUX · SPECTRAPG · SPECTRACONSOLE',
      description:
        'Four focused Rust appliances—a GraphQL CQRS gateway, async WASM worker chassis, PostgreSQL wire pooler, and unified control plane—engineered to work independently and compound when combined.',
      primaryCtaText: 'Explore the Suite',
      primaryCtaUrl: '#suite',
      secondaryCtaText: 'Why in the AI Era',
      secondaryCtaUrl: '#ai-era',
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
        'Every Spectra service ships as a focused Rust binary with its own domain, repository, and documentation—and plugs together over explicit v1 contracts.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_suite',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-suite',
    title: 'Four Focused Rust Appliances. One Cohesive Stack.',
    data: {
      title: 'Four Focused Rust Appliances. One Cohesive Stack.',
      slug: 'home-suite',
      pageSlug: 'home',
      sectionKey: 'suite',
      badgeText: 'THE FULLSPECTRA SUITE',
      description:
        'Adopt any single service on its own domain and GitHub repository—or compose the full edge-to-Postgres stack with SpectraConsole unifying observability and control.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_problems',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-problems',
    title: 'Distributed-Systems Pains FullSpectra Eliminates',
    data: {
      title: 'Distributed-Systems Pains FullSpectra Eliminates',
      slug: 'home-problems',
      pageSlug: 'home',
      sectionKey: 'problems',
      badgeText: 'PROBLEMS SOLVED',
      description:
        'Microservices fail in predictable places: fragile async glue code, container sprawl, PostgreSQL connection storms, and blind-spot debugging. FullSpectra addresses each at the wire layer.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_ai_era',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-ai-era',
    title: 'Why FullSpectra Makes Sense in the AI Code-Gen Era',
    data: {
      title: 'Why FullSpectra Makes Sense in the AI Code-Gen Era',
      slug: 'home-ai-era',
      pageSlug: 'home',
      sectionKey: 'ai_era',
      badgeText: 'AI-NATIVE GUARDRAILS & CONTRACTS',
      description:
        'AI coding agents produce dramatically better software when the architecture provides crisp structural boundaries, deterministic contracts, and instant runtime feedback instead of sprawling boilerplate.',
      order: 45,
      enabled: true,
    },
  },
  {
    id: 'fs_sec_use_cases',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-use-cases',
    title: 'Honest Architectural Fit: Best Fit vs. When to Skip',
    data: {
      title: 'Honest Architectural Fit: Best Fit vs. When to Skip',
      slug: 'home-use-cases',
      pageSlug: 'home',
      sectionKey: 'use_cases',
      badgeText: 'USE CASES & TRADEOFFS',
      description:
        'No stack fits every workload. Here is where FullSpectra delivers outsized leverage—and when a simpler monolith or managed PaaS is the smarter call.',
      order: 48,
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
        'Start with one service and get immediate value. Connect two or more complementary Spectra services and SpectraConsole automatically unlocks unified cross-layer views.',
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
    id: 'fs_sec_adopters',
    site_id: 'fullspectra.io',
    collection: 'page_sections',
    slug: 'home-adopters',
    title: 'Built & Powered by the Spectra Suite',
    data: {
      title: 'Built & Powered by the Spectra Suite',
      slug: 'home-adopters',
      pageSlug: 'home',
      sectionKey: 'adopters',
      badgeText: 'IN PRODUCTION & ECOSYSTEM SHOWCASE',
      description:
        'Real platforms and infrastructure stacks running SpectraGQL, SpectraFlux, SpectraPG, and SpectraConsole in production and active R&D.',
      primaryCtaText: 'Share Your Spectra Stack',
      primaryCtaUrl: 'https://github.com/brainendeavor',
      order: 65,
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
    title: 'FullSpectra Ecosystem FAQ',
    data: {
      title: 'FullSpectra Ecosystem FAQ',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'ARCHITECTURE & ADOPTION',
      description:
        'Answers on standalone adoption, repository boundaries, AI-era guardrails, private-network security, and embedded UI quarantine.',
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
        'Explore SpectraGQL, SpectraFlux, SpectraPG, and SpectraConsole on GitHub—all dual-licensed and engineered for incremental adoption.',
      primaryCtaText: 'Browse BrainEndeavor on GitHub',
      primaryCtaUrl: 'https://github.com/brainendeavor',
      secondaryCtaText: 'Visit spectraconsole.dev',
      secondaryCtaUrl: 'https://spectraconsole.dev',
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
    slug: 'proof-rust',
    title: '4 Focused Rust Binaries',
    data: {
      title: '4 Focused Rust Binaries',
      slug: 'proof-rust',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      order: 20,
    },
  },
  {
    id: 'fs_proof_3',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'proof-ai-guardrails',
    title: 'AI-Era Structural Guardrails',
    data: {
      title: 'AI-Era Structural Guardrails',
      slug: 'proof-ai-guardrails',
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
    title: 'End-to-End Causal Tracing',
    data: {
      title: 'End-to-End Causal Tracing',
      slug: 'bench-footprint',
      metricLabel: 'Causal Traceability',
      metricValue: 'UUIDv7',
      subtext: 'Trace a single edge GraphQL mutation through async WASM Fluxcells (automatic) or existing services (set_config / SQLCommenter) all the way to Postgres wire queries.',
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
  // THE FULLSPECTRA SUITE (projects collection — all 4 services as equal peers)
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
        'High-density WebAssembly execution chassis running isolated async Fluxcells with sub-millisecond cold starts, monotonic HLC causal guards, durable steps, and automatic trace propagation on pooled PostgreSQL transactions.',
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
        '100% PgBouncer-compatible PostgreSQL wire pooler with global prepared statement caching, zero-overhead wire observability, N+1 burst detection, and direct-to-pool PostgREST—drop in with zero app changes for pooling, wire diagnostics, and PostgREST.',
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
        'Unified developer-experience control plane and observability hub across SpectraGQL, SpectraFlux, and SpectraPG. Auto-discovers services over your private network to unlock live topology, end-to-end UUIDv7 causal traces, and coordinated lockdown.',
      destinationUrl: 'https://spectraconsole.dev',
      githubUrl: 'https://github.com/brainendeavor/SpectraConsole',
      stage: 'Live',
      order: 40,
    },
  },

  // =========================================================================
  // PAINS & PROBLEMS SOLVED (feature_cards: problems)
  // =========================================================================
  {
    id: 'fs_prob_consistency',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'problem-eventual-consistency',
    title: 'Eventual Consistency Without Guesswork',
    data: {
      title: 'Eventual Consistency Without Guesswork',
      slug: 'problem-eventual-consistency',
      pageSlug: 'home',
      sectionKey: 'problems',
      badgeText: 'PAIN 01 · ASYNC CORRECTNESS',
      summary: 'Ad-hoc webhooks, out-of-order queues, and missing idempotency keys turn distributed mutations into silent data corruption.',
      content: 'SpectraGQL issues deterministic UUIDv7 command receipts at the edge while SpectraFlux enforces monotonic HLC causal guards and durable step execution.',
      order: 10,
    },
  },
  {
    id: 'fs_prob_sprawl',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'problem-container-sprawl',
    title: 'Microservice Container Sprawl & Cold-Start Tax',
    data: {
      title: 'Microservice Container Sprawl & Cold-Start Tax',
      slug: 'problem-container-sprawl',
      pageSlug: 'home',
      sectionKey: 'problems',
      badgeText: 'PAIN 02 · INFRA BLOAT',
      summary: 'Running dozens of idle Node/JVM worker containers just to process async events burns memory, slows deploys, and complicates ops.',
      content: 'SpectraFlux packs isolated WebAssembly Fluxcells into a single high-density Rust chassis with sub-millisecond cold starts and deterministic resource limits.',
      order: 20,
    },
  },
  {
    id: 'fs_prob_postgres',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'problem-postgres-storms',
    title: 'PostgreSQL Connection Exhaustion & N+1 Blind Spots',
    data: {
      title: 'PostgreSQL Connection Exhaustion & N+1 Blind Spots',
      slug: 'problem-postgres-storms',
      pageSlug: 'home',
      sectionKey: 'problems',
      badgeText: 'PAIN 03 · DATABASE BOTTLENECKS',
      summary: 'Serverless bursts and ORM resolvers quietly open hundreds of connections and fire N+1 query storms until Postgres falls over.',
      content: 'SpectraPG drops in on :6433 with 100% PgBouncer compatibility, global prepared statement caching, direct-to-pool PostgREST, and live wire-level N+1 detection.',
      order: 30,
    },
  },
  {
    id: 'fs_prob_observability',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'problem-fragmented-ops',
    title: 'Fragmented Admin UIs & Exposed Control Ports',
    data: {
      title: 'Fragmented Admin UIs & Exposed Control Ports',
      slug: 'problem-fragmented-ops',
      pageSlug: 'home',
      sectionKey: 'problems',
      badgeText: 'PAIN 04 · BLIND-SPOT DEBUGGING',
      summary: 'Juggling separate dashboards, stitching trace IDs across logs, and exposing admin ports to the public internet slows incident response.',
      content: 'SpectraConsole quarantines embedded HTML UIs, keeps admin ports strictly private, and correlates UUIDv7 traces from GraphQL edge to Postgres wire.',
      order: 40,
    },
  },

  // =========================================================================
  // WHY FULLSPECTRA IN THE AI CODE-GEN ERA (feature_cards: ai_era)
  // =========================================================================
  {
    id: 'fs_ai_contracts',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'ai-strict-contracts',
    title: 'Strict Contracts Beat Hallucinated Glue Code',
    data: {
      title: 'Strict Contracts Beat Hallucinated Glue Code',
      slug: 'ai-strict-contracts',
      pageSlug: 'home',
      sectionKey: 'ai_era',
      badgeText: 'GUARDRAIL 01 · CONTRACT SURFACE',
      summary: 'Coding agents thrive when infrastructure boundaries are declarative and unambiguous instead of buried in custom middleware.',
      content: 'GraphQL schemas, generated AsyncAPI specs, typed WASM Fluxcell signatures, and Discovery Contract v1 constrain the solution space so AI generates higher-quality code on the first pass.',
      order: 10,
    },
  },
  {
    id: 'fs_ai_blast_radius',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'ai-small-blast-radius',
    title: 'Isolated Fluxcells Keep Blast Radius Tiny',
    data: {
      title: 'Isolated Fluxcells Keep Blast Radius Tiny',
      slug: 'ai-small-blast-radius',
      pageSlug: 'home',
      sectionKey: 'ai_era',
      badgeText: 'GUARDRAIL 02 · COMPOSABLE UNITS',
      summary: 'Large entangled codebases degrade LLM context windows and cause unintended regressions across unrelated features.',
      content: 'Each async workflow lives in a small, sandboxed WASM Fluxcell with explicit inputs, outputs, and idempotency—ideal for AI agents to author, test, and refactor safely.',
      order: 20,
    },
  },
  {
    id: 'fs_ai_errors',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'ai-machine-readable-errors',
    title: 'Machine-Readable Error Catalog & Causal Traces',
    data: {
      title: 'Machine-Readable Error Catalog & Causal Traces',
      slug: 'ai-machine-readable-errors',
      pageSlug: 'home',
      sectionKey: 'ai_era',
      badgeText: 'GUARDRAIL 03 · TIGHT FEEDBACK LOOPS',
      summary: 'Vague 500 errors waste tokens and send AI agents in circles. Deterministic diagnostics turn debugging into a single-step fix.',
      content: 'Structured SC-CFG-*, GQL-CFG-*, FLUX-CFG-*, and PG-CFG-* error codes paired with SpectraConsole UUIDv7 traces give agents exact root causes and verification steps.',
      linkUrl: 'https://spectragql.dev/docs/errors',
      linkText: 'Browse Error Code Catalog ↗',
      order: 30,
    },
  },
  {
    id: 'fs_ai_runtime_safety',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'ai-runtime-guardrails',
    title: 'Runtime Safety Nets Catch AI Regressions Early',
    data: {
      title: 'Runtime Safety Nets Catch AI Regressions Early',
      slug: 'ai-runtime-guardrails',
      pageSlug: 'home',
      sectionKey: 'ai_era',
      badgeText: 'GUARDRAIL 04 · WIRE-LEVEL PROTECTION',
      summary: 'Even great AI-generated code can introduce an N+1 query loop, duplicate event dispatch, or runaway handler under real traffic.',
      content: 'SpectraPG flags N+1 bursts on the wire, SpectraFlux enforces causal idempotency, and SpectraConsole provides one-click coordinated killswitches.',
      order: 40,
    },
  },

  // =========================================================================
  // BEST FIT VS. WHEN TO SKIP (feature_cards: use_cases_best & use_cases_worst)
  // =========================================================================
  {
    id: 'fs_uc_best_1',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'best-event-driven',
    title: 'Event-Driven Microservices & CQRS APIs',
    data: {
      title: 'Event-Driven Microservices & CQRS APIs',
      slug: 'best-event-driven',
      pageSlug: 'home',
      sectionKey: 'use_cases_best',
      summary: 'Systems where GraphQL mutations trigger durable downstream workflows across Kafka, NATS, Redis, or HTTP sinks and need verifiable eventual consistency.',
      order: 10,
    },
  },
  {
    id: 'fs_uc_best_2',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'best-high-concurrency-pg',
    title: 'High-Concurrency PostgreSQL & Serverless Workloads',
    data: {
      title: 'High-Concurrency PostgreSQL & Serverless Workloads',
      slug: 'best-high-concurrency-pg',
      pageSlug: 'home',
      sectionKey: 'use_cases_best',
      summary: 'Apps hitting Postgres connection limits, paying prepared-statement overhead, or needing instant REST endpoints alongside live query observability.',
      order: 20,
    },
  },
  {
    id: 'fs_uc_best_3',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'best-ai-teams',
    title: 'AI-Assisted & Lean Platform Engineering Teams',
    data: {
      title: 'AI-Assisted & Lean Platform Engineering Teams',
      slug: 'best-ai-teams',
      pageSlug: 'home',
      sectionKey: 'use_cases_best',
      summary: 'Small teams using AI coding agents who want strong runtime guardrails, low memory footprints, and unified observability without a dedicated SRE org.',
      order: 30,
    },
  },
  {
    id: 'fs_uc_best_4',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'best-incremental',
    title: 'Incremental Modernization of Existing Stacks',
    data: {
      title: 'Incremental Modernization of Existing Stacks',
      slug: 'best-incremental',
      pageSlug: 'home',
      sectionKey: 'use_cases_best',
      summary: 'Teams that want to drop SpectraPG in front of Postgres today or add SpectraGQL at the edge without rewriting their entire backend.',
      order: 40,
    },
  },
  {
    id: 'fs_uc_worst_1',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'worst-simple-crud',
    title: 'Simple Single-Database CRUD Apps',
    data: {
      title: 'Simple Single-Database CRUD Apps',
      slug: 'worst-simple-crud',
      pageSlug: 'home',
      sectionKey: 'use_cases_worst',
      summary: 'If a single Rails, Django, Next.js, or Go monolith with direct synchronous queries solves your problem cleanly, keep it simple—don’t introduce CQRS unnecessarily.',
      order: 10,
    },
  },
  {
    id: 'fs_uc_worst_2',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'worst-static-sites',
    title: 'Static Content or Brochure Websites',
    data: {
      title: 'Static Content or Brochure Websites',
      slug: 'worst-static-sites',
      pageSlug: 'home',
      sectionKey: 'use_cases_worst',
      summary: 'Marketing sites, blogs, and documentation portals belong on static/edge hosting (like Astro + SlottD)—not an event-driven microservice gateway.',
      order: 20,
    },
  },
  {
    id: 'fs_uc_worst_3',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'worst-heavy-gpu',
    title: 'Long-Running GPU / Batch ML Pipelines',
    data: {
      title: 'Long-Running GPU / Batch ML Pipelines',
      slug: 'worst-heavy-gpu',
      pageSlug: 'home',
      sectionKey: 'use_cases_worst',
      summary: 'SpectraFlux WASM Fluxcells excel at high-density, low-latency event logic—not multi-hour CUDA training jobs or terabyte Spark shuffles.',
      order: 30,
    },
  },
  {
    id: 'fs_uc_worst_4',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'worst-blackbox-paas',
    title: 'Zero-Control Black-Box PaaS Requirements',
    data: {
      title: 'Zero-Control Black-Box PaaS Requirements',
      slug: 'worst-blackbox-paas',
      pageSlug: 'home',
      sectionKey: 'use_cases_worst',
      summary: 'FullSpectra is built for teams deploying self-hosted Rust binaries on Railway, Fly.io, Kubernetes, or bare metal—not proprietary closed SaaS lock-in.',
      order: 40,
    },
  },

  // =========================================================================
  // POWERED BY FULLSPECTRA (feature_cards: adopters)
  // =========================================================================
  {
    id: 'fs_adopt_brainendeavor',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'adopter-brainendeavor',
    title: 'BrainEndeavor Ventures',
    data: {
      title: 'BrainEndeavor Ventures',
      slug: 'adopter-brainendeavor',
      pageSlug: 'home',
      sectionKey: 'adopters',
      badgeText: 'FULL STACK · GQL + FLUX + PG + CONSOLE',
      summary: 'The founding studio behind FullSpectra—running the full 4-appliance stack across internal R&D platforms, event-driven APIs, and production PostgreSQL clusters.',
      content: 'Stack: SpectraGQL edge gateway · SpectraFlux WASM workers · SpectraPG pooler · SpectraConsole hub',
      linkUrl: 'https://brainendeavor.com',
      linkText: 'Visit brainendeavor.com ↗',
      order: 10,
    },
  },
  {
    id: 'fs_adopt_drawdown',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'adopter-drawdown',
    title: 'Drawdown.pro',
    data: {
      title: 'Drawdown.pro',
      slug: 'adopter-drawdown',
      pageSlug: 'home',
      sectionKey: 'adopters',
      badgeText: 'FINANCIAL MODELING · PG + CONSOLE',
      summary: 'Retirement drawdown simulation and portfolio analytics platform leveraging SpectraPG pooling and observability for predictable low-latency PostgreSQL workloads.',
      content: 'Stack: SpectraPG connection pooling & query telemetry · SpectraConsole sidecar',
      linkUrl: 'https://drawdown.pro',
      linkText: 'Visit drawdown.pro ↗',
      order: 20,
    },
  },
  {
    id: 'fs_adopt_splitphase',
    site_id: 'fullspectra.io',
    collection: 'feature_cards',
    slug: 'adopter-splitphase',
    title: 'SplitPhase.io',
    data: {
      title: 'SplitPhase.io',
      slug: 'adopter-splitphase',
      pageSlug: 'home',
      sectionKey: 'adopters',
      badgeText: 'EVENT WORKFLOWS · GQL + FLUX',
      summary: 'Distributed workflow and telemetry architecture pairing SpectraGQL command receipts with isolated SpectraFlux WASM execution.',
      content: 'Stack: SpectraGQL CQRS routing · SpectraFlux async Fluxcells · SpectraConsole observability',
      linkUrl: 'https://splitphase.io',
      linkText: 'Visit splitphase.io ↗',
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
      content:
        "Automatic for SpectraFlux Fluxcells; existing services opt in via pool-safe set_config('request.spectra.trace_id', $1, true) or cache-safe SQLCommenter tags (normalize_sql() strips /* ... */ before hashing).",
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
    title: 'Do I have to adopt all four Spectra appliances to use FullSpectra?',
    data: {
      title: 'Do I have to adopt all four Spectra appliances to use FullSpectra?',
      slug: 'faq-standalone',
      question: 'Do I have to adopt all four Spectra appliances to use FullSpectra?',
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
        'Each appliance solves a focused infrastructure problem with its own release cadence, benchmarks, and issue tracker: spectragql.dev (brainendeavor/SpectraGQL), spectraflux.dev (brainendeavor/SpectraFlux), spectrapg.dev (brainendeavor/SpectraPG), and spectraconsole.dev (brainendeavor/SpectraConsole). FullSpectra.io brings the ecosystem together without forcing teams into a monolithic repository.',
      order: 20,
    },
  },
  {
    id: 'fs_faq_3',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-ai-codegen',
    title: 'Why does FullSpectra pair so well with AI coding agents?',
    data: {
      title: 'Why does FullSpectra pair so well with AI coding agents?',
      slug: 'faq-ai-codegen',
      question: 'Why does FullSpectra pair so well with AI coding agents?',
      category: 'AI Era',
      answer:
        'AI code generation struggles most when architecture is ambiguous and side effects sprawl across files. FullSpectra enforces crisp contract boundaries (GraphQL, AsyncAPI, isolated WASM Fluxcells, PGv3 wire pooling), documents machine-readable error codes, and exposes live causal traces via SpectraConsole—giving both humans and AI agents tight, deterministic guardrails.',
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
  {
    id: 'fs_faq_6',
    site_id: 'fullspectra.io',
    collection: 'faqs',
    slug: 'faq-db-observability-changes',
    title: 'Does end-to-end observability through PostgreSQL require code changes in existing apps?',
    data: {
      title: 'Does end-to-end observability through PostgreSQL require code changes in existing apps?',
      slug: 'faq-db-observability-changes',
      question: 'Does end-to-end observability through PostgreSQL require code changes in existing apps?',
      category: 'Observability',
      answer:
        "Standalone SpectraPG pooling, wire diagnostics (N+1 bursts, idle-in-tx, error SQL reconstruction), and PostgREST require zero code changes. For full edge-to-DB trace correlation, SpectraFlux Fluxcells propagate trace context automatically; existing apps choose either a 1-line transaction-local SELECT set_config('request.spectra.trace_id', $1, true) bind (auto-cleared on COMMIT/ROLLBACK) or zero-round-trip SQLCommenter /* traceparent='...' */ tags (100% prepared-statement cache compatible because SpectraPG's normalize_sql() strips /* ... */ before hashing).",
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

  // Remove obsolete fullspectra.io records superseded by spectraconsole.dev and the new showcase sections
  const deleteObsolete = db.prepare(`
    DELETE FROM documents
    WHERE site_id = 'fullspectra.io'
      AND id IN (
        'fs_sec_console',
        'fs_mode_sidecar',
        'fs_mode_hub',
        'fs_mode_autodiscover',
        'fs_proof_2',
        'fs_proof_3',
        'fs_faq_3'
      )
  `);
  deleteObsolete.run();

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
