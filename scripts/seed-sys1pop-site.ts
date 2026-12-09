import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Seed script for sys1pop.com content in local Miniflare D1 SQLite.
 * Run from websites-cms:
 *   node --experimental-strip-types scripts/seed-sys1pop-site.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'sys1pop.com';
  collection: string;
  slug: string;
  title: string;
  data: Record<string, any>;
}

const records: SeedRecord[] = [
  // =========================================================================
  // SITE SETTINGS & PAGES
  // =========================================================================
  {
    id: 'sys1_settings_main',
    site_id: 'sys1pop.com',
    collection: 'site_settings',
    slug: 'default',
    title: 'Sys1Pop Site Settings',
    data: {
      title: 'Sys1Pop Site Settings',
      slug: 'default',
      siteTitle: 'Sys1Pop',
      tagline: 'Open-Source System 1 Classifier for Cloudflare Workers',
      defaultMetaDescription:
        'Free, open-source (MIT / Apache-2.0) System 1 neural classifier in Rust + Candle + WASM SIMD128 that runs inside your own Cloudflare Worker — paying only Cloudflare compute (~$1 / 1M runs).',
      githubUrl: 'https://github.com/brainendeavor/Sys1Pop',
      copyrightText: 'Free & Open Source · Dual-licensed MIT / Apache-2.0 © BrainEndeavor',
    },
  },
  {
    id: 'sys1_page_home',
    site_id: 'sys1pop.com',
    collection: 'pages',
    slug: 'home',
    title: 'Sys1Pop — Open-Source System 1 Classifier for Cloudflare Workers',
    data: {
      title: 'Sys1Pop — Open-Source System 1 Classifier for Cloudflare Workers',
      slug: 'home',
      badgeText: 'OPEN SOURCE (MIT / APACHE-2.0) · RUST + WASM SIMD128',
      subtitle: 'Free, open-source System 1 neural classification inside your own Cloudflare Worker — paying only Cloudflare compute (~$1 per 1M runs).',
      description:
        'Self-hosted in-worker neural classification across global PoPs with zero external API roundtrips, 430MB+ RAM headroom, and <0.2ms Service Bindings.',
      content: 'Sys1Pop is a free, open-source System 1 classifier for spam gating, intent routing, and RAG triage inside your own Cloudflare Worker.',
      template: 'standard',
    },
  },
  {
    id: 'sys1_page_demo',
    site_id: 'sys1pop.com',
    collection: 'pages',
    slug: 'demo',
    title: 'Sys1Pop Public Sandbox — Kick the Tires',
    data: {
      title: 'Sys1Pop Public Sandbox — Kick the Tires',
      slug: 'demo',
      badgeText: 'PUBLIC SANDBOX · LIVE SERVICE BINDING',
      subtitle: 'Test the open-source Rust/Candle WASM SIMD128 System 1 classifier live at the Cloudflare Edge.',
      description:
        'Interactive public sandbox backed by a dedicated headless sys1pop-demo Worker over a zero-hop Cloudflare Service Binding, protected by once-per-session Turnstile.',
      content: 'Test spam detection, multi-chunk RAG triage, intent routing, and general structured classification live.',
      template: 'standard',
    },
  },

  // =========================================================================
  // PAGE SECTIONS (HOME + DEMO)
  // =========================================================================
  {
    id: 'sys1_sec_hero',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Open-Source System 1 Classifier for Cloudflare Workers',
    data: {
      title: 'Open-Source System 1 Classifier for Cloudflare Workers',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'OPEN SOURCE (MIT / APACHE-2.0) · CLOUDFLARE WORKER · RUST + WASM SIMD128',
      description:
        'A free, open-source neural classifier (Rust + Candle + WASM SIMD128) that runs directly inside your own Cloudflare Worker. Classify spam, route agent intents, and prune RAG chunks in ~35ms with zero external API calls — paying only Cloudflare’s standard Worker compute (~$1 per 1M runs).',
      primaryCtaText: 'Try Public Sandbox',
      primaryCtaUrl: '/demo',
      secondaryCtaText: 'View on GitHub',
      secondaryCtaUrl: 'https://github.com/brainendeavor/Sys1Pop',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_arch',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'System 1 Classification Inside Your Cloudflare Worker',
    data: {
      title: 'System 1 Classification Inside Your Cloudflare Worker',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'ARCHITECTURE',
      description:
        'Use fast, instinctive System 1 classification inside your Worker for spam checks, intent routing, policy gates, and RAG chunk pruning — before you ever invoke a slow, expensive System 2 LLM. Sys1Pop compiles Hugging Face Candle transformers to WASM SIMD128 so your Worker classifies in-process before a network socket even opens.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_economics',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-economics',
    title: 'Why Self-Hosting on Cloudflare Workers Costs ~$1 / 1M Runs',
    data: {
      title: 'Why Self-Hosting on Cloudflare Workers Costs ~$1 / 1M Runs',
      slug: 'home-economics',
      pageSlug: 'home',
      sectionKey: 'economics',
      badgeText: 'CLOUDFLARE COMPUTE ECONOMICS',
      description:
        'Sys1Pop itself is free open-source software ($0 fees). You deploy it to your own Cloudflare account, where Workers Paid bills $0.30 per 1M requests plus $0.02 per 1M CPU-seconds — making a 35ms SIMD128 pass ~$1.00 per million runs paid directly to Cloudflare.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_models',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-models',
    title: 'Production Model Catalog — Ready to Stream from R2',
    data: {
      title: 'Production Model Catalog — Ready to Stream from R2',
      slug: 'home-models',
      pageSlug: 'home',
      sectionKey: 'models',
      badgeText: 'MODEL CATALOG',
      description:
        'Weights and tokenizers stream on-demand from Cloudflare R2 into isolate memory with LRU caching. Pick any model below to launch it immediately in the live public edge playground.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_modelforge',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-modelforge',
    title: 'Zero-Hop SDK, HTTP API & Sub-2s ModelForge',
    data: {
      title: 'Zero-Hop SDK, HTTP API & Sub-2s ModelForge',
      slug: 'home-modelforge',
      pageSlug: 'home',
      sectionKey: 'modelforge',
      badgeText: 'DEVELOPER EXPERIENCE',
      description:
        'Call Sys1Pop from any Cloudflare Worker over a Service Binding in <0.2ms, invoke it over standard HTTPS, or distill and deploy your own calibrated decision head in under 2 seconds with ModelForge.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_faq',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'home-faq',
    title: 'Frequently Asked Technical Questions',
    data: {
      title: 'Frequently Asked Technical Questions',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'TECHNICAL FAQ',
      description:
        'Details on WASM SIMD128 execution, Cloudflare R2 cold starts, isolate RAM budgets, privacy, and how the live public demo is architected.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'sys1_sec_demo_hero',
    site_id: 'sys1pop.com',
    collection: 'page_sections',
    slug: 'demo-hero',
    title: 'Kick the Tires — Live Edge Decision Studio',
    data: {
      title: 'Kick the Tires — Live Edge Decision Studio',
      slug: 'demo-hero',
      pageSlug: 'demo',
      sectionKey: 'demo_hero',
      badgeText: 'LIVE SERVICE BINDING · TURNSTILE PROTECTED',
      description:
        'Verify once with Cloudflare Turnstile to unlock a 15-minute live session. Every decision runs over a zero-hop Service Binding to a headless Rust/Candle WASM Worker and returns real forward-pass telemetry and Edge PoP metadata.',
      order: 10,
      enabled: true,
    },
  },

  // =========================================================================
  // FEATURE CARDS — HERO PROOF STRIP
  // =========================================================================
  {
    id: 'sys1_proof_cost',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'proof-cost',
    title: 'MIT / Apache-2.0',
    data: {
      title: 'MIT / Apache-2.0',
      slug: 'proof-cost',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      badgeText: 'OPEN SOURCE',
      icon: 'dollar',
      summary: 'Self-hosted in your Cloudflare account. Runs on standard Workers Paid compute (~$1 per 1M classifications).',
      order: 10,
    },
  },
  {
    id: 'sys1_proof_latency',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'proof-latency',
    title: '20–40ms Warm Classification',
    data: {
      title: '20–40ms Warm Classification',
      slug: 'proof-latency',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      badgeText: 'WASM SIMD128',
      icon: 'zap',
      summary: 'Pure in-isolate Candle forward pass with <0.05ms in-memory LRU cache hits for repeat payloads.',
      order: 20,
    },
  },
  {
    id: 'sys1_proof_ram',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'proof-ram',
    title: '430MB+ RAM Headroom',
    data: {
      title: '430MB+ RAM Headroom',
      slug: 'proof-ram',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      badgeText: '512MB WORKER',
      icon: 'cpu',
      summary: 'INT8 33.4M MiniLM backbone leaves >80% of Worker RAM free for multi-chunk RAG triage.',
      order: 30,
    },
  },
  {
    id: 'sys1_proof_ipc',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'proof-ipc',
    title: '<0.2ms Service Binding',
    data: {
      title: '<0.2ms Service Binding',
      slug: 'proof-ipc',
      pageSlug: 'home',
      sectionKey: 'hero_proof',
      badgeText: 'ZERO NETWORK HOP',
      icon: 'network',
      summary: 'Call Sys1Pop privately from sibling Cloudflare Workers with zero public egress or SaaS data leakage.',
      order: 40,
    },
  },

  // =========================================================================
  // FEATURE CARDS — HOW IT RUNS (SELF-HOSTED DEPLOYMENT)
  // =========================================================================
  {
    id: 'sys1_how_clone',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'how-it-runs-clone',
    title: '1. Grab the Repo',
    data: {
      title: '1. Grab the Repo',
      slug: 'how-it-runs-clone',
      pageSlug: 'home',
      sectionKey: 'how_it_runs',
      badgeText: 'STEP 01 · MIT / APACHE-2.0',
      icon: 'code',
      summary: 'Clone the open-source Sys1Pop repo or install @sys1pop/sdk & CLI. Zero licensing fees, zero vendor lock-in.',
      order: 10,
    },
  },
  {
    id: 'sys1_how_deploy',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'how-it-runs-deploy',
    title: '2. Deploy Your Worker + R2',
    data: {
      title: '2. Deploy Your Worker + R2',
      slug: 'how-it-runs-deploy',
      pageSlug: 'home',
      sectionKey: 'how_it_runs',
      badgeText: 'STEP 02 · WRANGLER DEPLOY',
      icon: 'cloud',
      summary: 'Run wrangler deploy to host the Rust/WASM classifier and R2 model bucket directly inside your own Cloudflare account.',
      order: 20,
    },
  },
  {
    id: 'sys1_how_classify',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'how-it-runs-classify',
    title: '3. Classify at the Edge',
    data: {
      title: '3. Classify at the Edge',
      slug: 'how-it-runs-classify',
      pageSlug: 'home',
      sectionKey: 'how_it_runs',
      badgeText: 'STEP 03 · <0.2MS IPC',
      icon: 'zap',
      summary: 'Call your Worker over a private <0.2ms Service Binding or HTTPS. No third-party API, no per-call fees.',
      order: 30,
    },
  },

  // =========================================================================
  // FEATURE CARDS — ARCHITECTURE
  // =========================================================================
  {
    id: 'sys1_arch_wasm',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'arch-wasm-simd',
    title: 'Pure In-Worker Candle WASM SIMD128',
    data: {
      title: 'Pure In-Worker Candle WASM SIMD128',
      slug: 'arch-wasm-simd',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: '3x–4x THROUGHPUT',
      icon: 'cpu',
      summary:
        'Compiled to wasm32-unknown-unknown with -C target-feature=+simd128 for native V8 vector acceleration without external GPU queues.',
      content:
        '- Zero external HTTP roundtrips or cold GPU queues\n- Deterministic typed outputs: boolean, choice, and calibrated score heads\n- 100% edge-private: payloads never leave your Cloudflare isolate',
      order: 10,
    },
  },
  {
    id: 'sys1_arch_r2',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'arch-r2-streaming',
    title: 'Dynamic R2 Weight Streaming & LRU Cache',
    data: {
      title: 'Dynamic R2 Weight Streaming & LRU Cache',
      slug: 'arch-r2-streaming',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'ZERO EGRESS FEES',
      icon: 'database',
      summary:
        'Model safetensors and tokenizers stream on-demand from Cloudflare R2 (~120ms cold load) and stay pinned in isolate RAM via OnceCell.',
      content:
        '- Hot-swap or deploy new calibrated heads to R2 without recompiling Rust\n- Built-in in-isolate DecisionCache returns repeat queries in <0.05ms ($0.00 CPU)\n- Supports multi-model catalog routing from a single Worker deployment',
      order: 20,
    },
  },
  {
    id: 'sys1_arch_rag',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'arch-rag-triage',
    title: 'Multi-Chunk RAG Triage & Sufficiency Gating',
    data: {
      title: 'Multi-Chunk RAG Triage & Sufficiency Gating',
      slug: 'arch-rag-triage',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'SYSTEM 1 PRE-FILTER',
      icon: 'layers',
      summary:
        'Score retrieved context chunks at the edge, prune irrelevant noise, and decide whether to generate, re-fetch, or clarify before invoking a costly LLM.',
      content:
        '- Cuts downstream LLM prompt tokens by 40%–70%\n- Explicit relevance_threshold and sufficiency_threshold controls\n- Over 430MB of isolate RAM headroom for concurrent batch scoring',
      order: 30,
    },
  },
  {
    id: 'sys1_arch_binding',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'arch-service-bindings',
    title: 'Zero-Hop Cloudflare Service Bindings',
    data: {
      title: 'Zero-Hop Cloudflare Service Bindings',
      slug: 'arch-service-bindings',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'PRIVATE MICROSERVICE',
      icon: 'shield',
      summary:
        'Deploy Sys1Pop completely headless (workers_dev = false, ENABLE_UI = false) and bind it directly to your API, form gateway, or agent router.',
      content:
        '- Sub-0.2ms in-PoP IPC via env.SYS1POP.fetch()\n- Bearer token authentication (SECURE_DECIDE_API=true) for defense in depth\n- Same @sys1pop/sdk client supports both Service Bindings and external HTTPS',
      order: 40,
    },
  },

  // =========================================================================
  // FEATURE CARDS — PRODUCTION MODEL CATALOG
  // =========================================================================
  {
    id: 'sys1_model_base',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'model-sys1-base',
    title: 'sys1-base',
    data: {
      title: 'sys1-base',
      slug: 'model-sys1-base',
      pageSlug: 'home',
      sectionKey: 'models',
      badgeText: '33.4M MINILM · GENERAL',
      icon: 'brain',
      summary:
        'General-purpose System 1 cross-encoder for structured boolean gates, multi-class choices, and 1–5 confidence scoring across arbitrary state payloads.',
      content:
        '- Ideal for policy checks, escalation gates, and form triage\n- ~34MB INT8 safetensors footprint in R2\n- ~35ms warm forward pass on V8 WASM SIMD128',
      linkUrl: '/demo?model=sys1-base',
      linkText: 'Test in Live Sandbox →',
      order: 10,
    },
  },
  {
    id: 'sys1_model_spam',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'model-spam-detector-v1',
    title: 'spam-detector-v1',
    data: {
      title: 'spam-detector-v1',
      slug: 'model-spam-detector-v1',
      pageSlug: 'home',
      sectionKey: 'models',
      badgeText: 'ANTI-SPAM · FREEFORMER',
      icon: 'shield',
      summary:
        'Edge anti-spam and abuse classifier for contact forms, comment streams, and signups — eliminating $50–$150/mo third-party anti-spam SaaS bills.',
      content:
        '- Detects phishing links, SEO spam, and gibberish submissions in <40ms\n- Returns is_spam boolean, spam_category choice, and severity score\n- 100% private: user submissions never leave your Cloudflare account',
      linkUrl: '/demo?model=spam-detector-v1',
      linkText: 'Test in Live Sandbox →',
      order: 20,
    },
  },
  {
    id: 'sys1_model_rag',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'model-rag-triage-v1',
    title: 'rag-triage-v1',
    data: {
      title: 'rag-triage-v1',
      slug: 'model-rag-triage-v1',
      pageSlug: 'home',
      sectionKey: 'models',
      badgeText: 'MULTI-CHUNK RAG',
      icon: 'book',
      summary:
        'Batch-evaluates retrieved context passages against a user query, prunes irrelevant chunks, and assesses context sufficiency before calling an LLM.',
      content:
        '- Scores each chunk individually and filters below relevance_threshold\n- Outputs sufficient_context, action_required, and relevance_rating\n- Prevents hallucination by triggering fetch_more_docs or clarify_with_user',
      linkUrl: '/demo?model=rag-triage-v1',
      linkText: 'Test in Live Sandbox →',
      order: 30,
    },
  },
  {
    id: 'sys1_model_intent',
    site_id: 'sys1pop.com',
    collection: 'feature_cards',
    slug: 'model-intent-router-v1',
    title: 'intent-router-v1',
    data: {
      title: 'intent-router-v1',
      slug: 'model-intent-router-v1',
      pageSlug: 'home',
      sectionKey: 'models',
      badgeText: 'AGENT ROUTING',
      icon: 'zap',
      summary:
        'Sub-40ms omni-box intent router, tool dispatcher, and destructive-action confirmation gate for autonomous AI agents.',
      content:
        '- Routes simple commands directly to deterministic tools without an LLM turn\n- Flags high-risk operations requiring human confirmation\n- Designed for real-time chat, voice, and CLI agent front-doors',
      linkUrl: '/demo?model=intent-router-v1',
      linkText: 'Test in Live Sandbox →',
      order: 40,
    },
  },

  // =========================================================================
  // BENCHMARKS
  // =========================================================================
  {
    id: 'sys1_bench_sys1pop',
    site_id: 'sys1pop.com',
    collection: 'benchmarks',
    slug: 'bench-sys1pop',
    title: 'Sys1Pop (Self-Hosted on CF Workers)',
    data: {
      title: 'Sys1Pop (Self-Hosted on CF Workers)',
      slug: 'bench-sys1pop',
      metricLabel: '1,000,000 Runs (CF Bill)',
      metricValue: '~$1.00*',
      subtext: 'Free OSS ($0 fees) · Cloudflare bill ($0.30 req + $0.70 CPU) · 38–45ms warm · 100% Edge Private',
      order: 10,
    },
  },
  {
    id: 'sys1_bench_jev',
    site_id: 'sys1pop.com',
    collection: 'benchmarks',
    slug: 'bench-jev',
    title: 'Proprietary Jev (TypeSafe AI)',
    data: {
      title: 'Proprietary Jev (TypeSafe AI)',
      slug: 'bench-jev',
      metricLabel: '1,000,000 Decisions',
      metricValue: '$8.40',
      subtext: '$0.042 / 1M input tokens · 8.4x more expensive than Sys1Pop · Third-party cloud',
      order: 15,
    },
  },
  {
    id: 'sys1_bench_workers_ai',
    site_id: 'sys1pop.com',
    collection: 'benchmarks',
    slug: 'bench-workers-ai',
    title: 'Cloudflare Workers AI',
    data: {
      title: 'Cloudflare Workers AI',
      slug: 'bench-workers-ai',
      metricLabel: '1,000,000 Decisions',
      metricValue: '$12.00',
      subtext: 'Neuron-billed (~$0.011 / 1K Neurons) · 12x more expensive than Sys1Pop',
      order: 20,
    },
  },
  {
    id: 'sys1_bench_gpt4o_mini',
    site_id: 'sys1pop.com',
    collection: 'benchmarks',
    slug: 'bench-gpt4o-mini',
    title: 'OpenAI GPT-4o-mini',
    data: {
      title: 'OpenAI GPT-4o-mini',
      slug: 'bench-gpt4o-mini',
      metricLabel: '1,000,000 Decisions',
      metricValue: '$35–$70',
      subtext: '$0.15/1M in + $0.60/1M out · 120–350ms WAN latency · Third-party cloud',
      order: 30,
    },
  },
  {
    id: 'sys1_bench_saas',
    site_id: 'sys1pop.com',
    collection: 'benchmarks',
    slug: 'bench-saas',
    title: 'Dedicated Anti-Spam SaaS',
    data: {
      title: 'Dedicated Anti-Spam SaaS',
      slug: 'bench-saas',
      metricLabel: '1,000,000 Decisions',
      metricValue: '$50–$150',
      subtext: 'Fixed monthly tiers or per-check billing · Public WAN roundtrip · Third-party cloud',
      order: 40,
    },
  },

  // =========================================================================
  // CODE SHOWCASES (DEVELOPER EXPERIENCE & MODELFORGE)
  // =========================================================================
  {
    id: 'sys1_code_sdk',
    site_id: 'sys1pop.com',
    collection: 'code_showcases',
    slug: 'sdk-service-binding',
    title: 'Zero-Hop Worker Service Binding (@sys1pop/sdk)',
    data: {
      title: 'Zero-Hop Worker Service Binding (@sys1pop/sdk)',
      slug: 'sdk-service-binding',
      tabName: '1. Service Binding SDK',
      badgeText: '<0.2MS IN-POP IPC',
      description:
        'Bind your headless sys1pop Worker privately in wrangler.toml and call it directly with @sys1pop/sdk — zero public network hop.',
      codeTitle: 'src/worker.ts',
      language: 'typescript',
      code: `import { Sys1Pop } from "@sys1pop/sdk";

export default {
  async fetch(request: Request, env: Env) {
    const sys1 = new Sys1Pop({
      binding: env.SYS1POP,
      token: env.SYS1POP_API_TOKEN,
    });

    const decision = await sys1.decide({
      model: "spam-detector-v1",
      state: "Claim your FREE crypto airdrop now at sketchy-link.xyz!",
      questions: [
        { id: "is_spam", type: "boolean" },
        { id: "action", type: "choice", options: ["allow", "flag", "block"] },
        { id: "risk_score", type: "score", min: 1, max: 5 },
      ],
    });

    return Response.json(decision);
  },
};`,
      order: 10,
    },
  },
  {
    id: 'sys1_code_http',
    site_id: 'sys1pop.com',
    collection: 'code_showcases',
    slug: 'http-decide-api',
    title: 'Standard HTTPS Decision API (curl)',
    data: {
      title: 'Standard HTTPS Decision API (curl)',
      slug: 'http-decide-api',
      tabName: '2. HTTP API',
      badgeText: 'POST /V1/DECIDE',
      description:
        'Call Sys1Pop from any language or backend over HTTPS with Bearer token authentication when SECURE_DECIDE_API=true.',
      codeTitle: 'Terminal',
      language: 'bash',
      code: `curl -X POST https://sys1pop.your-domain.workers.dev/v1/decide \\
  -H "Authorization: Bearer $SYS1POP_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "rag-triage-v1",
    "state": "User Query: How do I bind an R2 bucket in wrangler.toml?",
    "context_chunks": [
      "Doc 1: R2 stores unstructured data with zero egress fees.",
      "Doc 2: Add [[r2_buckets]] to wrangler.toml with binding and bucket_name."
    ],
    "triage_config": { "relevance_threshold": 0.3, "sufficiency_threshold": 0.5 },
    "questions": [
      { "id": "sufficient_context", "type": "boolean" },
      { "id": "action_required", "type": "choice", "options": ["generate_answer", "fetch_more_docs", "clarify_with_user"] }
    ]
  }'`,
      order: 20,
    },
  },
  {
    id: 'sys1_code_modelforge',
    site_id: 'sys1pop.com',
    collection: 'code_showcases',
    slug: 'modelforge-spec',
    title: 'ModelForge: Distill & Deploy a Custom Head in <2s',
    data: {
      title: 'ModelForge: Distill & Deploy a Custom Head in <2s',
      slug: 'modelforge-spec',
      tabName: '3. ModelForge Spec',
      badgeText: 'SUB-2S TRAINING · R2 DEPLOY',
      description:
        'Define your domain questions and labeled examples in a declarative spec JSON, compile calibrated weights with ModelForge, and stream them to R2.',
      codeTitle: 'support-triage.spec.json',
      language: 'json',
      code: `{
  "model_id": "support-triage-v1",
  "backbone": "sentence-transformers/all-MiniLM-L6-v2",
  "quantization": "int8",
  "questions": [
    { "id": "needs_human", "type": "boolean" },
    { "id": "queue", "type": "choice", "options": ["billing", "technical", "sales"] },
    { "id": "urgency", "type": "score", "min": 1, "max": 5 }
  ],
  "deploy": {
    "r2_bucket": "sys1pop-models",
    "prefix": "models/support-triage-v1"
  }
}`,
      order: 30,
    },
  },

  // =========================================================================
  // FAQ ITEMS
  // =========================================================================
  {
    id: 'sys1_faq_is_paid',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'is-sys1pop-paid',
    title: 'Is Sys1Pop a paid service? Do you charge $1 per 1M decisions?',
    data: {
      question: 'Is Sys1Pop a paid service? Do you charge $1 per 1M decisions?',
      slug: 'is-sys1pop-paid',
      answer:
        'No. Sys1Pop is a 100% free, open-source project (MIT / Apache-2.0) — we do not run a paid API or charge usage fees. You deploy Sys1Pop as a Cloudflare Worker in your own account, and the ~$1 per 1M figure is solely Cloudflare’s standard Workers Paid billing ($0.30/1M requests + ~$0.70 for 35ms of CPU time). The live sandbox on sys1pop.com is just a free public playground running the open-source Worker.',
      category: 'Licensing',
      pageSlug: 'home',
      order: 5,
    },
  },
  {
    id: 'sys1_faq_why_wasm',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'why-in-worker-wasm',
    title: 'Why run Candle in WASM instead of calling an external LLM API?',
    data: {
      question: 'Why run Candle in WASM instead of calling an external LLM API?',
      slug: 'why-in-worker-wasm',
      answer:
        'System 1 tasks — spam gating, intent routing, policy checks, and RAG chunk pruning — do not need a 70B generative model. Running a 33.4M INT8 MiniLM cross-encoder directly inside your Cloudflare Worker via Rust + Candle + WASM SIMD128 eliminates external WAN roundtrips, drops cost to ~$1.00 per 1M decisions, and keeps sensitive payloads 100% inside your Cloudflare isolate.',
      category: 'Architecture',
      pageSlug: 'home',
      order: 10,
    },
  },
  {
    id: 'sys1_faq_cold_start',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'cold-start-and-r2',
    title: 'How fast are cold starts when streaming weights from Cloudflare R2?',
    data: {
      question: 'How fast are cold starts when streaming weights from Cloudflare R2?',
      slug: 'cold-start-and-r2',
      answer:
        'A 33.4M INT8 MiniLM model (~33MB) streams from R2 and initializes in Candle in ~120ms on a cold isolate. Once loaded, the engine stays pinned in isolate memory via OnceCell (<1ms setup), warm forward passes execute in 20–40ms, and repeated payloads hit the in-isolate LRU DecisionCache in <0.05ms ($0.00 CPU).',
      category: 'Performance',
      pageSlug: 'home',
      order: 20,
    },
  },
  {
    id: 'sys1_faq_memory',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'worker-memory-headroom',
    title: 'Will running neural inference hit Cloudflare Worker memory limits?',
    data: {
      question: 'Will running neural inference hit Cloudflare Worker memory limits?',
      slug: 'worker-memory-headroom',
      answer:
        'No. Cloudflare Workers Paid isolates provide up to 512MB of RAM. Sys1Pop uses ~34MB for INT8 weights, ~26MB for Candle tensor workspace, and ~22MB for V8/WASM overhead — leaving over 430MB of free headroom for multi-chunk RAG pipelines and in-memory LRU caching.',
      category: 'Performance',
      pageSlug: 'home',
      order: 30,
    },
  },
  {
    id: 'sys1_faq_demo_security',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'how-is-public-demo-secured',
    title: 'How is the live public demo on sys1pop.com protected?',
    data: {
      question: 'How is the live public demo on sys1pop.com protected?',
      slug: 'how-is-public-demo-secured',
      answer:
        'The public demo dogfoods Sys1Pop’s recommended production topology: sys1pop.com verifies visitors once per browser session using Cloudflare Turnstile (issuing an HttpOnly HMAC-SHA256 session cookie), enforces strict payload limits, and forwards requests over a private zero-hop Service Binding to a dedicated headless sys1pop-demo Worker with admin APIs disabled.',
      category: 'Security',
      pageSlug: 'home',
      order: 40,
    },
  },
  {
    id: 'sys1_faq_license',
    site_id: 'sys1pop.com',
    collection: 'qa_items',
    slug: 'open-source-license',
    title: 'What license is Sys1Pop released under?',
    data: {
      question: 'What license is Sys1Pop released under?',
      slug: 'open-source-license',
      answer:
        'Sys1Pop is dual-licensed under Apache-2.0 and MIT — you may choose either license for commercial, self-hosted, or open-source deployments.',
      category: 'Licensing',
      pageSlug: 'home',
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

  console.log(`✅ Seeded ${records.length} records for sys1pop.com!`);
}

runSeed();
