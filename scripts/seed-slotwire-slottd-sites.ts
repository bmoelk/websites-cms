import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Seed script for slotwire.dev and slottd.dev content in local Miniflare D1 SQLite.
 * Run from websites-cms:
 *   node --experimental-strip-types scripts/seed-slotwire-slottd-sites.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'slotwire.dev' | 'slottd.dev';
  collection: string;
  slug: string;
  title: string;
  data: Record<string, any>;
}

const records: SeedRecord[] = [
  // =========================================================================
  // SLOTWIRE.DEV
  // =========================================================================
  {
    id: 'sw_settings_main',
    site_id: 'slotwire.dev',
    collection: 'site_settings',
    slug: 'default',
    title: 'SlotWire Site Settings',
    data: {
      title: 'SlotWire Site Settings',
      slug: 'default',
      siteTitle: 'SlotWire',
      tagline: 'Define your slots, wire them up.',
      defaultMetaDescription:
        'End the Headless Disconnect in Astro. SlotWire brings 2-way Zod schema contracts, design-first semantic archetypes, content transformers, build-time validation, and visual in-situ editing with 0 KB production JS.',
      githubUrl: 'https://github.com/bmoelk/slotwire',
      copyrightText: 'MIT License © BrainEndeavor',
    },
  },
  {
    id: 'sw_page_home',
    site_id: 'slotwire.dev',
    collection: 'pages',
    slug: 'home',
    title: 'SlotWire — Built for Astro, Connected to Any Headless CMS',
    data: {
      title: 'SlotWire — Built for Astro, Connected to Any Headless CMS',
      slug: 'home',
      badgeText: 'ASTRO-NATIVE CMS CONTRACT BRIDGE',
      subtitle: '2-way Zod schema contracts, transformers, and visual in-situ editing with 0 KB production JS.',
      description: 'End the Headless Disconnect in Astro with fail-fast contracts and semantic archetypes.',
      content: 'SlotWire bridges Astro frontends and Headless CMS backends without runtime bloat.',
      template: 'standard',
    },
  },

  // ── slotwire.dev: page_sections ───────────────────────────────────────────
  {
    id: 'sw_sec_hero',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Visual Context for Any Headless CMS',
    data: {
      title: 'Visual Context for Any Headless CMS',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: '2-WAY CONTRACTS · CONTENT TRANSFORMERS · 0 KB PROD JS',
      description:
        'Give editors live visual context and keep your frontend and CMS permanently in sync. SlotWire pairs 2-way Zod contracts, content transformers, and in-situ Assist Mode with Astro’s static HTML speed and 0 KB production JS.',
      primaryCtaText: 'Quick Start in Astro',
      primaryCtaUrl: '#quickstart',
      secondaryCtaText: 'Pair with SlottD CMS ↗',
      secondaryCtaUrl: 'https://slottd.dev',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_why',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-why-slotwire',
    title: 'Why SlotWire Exists: Closing the Headless Gap',
    data: {
      title: 'Why SlotWire Exists: Closing the Headless Gap',
      slug: 'home-why-slotwire',
      pageSlug: 'home',
      sectionKey: 'why_slotwire',
      badgeText: 'THE PROBLEM',
      description:
        'Astro gives teams unbeatable static performance and clean component boundaries, but pairing it with a traditional Headless CMS often triggers the "CMS Hangover": ad-hoc schemas, silent production breakages, and form-filling fatigue.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_features',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-features',
    title: 'Designed for Astro’s Zero-JS Architecture',
    data: {
      title: 'Designed for Astro’s Zero-JS Architecture',
      slug: 'home-features',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'CORE CAPABILITIES',
      description:
        'SlotWire is strictly a Contract, Content Transformer, and Visual In-Situ Bridge — never a bloated ORM or client-side page builder. Astro owns data fetching and rendering; SlotWire enforces contracts and lights up visual editing on staging.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_transformers',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-transformers',
    title: 'Content Transformers: Turn Any Messy CMS Payload into Clean Astro Props',
    data: {
      title: 'Content Transformers: Turn Any Messy CMS Payload into Clean Astro Props',
      slug: 'home-transformers',
      pageSlug: 'home',
      sectionKey: 'transformers',
      badgeText: 'CONTENT TRANSFORMER PIPELINE (tx)',
      description:
        'Real-world CMS data is rarely clean — think WordPress shortcodes, Divi markup, Gutenberg comments, or nested Strapi v4 attributes. SlotWire’s built-in `tx` content transformer toolkit extracts, sanitizes, and shapes raw payloads before Zod validation ever runs.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_wordpress',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-wordpress',
    title: 'Decoupled WordPress Without Breaking Editorial Workflows',
    data: {
      title: 'Decoupled WordPress Without Breaking Editorial Workflows',
      slug: 'home-wordpress',
      pageSlug: 'home',
      sectionKey: 'wordpress',
      badgeText: 'DECOUPLED WORDPRESS APPROACH',
      description:
        'Keep editors inside familiar WordPress (Gutenberg, ACF Pro, Yoast/RankMath) while developers ship blazing-fast, zero-JS static Astro sites. SlotWire restores live Previews, eliminates ACF guesswork, sanitizes legacy shortcodes via content transformers, and guards builds against empty fields.',
      order: 65,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_quickstart',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-quickstart',
    title: 'Wire Up Astro in Five Minutes',
    data: {
      title: 'Wire Up Astro in Five Minutes',
      slug: 'home-quickstart',
      pageSlug: 'home',
      sectionKey: 'quickstart',
      badgeText: 'ASTRO INTEGRATION WORKFLOW',
      description:
        'Define your Zod contracts and content transformers in `slotwire.config.ts`, plug `@slotwire/astro` into `astro.config.mjs`, wrap UI regions with `<SlotWire />`, and run `npx slotwire scan` in CI.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_ecosystem',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-ecosystem',
    title: 'Works with Any CMS — Engineered Natively with SlottD',
    data: {
      title: 'Works with Any CMS — Engineered Natively with SlottD',
      slug: 'home-ecosystem',
      pageSlug: 'home',
      sectionKey: 'ecosystem',
      badgeText: 'UNIVERSAL CMS ADAPTERS',
      description:
        'Use SlotWire with Directus, WordPress, Strapi, Payload, SonicJS, Keystatic, or Decap — or pair it with SlottD, the edge-native Cloudflare Workers micro-CMS built specifically as SlotWire’s native companion.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_archetypes',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-archetypes',
    title: 'Canonical Semantic Archetypes',
    data: {
      title: 'Canonical Semantic Archetypes',
      slug: 'home-archetypes',
      pageSlug: 'home',
      sectionKey: 'archetypes',
      badgeText: '@slotwire/core',
      description: 'Standardized structural building blocks — zero schema guesswork for developers and AI coding agents.',
      primaryCtaText: 'Read the full Content Archetypes guide →',
      primaryCtaUrl: '/docs/archetypes',
      order: 35,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_slottd_spotlight',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-slottd-spotlight',
    title: 'Pair SlotWire with SlottD for an Edge-Native CMS',
    data: {
      title: 'Pair SlotWire with SlottD for an Edge-Native CMS',
      slug: 'home-slottd-spotlight',
      pageSlug: 'home',
      sectionKey: 'slottd_spotlight',
      badgeText: 'Native Companion Micro-CMS',
      description:
        'Want a headless CMS engineered from day one for Astro + SlotWire? SlottD runs natively on Cloudflare Workers, D1, and R2 with Directus-compatible REST, Git-preserved releases, live slotwire_preview=true draft bypass, and pre-publish contract verification hooks.',
      primaryCtaText: 'Explore slottd.dev',
      primaryCtaUrl: 'https://slottd.dev',
      order: 62,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_wordpress_callout',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-wordpress-callout',
    title: 'How WordPress Slots Stay Clean & Portable',
    data: {
      title: 'How WordPress Slots Stay Clean & Portable',
      slug: 'home-wordpress-callout',
      pageSlug: 'home',
      sectionKey: 'wordpress_callout',
      badgeText: 'WP BOUNDARIES',
      description:
        'Editors wrap page sections in a lightweight [slotwire_slot key="hero"] shortcode or Gutenberg SlotWire Slot block. SlotWire’s tx.createSlotPipeline strips Divi/HTML noise into strict Astro props, restores native WP Preview via preview_post_link, and can export bounded pages as a clean ZIP ready for SlottD whenever you outgrow WordPress.',
      order: 68,
      enabled: true,
    },
  },
  {
    id: 'sw_sec_faq',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'home-faq',
    title: 'Frequently Asked Questions',
    data: {
      title: 'Frequently Asked Questions',
      slug: 'home-faq',
      pageSlug: 'home',
      sectionKey: 'faq',
      badgeText: 'ARCHITECTURE FAQ',
      description: 'Key design boundaries, Astro integration details, and how SlotWire stays zero-overhead.',
      order: 70,
      enabled: true,
    },
  },

  // ── slotwire.dev: feature_cards (hero_proof) ──────────────────────────────
  {
    id: 'sw_proof_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'proof-astro-native',
    title: 'Astro 5 & 7',
    data: { title: 'Astro 5 & 7', slug: 'proof-astro-native', pageSlug: 'home', sectionKey: 'hero_proof', order: 10 },
  },
  {
    id: 'sw_proof_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'proof-zero-js',
    title: '0 KB Production JS',
    data: { title: '0 KB Production JS', slug: 'proof-zero-js', pageSlug: 'home', sectionKey: 'hero_proof', order: 20 },
  },
  {
    id: 'sw_proof_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'proof-zod-tx',
    title: 'Zod Contracts + Content Transformers',
    data: { title: 'Zod Contracts + Content Transformers', slug: 'proof-zod-tx', pageSlug: 'home', sectionKey: 'hero_proof', order: 30 },
  },
  {
    id: 'sw_proof_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'proof-fail-fast',
    title: 'Fail-Fast Build Validation',
    data: { title: 'Fail-Fast Build Validation', slug: 'proof-fail-fast', pageSlug: 'home', sectionKey: 'hero_proof', order: 40 },
  },

  // ── slotwire.dev: feature_cards (comparison) ──────────────────────────────
  {
    id: 'sw_cmp_model_first',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'cmp-model-first',
    title: 'Traditional Headless (Model-First)',
    data: {
      title: 'Traditional Headless (Model-First)',
      slug: 'cmp-model-first',
      pageSlug: 'home',
      sectionKey: 'comparison',
      badgeText: 'model-first',
      content: [
        'Start in a blank CMS schema builder and invent ad-hoc tables per page',
        'Hope frontend Astro components stay aligned with CMS field names',
        'Editors fill disconnected forms with zero visual context',
        'Ship heavy client-side visual page-builder JS bundles to production',
      ].join('\n'),
      order: 10,
    },
  },
  {
    id: 'sw_cmp_design_first',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'cmp-design-first',
    title: 'Astro + SlotWire (Design-First)',
    data: {
      title: 'Astro + SlotWire (Design-First)',
      slug: 'cmp-design-first',
      pageSlug: 'home',
      sectionKey: 'comparison',
      badgeText: 'design-first',
      content: [
        'Build clean Astro UI components first, backed by canonical Semantic Archetypes',
        'Enforce 2-way Zod contracts at build time (slotwire scan) & pre-publish',
        'Click any visual slot in Astro staging Assist Mode to jump straight to the CMS record',
        'Astro owns data fetching & static HTML — SlotWire ships 0 KB JS to production',
      ].join('\n'),
      order: 20,
    },
  },

  // ── slotwire.dev: feature_cards (archetypes) ──────────────────────────────
  {
    id: 'sw_arch_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-pages',
    title: 'pages',
    data: { title: 'pages', slug: 'arch-pages', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Top-level routes, SEO metadata & layout templates', order: 10 },
  },
  {
    id: 'sw_arch_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-page-sections',
    title: 'page_sections',
    data: { title: 'page_sections', slug: 'arch-page-sections', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Composite (pageSlug + sectionKey) modular layout slots', order: 20 },
  },
  {
    id: 'sw_arch_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-feature-cards',
    title: 'feature_cards',
    data: { title: 'feature_cards', slug: 'arch-feature-cards', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Responsive 1–4 col grids & bento tiles', order: 30 },
  },
  {
    id: 'sw_arch_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-gallery',
    title: 'gallery',
    data: { title: 'gallery', slug: 'arch-gallery', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Universal media arrays & visual showcases', order: 40 },
  },
  {
    id: 'sw_arch_5',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-endorsements',
    title: 'endorsements',
    data: { title: 'endorsements', slug: 'arch-endorsements', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Partner quotes, reviews & social proof', order: 50 },
  },
  {
    id: 'sw_arch_6',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-qa-items',
    title: 'qa_items',
    data: { title: 'qa_items', slug: 'arch-qa-items', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Structured Q&A & Schema.org FAQPage pairs', order: 60 },
  },
  {
    id: 'sw_arch_7',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-site-navigation',
    title: 'site_navigation',
    data: { title: 'site_navigation', slug: 'arch-site-navigation', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Typed header, dropdown & footer menus', order: 70 },
  },
  {
    id: 'sw_arch_8',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'arch-authors',
    title: 'authors',
    data: { title: 'authors', slug: 'arch-authors', pageSlug: 'home', sectionKey: 'archetypes', summary: 'Normalized contributor & team profiles', order: 80 },
  },

  // ── slotwire.dev: feature_cards (transformer_cascade) ─────────────────────
  {
    id: 'sw_tx_cas_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-cascade-1',
    title: '1. Slot-Level',
    data: { title: '1. Slot-Level', slug: 'tx-cascade-1', pageSlug: 'home', sectionKey: 'transformer_cascade', summary: 'slot.transform(raw)', order: 10 },
  },
  {
    id: 'sw_tx_cas_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-cascade-2',
    title: '2. Slot Registry',
    data: { title: '2. Slot Registry', slug: 'tx-cascade-2', pageSlug: 'home', sectionKey: 'transformer_cascade', summary: 'transformers[slotKey]', order: 20 },
  },
  {
    id: 'sw_tx_cas_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-cascade-3',
    title: '3. Collection Registry',
    data: { title: '3. Collection Registry', slug: 'tx-cascade-3', pageSlug: 'home', sectionKey: 'transformer_cascade', summary: 'transformers[collection]', order: 30 },
  },
  {
    id: 'sw_tx_cas_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-cascade-4',
    title: '4. Provider Fallback',
    data: { title: '4. Provider Fallback', slug: 'tx-cascade-4', pageSlug: 'home', sectionKey: 'transformer_cascade', summary: 'transformers[provider]', order: 40 },
  },

  // ── slotwire.dev: feature_cards (adapters) ────────────────────────────────
  {
    id: 'sw_adp_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-slottd',
    title: 'SlottD',
    data: { title: 'SlottD', slug: 'adapter-slottd', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Native Companion', linkUrl: 'https://slottd.dev', linkText: 'slottd.dev', order: 10 },
  },
  {
    id: 'sw_adp_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-directus',
    title: 'Directus',
    data: { title: 'Directus', slug: 'adapter-directus', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Built-in Adapter', order: 20 },
  },
  {
    id: 'sw_adp_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-wordpress',
    title: 'WordPress',
    data: { title: 'WordPress', slug: 'adapter-wordpress', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Shortcodes + Gutenberg + tx', order: 30 },
  },
  {
    id: 'sw_adp_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-sonicjs',
    title: 'SonicJS',
    data: { title: 'SonicJS', slug: 'adapter-sonicjs', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Cloudflare D1 Plugin', order: 40 },
  },
  {
    id: 'sw_adp_5',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-strapi',
    title: 'Strapi',
    data: { title: 'Strapi', slug: 'adapter-strapi', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'v4/v5 Transformer Ready', order: 50 },
  },
  {
    id: 'sw_adp_6',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-payload',
    title: 'Payload CMS',
    data: { title: 'Payload CMS', slug: 'adapter-payload', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Deep-Link Adapter', order: 60 },
  },
  {
    id: 'sw_adp_7',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-keystatic',
    title: 'Keystatic',
    data: { title: 'Keystatic', slug: 'adapter-keystatic', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Git-Native Adapter', order: 70 },
  },
  {
    id: 'sw_adp_8',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'adapter-decap',
    title: 'Decap CMS',
    data: { title: 'Decap CMS', slug: 'adapter-decap', pageSlug: 'home', sectionKey: 'adapters', badgeText: 'Deep-Link Adapter', order: 80 },
  },

  // ── slotwire.dev: feature_cards (why_slotwire) ────────────────────────────
  {
    id: 'sw_pain_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'pain-modeling-fatigue',
    title: 'Content Modeling Fatigue',
    data: {
      title: 'Content Modeling Fatigue',
      slug: 'pain-modeling-fatigue',
      pageSlug: 'home',
      sectionKey: 'why_slotwire',
      badgeText: 'PROBLEM 01',
      summary:
        'Blank-canvas CMSs force developers and AI agents to invent fragmented, one-off tables per page (about_hero_v2, home_tiles) instead of reusing predictable structural archetypes.',
      order: 10,
    },
  },
  {
    id: 'sw_pain_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'pain-schema-drift',
    title: 'Silent Schema Drift',
    data: {
      title: 'Silent Schema Drift',
      slug: 'pain-schema-drift',
      pageSlug: 'home',
      sectionKey: 'why_slotwire',
      badgeText: 'PROBLEM 02',
      summary:
        'When an editor renames, deletes, or omits a CMS field, Astro builds either crash mysteriously or ship blank sections to production with no pre-publish contract check.',
      order: 20,
    },
  },
  {
    id: 'sw_pain_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'pain-visual-disconnect',
    title: 'Zero Visual In-Situ Context',
    data: {
      title: 'Zero Visual In-Situ Context',
      slug: 'pain-visual-disconnect',
      pageSlug: 'home',
      sectionKey: 'why_slotwire',
      badgeText: 'PROBLEM 03',
      summary:
        'Content creators stare at disconnected database forms with no way to see which Astro component or visual slot on the live page corresponds to which CMS record.',
      order: 30,
    },
  },

  // ── slotwire.dev: feature_cards (features) ────────────────────────────────
  {
    id: 'sw_feat_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-zod-contracts',
    title: 'Fluent Zod Schema Contracts',
    data: {
      title: 'Fluent Zod Schema Contracts',
      slug: 'feat-zod-contracts',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'CONTRACTS',
      icon: '📐',
      summary:
        'Declare typed visual slots, singletons, collections, and reverse preview routes in a single `slotwire.config.ts` backed by Zod.',
      order: 10,
    },
  },
  {
    id: 'sw_feat_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-zero-js',
    title: '0 KB Production Client JS',
    data: {
      title: '0 KB Production Client JS',
      slug: 'feat-zero-js',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'ASTRO STATIC',
      icon: '⚡',
      summary:
        'Production Astro builds compile to pure static HTML with inert `data-slotwire-*` tags. Staging SSR activates live draft previews and visual overlays.',
      order: 20,
    },
  },
  {
    id: 'sw_feat_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-assist-mode',
    title: 'Visual In-Situ Assist Mode',
    data: {
      title: 'Visual In-Situ Assist Mode',
      slug: 'feat-assist-mode',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'EXPERIENCE',
      icon: '🎯',
      summary:
        'Mount `<AssistBubble />` in your Astro layout for live draft telemetry (Published / Draft Modified / New), slot highlights, and 1-click CMS deep-links.',
      order: 30,
    },
  },
  {
    id: 'sw_feat_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-build-validation',
    title: 'Fail-Fast Build & Pre-Publish Gates',
    data: {
      title: 'Fail-Fast Build & Pre-Publish Gates',
      slug: 'feat-build-validation',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'VALIDATION',
      icon: '🛡️',
      summary:
        'Run `npx slotwire scan` in CI and expose `/api/slotwire/validate` for CMS `onBeforePublish` hooks so broken schemas never reach production.',
      order: 40,
    },
  },
  {
    id: 'sw_feat_5',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-archetypes',
    title: 'Design-First Semantic Archetypes',
    data: {
      title: 'Design-First Semantic Archetypes',
      slug: 'feat-archetypes',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'ARCHETYPES',
      icon: '🧩',
      summary:
        'Distill `bento`, `narrative`, and `standard` page layouts directly from Astro components with automatic cascade and shared reference resolution.',
      order: 50,
    },
  },
  {
    id: 'sw_feat_6',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-precreate-cloner',
    title: '1-Click Pre-Create Cloner',
    data: {
      title: '1-Click Pre-Create Cloner',
      slug: 'feat-precreate-cloner',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'SCAFFOLDING',
      icon: '🪄',
      summary:
        'Clone existing page layouts or distilled archetypes into live CMS draft records straight from the staging preview workbench.',
      order: 60,
    },
  },
  {
    id: 'sw_feat_7',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-navigation',
    title: 'Navigation Contracts (s.navigation)',
    data: {
      title: 'Navigation Contracts (s.navigation)',
      slug: 'feat-navigation',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'ROUTING',
      icon: '🧭',
      summary:
        'Formally model header, dropdown, and footer menus in CMS collections and automatically place newly created pages — no more unlinked dark pages.',
      order: 70,
    },
  },
  {
    id: 'sw_feat_8',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'feat-ai-agents',
    title: 'Built for AI Coding Agents',
    data: {
      title: 'Built for AI Coding Agents',
      slug: 'feat-ai-agents',
      pageSlug: 'home',
      sectionKey: 'features',
      badgeText: 'AI VELOCITY',
      icon: '🤖',
      summary:
        'Canonical archetypes and strict contracts eliminate schema guesswork, letting coding agents scaffold new Astro pages and CMS slots deterministically.',
      order: 80,
    },
  },

  // ── slotwire.dev: feature_cards (transformers) ────────────────────────────
  {
    id: 'sw_tx_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-slot-pipeline',
    title: 'Two-Phase Slot Pipelines (tx.createSlotPipeline)',
    data: {
      title: 'Two-Phase Slot Pipelines (tx.createSlotPipeline)',
      slug: 'tx-slot-pipeline',
      pageSlug: 'home',
      sectionKey: 'transformers',
      badgeText: 'PHASE 1 + 2',
      summary:
        'Phase 1 extracts explicit slot boundaries from WordPress `[slotwire_slot key="..."]` shortcodes or Gutenberg `<!-- wp:slotwire/slot -->` blocks (with detector fallback). Phase 2 sanitizes and shapes content into your strict Zod schema.',
      order: 10,
    },
  },
  {
    id: 'sw_tx_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-toolkit',
    title: 'Reusable Pure Functional Toolkit (tx.*)',
    data: {
      title: 'Reusable Pure Functional Toolkit (tx.*)',
      slug: 'tx-toolkit',
      pageSlug: 'home',
      sectionKey: 'transformers',
      badgeText: 'ZERO-DEPENDENCY',
      summary:
        'Import `tx` from `@slotwire/core` for `cleanShortcodes`, `stripHtml`, `extractHeading`, `extractButton`, `extractImages`, `extractParagraphs`, `decodeEntities`, and Divi builder extractors — no fragile ad-hoc regexes.',
      order: 20,
    },
  },
  {
    id: 'sw_tx_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'tx-dry-run-validation',
    title: 'Dry-Run Contract Validation Through Content Transformers',
    data: {
      title: 'Dry-Run Contract Validation Through Content Transformers',
      slug: 'tx-dry-run-validation',
      pageSlug: 'home',
      sectionKey: 'transformers',
      badgeText: 'FAIL-FAST',
      summary:
        '`validateContract` executes your live content transformers during `slotwire scan` and pre-publish checks. If a WordPress or Strapi payload fails transformation or misses a required boundary, the build fails immediately with remediation steps.',
      order: 30,
    },
  },

  // ── slotwire.dev: feature_cards (wordpress) ───────────────────────────────
  {
    id: 'sw_wp_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'wp-deep-links',
    title: '1-Click In-Situ WP Admin Deep Linking',
    data: {
      title: '1-Click In-Situ WP Admin Deep Linking',
      slug: 'wp-deep-links',
      pageSlug: 'home',
      sectionKey: 'wordpress',
      badgeText: 'WP ADAPTER',
      icon: '🔗',
      summary:
        'Every slot on your Astro staging site gets a hover badge linking directly to `wp-admin/post.php?post={id}&action=edit` — ending the 80-field ACF needle-in-a-haystack hunt.',
      order: 10,
    },
  },
  {
    id: 'sw_wp_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'wp-preview-bridge',
    title: 'Restored Native WordPress Preview Button',
    data: {
      title: 'Restored Native WordPress Preview Button',
      slug: 'wp-preview-bridge',
      pageSlug: 'home',
      sectionKey: 'wordpress',
      badgeText: 'LIVE DRAFTS',
      icon: '👁️',
      summary:
        'A lightweight `preview_post_link` hook redirects WordPress’s native Preview button straight to your Astro Edge SSR staging URL with `?slotwire_preview=true` and live draft telemetry.',
      order: 20,
    },
  },
  {
    id: 'sw_wp_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'wp-slot-boundaries',
    title: 'Explicit Slot Boundaries & Divi/HTML Migration',
    data: {
      title: 'Explicit Slot Boundaries & Divi/HTML Migration',
      slug: 'wp-slot-boundaries',
      pageSlug: 'home',
      sectionKey: 'wordpress',
      badgeText: 'CONTENT TRANSFORMERS',
      icon: '🧱',
      summary:
        'Wrap sections in `[slotwire_slot key="..."]` shortcodes or `SlotWire Slot` Gutenberg blocks. `tx.createSlotPipeline` strips Divi/Visual Composer noise into clean, Zod-validated Astro props.',
      order: 30,
    },
  },
  {
    id: 'sw_wp_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'wp-acf-guard',
    title: 'Build-Time ACF Contract Guard & Clean Off-Ramp',
    data: {
      title: 'Build-Time ACF Contract Guard & Clean Off-Ramp',
      slug: 'wp-acf-guard',
      pageSlug: 'home',
      sectionKey: 'wordpress',
      badgeText: 'FAIL-FAST CI',
      icon: '🛡️',
      summary:
        '`npx slotwire scan` audits ACF and Gutenberg fields before deploy so missing images or repeaters never break production — and `tx.generateCompositeZipFiles` exports bounded slots cleanly to SlottD if you ever migrate off WordPress.',
      order: 40,
    },
  },

  // ── slotwire.dev: code_showcases ──────────────────────────────────────────
  {
    id: 'sw_code_1',
    site_id: 'slotwire.dev',
    collection: 'code_showcases',
    slug: 'contract',
    title: 'Define Typed Slots & Navigation Contracts',
    data: {
      title: 'Define Typed Slots & Navigation Contracts',
      slug: 'contract',
      tabName: '1. slotwire.config.ts',
      badgeText: 'STEP 1 · CONTRACT DEFINITION',
      description: 'Declare your CMS target, semantic slots, and preview routes in a single Zod-backed contract file.',
      codeTitle: 'slotwire.config.ts',
      language: 'typescript',
      code: `import { defineContract, s } from '@slotwire/core';

export default defineContract({
  siteId: 'yourdomain.com',
  cms: {
    provider: 'slottd',
    apiUrl: process.env.CMS_API_URL || 'https://cms.yourdomain.com',
  },
  navigation: s.navigation({
    collection: 'site_navigation',
    menus: ['header_main', 'footer_primary'],
  }),
  slots: {
    hero: s.object({
      title: s.string().max(120),
      description: s.string().max(320),
      primaryCtaText: s.string(),
      primaryCtaUrl: s.url(),
    }).previewRoute('/'),

    feature_cards: s.collection('feature_cards', {
      title: s.string().max(100),
      summary: s.string().max(400),
      order: s.number().optional(),
    }).previewRoute('/#features'),
  },
});`,
      callouts: JSON.stringify([
        { title: 'Single Source of Truth', desc: 'Shared by Astro components, the CLI scanner, and CMS pre-publish hooks.' },
        { title: 'Reverse Route Mapping', desc: '.previewRoute() links every CMS record directly to its live Astro URL.' },
        { title: 'Strict Zod Validation', desc: 'Catches missing fields, length overflows, and invalid URLs before deploy.' },
      ]),
      order: 10,
    },
  },
  {
    id: 'sw_code_2',
    site_id: 'slotwire.dev',
    collection: 'code_showcases',
    slug: 'transformers',
    title: 'Normalize WordPress, Strapi & Legacy Payloads with tx',
    data: {
      title: 'Normalize WordPress, Strapi & Legacy Payloads with tx',
      slug: 'transformers',
      tabName: '2. Content Transformers (tx)',
      badgeText: 'STEP 2 · CONTENT TRANSFORMERS',
      description: 'Use provider-level or slot-level content transformers and two-phase `tx.createSlotPipeline` to turn legacy markup into clean Astro props.',
      codeTitle: 'slotwire.config.ts (Content Transformers)',
      language: 'typescript',
      code: `import { defineContract, s, tx } from '@slotwire/core';

// Two-phase pipeline: extracts [slotwire_slot key="hero"] or Gutenberg block,
// then sanitizes Divi/HTML markup into strict Astro props.
const heroPipeline = tx.createSlotPipeline({
  slotKey: 'hero',
  transform: (rawSlice) => ({
    title: tx.extractHeading(rawSlice, 'h1') ?? '',
    description: tx.extractParagraphs(rawSlice)[0] ?? '',
    cta: tx.extractButton(rawSlice),
  }),
});

export default defineContract({
  cms: { provider: 'wordpress', apiUrl: 'https://legacy-wp.example.com' },
  transformers: {
    // Provider-level normalizer (e.g. unwrap Strapi v4 attributes or decode WP entities)
    wordpress: (raw) => ({ ...raw, title: tx.decodeEntities(raw.title?.rendered || '') }),
  },
  slots: {
    hero: s.object({
      title: s.string().max(120),
      description: s.string(),
      cta: s.object({ text: s.string(), url: s.url() }).optional(),
    }, { transform: heroPipeline }),
  },
});`,
      callouts: JSON.stringify([
        { title: '4-Level Cascade', desc: 'Slot transform → Slot registry → Collection registry → Provider fallback.' },
        { title: 'Migrate Without Rewrites', desc: 'Decouple legacy WordPress/Divi sites onto Astro while editors stay productive.' },
        { title: 'Validated Dry-Run', desc: 'slotwire scan runs your transformers and flags broken boundaries immediately.' },
      ]),
      order: 20,
    },
  },
  {
    id: 'sw_code_3',
    site_id: 'slotwire.dev',
    collection: 'code_showcases',
    slug: 'astro-config',
    title: 'Static Production (0 KB JS) + SSR Staging Assist Mode',
    data: {
      title: 'Static Production (0 KB JS) + SSR Staging Assist Mode',
      slug: 'astro-config',
      tabName: '3. astro.config.mjs',
      badgeText: 'STEP 3 · ASTRO INTEGRATION',
      description: 'Compile production to 100% static HTML while enabling dynamic SSR draft previews on staging.',
      codeTitle: 'astro.config.mjs',
      language: 'javascript',
      code: `import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { slotwire } from '@slotwire/astro';
import slotwireConfig from './slotwire.config.ts';

const isStaging = process.env.ENVIRONMENT === 'staging';

export default defineConfig({
  site: 'https://yourdomain.com',
  output: isStaging ? 'server' : 'static',
  adapter: isStaging ? cloudflare() : undefined,
  integrations: [
    slotwire({ config: slotwireConfig }),
  ],
});`,
      callouts: JSON.stringify([
        { title: 'Zero Prod Overhead', desc: 'Production builds emit static HTML with zero SlotWire client JavaScript.' },
        { title: 'Live Preview Bypass', desc: 'Staging honors slotwire_preview=true cookies to stream live CMS drafts.' },
        { title: 'Native Astro Loaders', desc: 'Astro keeps full ownership of data fetching — SlotWire never locks you in.' },
      ]),
      order: 30,
    },
  },
  {
    id: 'sw_code_4',
    site_id: 'slotwire.dev',
    collection: 'code_showcases',
    slug: 'astro-component',
    title: 'Wrap Astro UI Regions with <SlotWire />',
    data: {
      title: 'Wrap Astro UI Regions with <SlotWire />',
      slug: 'astro-component',
      tabName: '4. <SlotWire />',
      badgeText: 'STEP 4 · IN-SITU COMPONENT',
      description: 'Bind Astro components to their CMS collection & archetype for instant visual overlays and deep-link editing.',
      codeTitle: 'src/pages/index.astro',
      language: 'astro',
      code: `---
import SlotWire from '@slotwire/astro/SlotWire.astro';
import { getFeatureCards } from '@/lib/cms';

const cards = await getFeatureCards('home', 'features');
---

<SlotWire
  slotKey="home_features"
  archetype="cards"
  collection="feature_cards"
  pageSlug="home"
  sectionKey="features"
  data={cards}
  required={true}
>
  <div class="grid gap-6 md:grid-cols-3">
    {cards.map((card) => (
      <article class="card">
        <h3>{card.title}</h3>
        <p>{card.summary}</p>
      </article>
    ))}
  </div>
</SlotWire>`,
      callouts: JSON.stringify([
        { title: 'Inert Semantic Tags', desc: 'Emits clean data-slotwire-* attributes in HTML for zero-cost telemetry.' },
        { title: '1-Click CMS Deep Link', desc: 'Editors click any highlighted slot in Assist Mode to edit the exact CMS item.' },
        { title: 'Fail-Fast Safety', desc: 'Missing required slots surface explicit diagnostics instead of silent blanks.' },
      ]),
      order: 40,
    },
  },
  {
    id: 'sw_code_5',
    site_id: 'slotwire.dev',
    collection: 'code_showcases',
    slug: 'cli-scan',
    title: 'Verify 100% Contract Coverage Before Deploy',
    data: {
      title: 'Verify 100% Contract Coverage Before Deploy',
      slug: 'cli-scan',
      tabName: '5. CLI Scan',
      badgeText: 'STEP 5 · BUILD-TIME GATE',
      description: 'Run @slotwire/cli in local dev or CI/CD to audit every page, slot, and transformer before shipping.',
      codeTitle: 'Terminal',
      language: 'bash',
      code: `# Install SlotWire from npm in your Astro project
npm install @slotwire/core @slotwire/astro
npm install -D @slotwire/cli

# Run build-time schema & transformer contract audit
npx slotwire scan ./dist --strict

# Example output:
# ✔ home_hero           (page_sections)  — valid (transformed + Zod passed)
# ✔ home_features       (feature_cards)  — valid (8 records)
# ✔ home_code_showcases (code_showcases) — valid (5 records)
# ✔ Contract Audit Passed: 100% required slots verified.`,
      callouts: JSON.stringify([
        { title: 'CI/CD Friendly', desc: 'Exits non-zero on any contract violation or missing required slot.' },
        { title: 'Gap Matrix', desc: 'Pinpoints exact collection, slug, and field causing a mismatch.' },
        { title: 'Pre-Publish Parity', desc: 'Same validation engine powers SlottD’s onBeforePublish hook.' },
      ]),
      order: 50,
    },
  },

  // ── slotwire.dev: qa_items ────────────────────────────────────────────────
  {
    id: 'sw_qa_1',
    site_id: 'slotwire.dev',
    collection: 'qa_items',
    slug: 'why-astro-first',
    title: 'Why is SlotWire coupled so closely with Astro?',
    data: {
      question: 'Why is SlotWire coupled so closely with Astro?',
      slug: 'why-astro-first',
      pageSlug: 'home',
      category: 'architecture',
      answer:
        'Astro’s zero-JS-by-default static output and clean component/islands model are the ideal match for headless websites — but traditional visual page builders destroy that performance by shipping heavy client runtimes. SlotWire preserves 100% of Astro’s static HTML speed in production (0 KB JS) while giving editors live visual in-situ editing in Astro staging mode.',
      order: 10,
    },
  },
  {
    id: 'sw_qa_2',
    site_id: 'slotwire.dev',
    collection: 'qa_items',
    slug: 'is-slotwire-an-orm',
    title: 'Is SlotWire a CMS data client or ORM?',
    data: {
      question: 'Is SlotWire a CMS data client or ORM?',
      slug: 'is-slotwire-an-orm',
      pageSlug: 'home',
      category: 'architecture',
      answer:
        'No — by design. SlotWire is strictly a Contract, Content Transformer, Telemetry, and Visual In-Situ Bridge. Data querying and caching belong natively in Astro (Content Layer Loaders or your own typed fetchers like @directus/sdk). SlotWire consumes your fetched data to validate contracts, run content transformers, and wire up visual editing.',
      order: 20,
    },
  },
  {
    id: 'sw_qa_3',
    site_id: 'slotwire.dev',
    collection: 'qa_items',
    slug: 'how-do-transformers-help',
    title: 'When should I use SlotWire Content Transformers (tx)?',
    data: {
      question: 'When should I use SlotWire Content Transformers (tx)?',
      slug: 'how-do-transformers-help',
      pageSlug: 'home',
      category: 'transformers',
      answer:
        'Use content transformers whenever your CMS returns noisy or nested payloads — such as WordPress shortcodes, Divi builder markup, Gutenberg blocks, or Strapi v4 attributes wrappers. With `tx.createSlotPipeline` and provider/collection/slot content transformers, you extract and sanitize raw content once at the contract boundary so your Astro components stay completely clean.',
      order: 30,
    },
  },
  {
    id: 'sw_qa_4',
    site_id: 'slotwire.dev',
    collection: 'qa_items',
    slug: 'do-i-need-slottd',
    title: 'Do I have to use SlottD with SlotWire?',
    data: {
      question: 'Do I have to use SlottD with SlotWire?',
      slug: 'do-i-need-slottd',
      pageSlug: 'home',
      category: 'ecosystem',
      answer:
        'Not at all. SlotWire includes pluggable adapters for Directus, WordPress, SonicJS, Strapi, Payload CMS, Keystatic, and Decap CMS. However, SlottD (slottd.dev) was engineered as SlotWire’s native edge companion — giving you out-of-the-box semantic archetype packs, live preview bypass, Git release sync, and pre-publish contract validation on Cloudflare Workers.',
      order: 40,
    },
  },
  {
    id: 'sw_qa_5',
    site_id: 'slotwire.dev',
    collection: 'qa_items',
    slug: 'why-fail-fast',
    title: 'Why does SlotWire avoid silent fallbacks and default slugs?',
    data: {
      question: 'Why does SlotWire avoid silent fallbacks and default slugs?',
      slug: 'why-fail-fast',
      pageSlug: 'home',
      category: 'philosophy',
      answer:
        'Silent heuristic fallbacks mask broken CMS integrations until a customer notices stale or missing content in production. SlotWire follows a Fail-Fast, Fail-Hard contract philosophy: if a required slot, slug, or transformer boundary is missing or invalid, you get an immediate, actionable error during build or pre-publish.',
      order: 50,
    },
  },

  // ── slotwire.dev: /docs/archetypes (SlottD-Driven Deep Dive) ──────────────
  {
    id: 'sw_page_docs_archetypes',
    site_id: 'slotwire.dev',
    collection: 'pages',
    slug: 'docs-archetypes',
    title: 'Content Archetypes & Blueprints',
    data: {
      title: 'Content Archetypes & Blueprints',
      slug: 'docs-archetypes',
      badgeText: 'CORE CONCEPTS',
      subtitle: 'Standardized structural building blocks that end ad-hoc schema sprawl and power deterministic page scaffolding.',
      description:
        'Learn how SlotWire Content Archetypes eliminate the Headless Disconnect across three layers: 8 Canonical Collections, Slot-Level Visual Archetypes, and Page-Level Blueprint Scaffolding.',
      content:
        'Content Archetypes give Astro teams, content editors, and AI coding agents a shared, predictable structural vocabulary — replacing one-off page tables with composable, reusable contracts.',
      template: 'standard',
    },
  },

  // docs-archetypes: page_sections
  {
    id: 'sw_arch_sec_why',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-why',
    title: 'Why Content Archetypes? Solving the Headless Disconnect',
    data: {
      title: 'Why Content Archetypes? Solving the Headless Disconnect',
      slug: 'docs-archetypes-why',
      pageSlug: 'docs-archetypes',
      sectionKey: 'why_archetypes',
      badgeText: '01 · INDUSTRY RATIONALE',
      description:
        'Pure headless CMSs solved API distribution by stripping away presentation, but left teams staring at a blank canvas. Without structural conventions, developers and AI agents invent bespoke tables for every page (about_hero_v2, pottery_table, home_tiles) — triggering schema sprawl, brittle routing, and form-filling fatigue for editors.',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_layers',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-layers',
    title: 'The Three Layers of Archetypes in SlotWire',
    data: {
      title: 'The Three Layers of Archetypes in SlotWire',
      slug: 'docs-archetypes-layers',
      pageSlug: 'docs-archetypes',
      sectionKey: 'three_layers',
      badgeText: '02 · ARCHITECTURE',
      description:
        'SlotWire separates content archetypes into three composable layers so your CMS storage stays normalized, your Astro components stay semantic, and new pages scaffold atomically without empty voids.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_canonical',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-canonical',
    title: 'The 8 Canonical Collection Archetypes',
    data: {
      title: 'The 8 Canonical Collection Archetypes',
      slug: 'docs-archetypes-canonical',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: '03 · CANONICAL DATA SHAPES',
      description:
        'Instead of inventing new CMS tables for every landing page, SlotWire standardizes 8 reusable collections that cover ~90% of real-world website layouts. Each collection ships out of the box in @slottd/pack-slotwire and maps cleanly to any headless CMS.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_slots',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-slots',
    title: 'Slot-Level Visual Archetypes (SLOT_ARCHETYPES)',
    data: {
      title: 'Slot-Level Visual Archetypes (SLOT_ARCHETYPES)',
      slug: 'docs-archetypes-slots',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: '04 · COMPONENT SEMANTICS',
      description:
        'When you wrap an Astro region in <SlotWire archetype="..." />, the archetype prop declares the visual role of that slot. Assist Mode, Ghost Slots, Pre-Create Cloner, and CLI audits use this metadata to render contextual badges and actionable diagnostics.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_blueprints',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-blueprints',
    title: 'Page Archetypes & Deterministic Blueprints',
    data: {
      title: 'Page Archetypes & Deterministic Blueprints',
      slug: 'docs-archetypes-blueprints',
      pageSlug: 'docs-archetypes',
      sectionKey: 'page_blueprints',
      badgeText: '05 · DESIGN-FIRST SCAFFOLDING',
      description:
        'Declare reusable page templates (bento, narrative, standard) in slotwire.config.ts using s.page(), s.section(), s.singleton(), and s.author(). When an editor creates a new page, generateBlueprint() deterministically calculates every cascaded section, starter card, shared reference, and navigation menu link.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_governance',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-governance',
    title: 'The 90/10 Rule & Governance Guardrails',
    data: {
      title: 'The 90/10 Rule & Governance Guardrails',
      slug: 'docs-archetypes-governance',
      pageSlug: 'docs-archetypes',
      sectionKey: 'governance',
      badgeText: '06 · GOVERNANCE',
      description:
        'Archetypes only stay clean when teams resist the urge to bolt one-off site fields onto shared packs. Follow these four rules to keep multi-site CMS backends pristine while still supporting bespoke domain needs.',
      order: 60,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_ai',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-ai',
    title: 'Why Archetypes Accelerate AI Coding Agents',
    data: {
      title: 'Why Archetypes Accelerate AI Coding Agents',
      slug: 'docs-archetypes-ai',
      pageSlug: 'docs-archetypes',
      sectionKey: 'ai_agents',
      badgeText: '07 · AI-ASSISTED ENGINEERING',
      description:
        'Give coding agents a blank CMS schema and they will invent inconsistent tables on every prompt. Give them canonical archetypes and they scaffold new pages deterministically on the first pass.',
      order: 70,
      enabled: true,
    },
  },
  {
    id: 'sw_arch_sec_realworld',
    site_id: 'slotwire.dev',
    collection: 'page_sections',
    slug: 'docs-archetypes-realworld',
    title: 'Dogfooding in Practice: How slotwire.dev Uses Archetypes',
    data: {
      title: 'Dogfooding in Practice: How slotwire.dev Uses Archetypes',
      slug: 'docs-archetypes-realworld',
      pageSlug: 'docs-archetypes',
      sectionKey: 'real_world',
      badgeText: '08 · REAL-WORLD EXAMPLE',
      description:
        'Even this documentation page is powered by SlottD using canonical SlotWire archetypes — proving the 90/10 rule in production without inventing bespoke documentation tables.',
      order: 80,
      enabled: true,
    },
  },

  // docs-archetypes: feature_cards (model_vs_design)
  {
    id: 'sw_arch_cmp_model_first',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-model-first',
    title: 'Model-First (Traditional Headless)',
    data: {
      title: 'Model-First (Traditional Headless)',
      slug: 'docs-archetypes-model-first',
      pageSlug: 'docs-archetypes',
      sectionKey: 'model_vs_design',
      badgeText: 'ANTI-PATTERN',
      summary: 'Starts in an abstract database schema builder and hopes the frontend stays aligned.',
      content: `- Start in a blank CMS schema builder and invent bespoke tables per page
- Create fragmented one-off models (about_hero_v2, home_tiles, tech_bullets)
- Editors fill out disconnected database forms with zero visual feedback
- New pages launch as unlinked "dark pages" or render empty voids`,
      order: 10,
    },
  },
  {
    id: 'sw_arch_cmp_design_first',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-design-first',
    title: 'Design-First Distillation (Astro + SlotWire)',
    data: {
      title: 'Design-First Distillation (Astro + SlotWire)',
      slug: 'docs-archetypes-design-first',
      pageSlug: 'docs-archetypes',
      sectionKey: 'model_vs_design',
      badgeText: 'SLOTWIRE WAY',
      summary: 'Starts from your Astro visual layout and distills slots into standardized archetypes.',
      content: `- Start in your Astro theme and identify repeating visual regions
- Map 90% of regions to the 8 canonical collections (page_sections, feature_cards, gallery, etc.)
- Wrap components in <SlotWire archetype="..." /> for instant staging Assist Mode
- Auto-cascade starter sections, cards, and site_navigation links via s.page() blueprints`,
      order: 20,
    },
  },

  // docs-archetypes: feature_cards (three_layers)
  {
    id: 'sw_arch_layer_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-layer-1',
    title: '1. Canonical Collection Archetypes',
    data: {
      title: '1. Canonical Collection Archetypes',
      slug: 'docs-archetypes-layer-1',
      pageSlug: 'docs-archetypes',
      sectionKey: 'three_layers',
      badgeText: 'CMS STORAGE LAYER',
      summary: '8 normalized CMS collections with predictable composite keys (pageSlug + sectionKey, galleryKey, authorSlug) that eliminate ad-hoc table sprawl.',
      content: 'pages · page_sections · feature_cards · gallery · endorsements · qa_items · site_navigation · authors',
      order: 10,
    },
  },
  {
    id: 'sw_arch_layer_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-layer-2',
    title: '2. Slot-Level Visual Archetypes',
    data: {
      title: '2. Slot-Level Visual Archetypes',
      slug: 'docs-archetypes-layer-2',
      pageSlug: 'docs-archetypes',
      sectionKey: 'three_layers',
      badgeText: 'ASTRO COMPONENT LAYER',
      summary: 'The SLOT_ARCHETYPES catalog passed to <SlotWire archetype="..." /> so staging overlays, Ghost Slots, and CLI audits understand each UI region’s semantic role.',
      content: 'section · cards · hero · testimonials · faq · table · gallery · timeline · stats · cta · author · custom',
      order: 20,
    },
  },
  {
    id: 'sw_arch_layer_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-layer-3',
    title: '3. Page-Level Layout Archetypes & Blueprints',
    data: {
      title: '3. Page-Level Layout Archetypes & Blueprints',
      slug: 'docs-archetypes-layer-3',
      pageSlug: 'docs-archetypes',
      sectionKey: 'three_layers',
      badgeText: 'SCAFFOLDING LAYER',
      summary: 'Design-first page templates declared with s.page() that combine cascade and reference strategies to scaffold complete pages and menu links atomically.',
      content: 's.page() · s.section() · s.singleton() · s.author() · s.navigation() · generateBlueprint()',
      order: 30,
    },
  },

  // docs-archetypes: feature_cards (canonical_collections — all 8)
  {
    id: 'sw_arch_col_pages',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-pages',
    title: 'pages',
    data: {
      title: 'pages',
      slug: 'docs-archetypes-col-pages',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'slug',
      icon: 'Master Page Container',
      summary: 'Top-level route container holding layout template selection, SEO metadata, and optional narrative body.',
      content:
        'Fields: title, slug, badgeText, subtitle, description, content, authorSlug, heroImage, template, status. Decoupling rule: link contributor profiles via authorSlug — never pollute pages with person-specific fields.',
      order: 10,
    },
  },
  {
    id: 'sw_arch_col_page_sections',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-page-sections',
    title: 'page_sections',
    data: {
      title: 'page_sections',
      slug: 'docs-archetypes-col-page-sections',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'pageSlug + sectionKey',
      icon: 'Modular Layout Slots',
      summary: 'Discrete page regions such as hero banners, section headers, feature intros, and promotional CTA blocks.',
      content:
        'Fields: title, slug, pageSlug, sectionKey, badgeText, badgeIcon, description, order, enabled, primaryCtaText, primaryCtaUrl, secondaryCtaText, secondaryCtaUrl.',
      order: 20,
    },
  },
  {
    id: 'sw_arch_col_feature_cards',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-feature-cards',
    title: 'feature_cards',
    data: {
      title: 'feature_cards',
      slug: 'docs-archetypes-col-feature-cards',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'pageSlug + sectionKey',
      icon: 'Multi-Column Grids & Bento Tiles',
      summary: 'Repeatable structured cards for 1-, 2-, 3-, or 4-column grids, bento layouts, proof strips, and comparison columns.',
      content:
        'Fields: title, slug, pageSlug, sectionKey, badgeText, icon, summary, content, colSpan (1 or 2), order, linkUrl, linkText.',
      order: 30,
    },
  },
  {
    id: 'sw_arch_col_gallery',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-gallery',
    title: 'gallery',
    data: {
      title: 'gallery',
      slug: 'docs-archetypes-col-gallery',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'galleryKey + pageSlug',
      icon: 'Universal Media Arrays',
      summary: 'Ordered image and visual showcase collections for carousels, portfolios, and product screenshots.',
      content:
        'Fields: title, slug, galleryKey, pageSlug, alt, imageUrl, caption, order. Media keys stay descriptive and human-readable in R2/CDN.',
      order: 40,
    },
  },
  {
    id: 'sw_arch_col_endorsements',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-endorsements',
    title: 'endorsements',
    data: {
      title: 'endorsements',
      slug: 'docs-archetypes-col-endorsements',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'slug',
      icon: 'Social Proof & Reviews',
      summary: 'Shared partner endorsements, client reviews, press quotes, and awards referenced across multiple pages.',
      content:
        'Fields: title, slug, kind (partner_endorsement | client_review | press_quote | award), authorName, authorRole, companyOrOrg, authorUrl, quoteText, avatarUrl, rating, featured, order.',
      order: 50,
    },
  },
  {
    id: 'sw_arch_col_qa_items',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-qa_items',
    title: 'qa_items',
    data: {
      title: 'qa_items',
      slug: 'docs-archetypes-col-qa_items',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'pageSlug + category',
      icon: 'Structured Q&A & FAQs',
      summary: 'Discrete question-and-answer pairs for accordion UIs, topic filtering, and automated Schema.org FAQPage SEO.',
      content:
        'Fields: question, slug, answer (Markdown), category, pageSlug, featured, order.',
      order: 60,
    },
  },
  {
    id: 'sw_arch_col_site_navigation',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-site-navigation',
    title: 'site_navigation',
    data: {
      title: 'site_navigation',
      slug: 'docs-archetypes-col-site-navigation',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'menuKey + parentSlug',
      icon: 'Hierarchical Menus',
      summary: 'Structured navigation links for headers, dropdowns, and footers with automatic placement when scaffolding new pages.',
      content:
        'Fields: title, slug, link, menuKey (header_main | header_dropdown | footer_primary | footer_legal), parentSlug, order, enabled.',
      order: 70,
    },
  },
  {
    id: 'sw_arch_col_authors',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-col-authors',
    title: 'authors',
    data: {
      title: 'authors',
      slug: 'docs-archetypes-col-authors',
      pageSlug: 'docs-archetypes',
      sectionKey: 'canonical_collections',
      badgeText: 'slug',
      icon: 'Profiles & Contributors',
      summary: 'Normalized author, founder, and team member profiles shared across blog posts and About pages via authorSlug.',
      content:
        'Fields: title / name, slug, role, location, handle, email, about (concise byline), bio (standard), extendedBio (long-form), avatarUrl, websiteUrl, careerHighlights.',
      order: 80,
    },
  },

  // docs-archetypes: feature_cards (slot_archetypes — all 12 from SLOT_ARCHETYPES)
  {
    id: 'sw_arch_slot_section',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-section',
    title: 'section',
    data: {
      title: 'section',
      slug: 'docs-archetypes-slot-section',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Standard Container',
      summary: 'Generic page section container (headers, intros, narrative bands).',
      order: 10,
    },
  },
  {
    id: 'sw_arch_slot_cards',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-cards',
    title: 'cards',
    data: {
      title: 'cards',
      slug: 'docs-archetypes-slot-cards',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Grid / Feature Bento',
      summary: 'Multi-item card grid, feature tiles, proof strips, or comparison columns.',
      order: 20,
    },
  },
  {
    id: 'sw_arch_slot_hero',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-hero',
    title: 'hero',
    data: {
      title: 'hero',
      slug: 'docs-archetypes-slot-hero',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Banner / Split Headline',
      summary: 'Top-of-page hero header with headline, badge, media, and primary/secondary CTAs.',
      order: 30,
    },
  },
  {
    id: 'sw_arch_slot_testimonials',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-testimonials',
    title: 'testimonials',
    data: {
      title: 'testimonials',
      slug: 'docs-archetypes-slot-testimonials',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Quotes / Endorsements',
      summary: 'Client reviews, partner endorsements, press quotes, and social proof strips.',
      order: 40,
    },
  },
  {
    id: 'sw_arch_slot_faq',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-faq',
    title: 'faq',
    data: {
      title: 'faq',
      slug: 'docs-archetypes-slot-faq',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Accordion / Q&A Items',
      summary: 'Frequently asked questions and structured Schema.org FAQPage blocks.',
      order: 50,
    },
  },
  {
    id: 'sw_arch_slot_table',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-table',
    title: 'table',
    data: {
      title: 'table',
      slug: 'docs-archetypes-slot-table',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Pricing / Comparison',
      summary: 'Structured tabular data, feature matrices, or pricing tiers.',
      order: 60,
    },
  },
  {
    id: 'sw_arch_slot_gallery',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-gallery',
    title: 'gallery',
    data: {
      title: 'gallery',
      slug: 'docs-archetypes-slot-gallery',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Media / Images',
      summary: 'Ordered image gallery, lightbox grid, or visual portfolio showcase.',
      order: 70,
    },
  },
  {
    id: 'sw_arch_slot_timeline',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-timeline',
    title: 'timeline',
    data: {
      title: 'timeline',
      slug: 'docs-archetypes-slot-timeline',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Milestones / Roadmap',
      summary: 'Chronological timeline, changelog, or multi-step onboarding sequence.',
      order: 80,
    },
  },
  {
    id: 'sw_arch_slot_stats',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-stats',
    title: 'stats',
    data: {
      title: 'stats',
      slug: 'docs-archetypes-slot-stats',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Counter / Metric Grid',
      summary: 'Key performance indicators, benchmarks, and high-signal telemetry metrics.',
      order: 90,
    },
  },
  {
    id: 'sw_arch_slot_cta',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-cta',
    title: 'cta',
    data: {
      title: 'cta',
      slug: 'docs-archetypes-slot-cta',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Call-to-Action Block',
      summary: 'Promotional call-to-action band with headline, copy, and action links.',
      order: 100,
    },
  },
  {
    id: 'sw_arch_slot_author',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-author',
    title: 'author',
    data: {
      title: 'author',
      slug: 'docs-archetypes-slot-author',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Author / Team / Profile',
      summary: 'Contributor biography, founder profile, credentials, and career highlights.',
      order: 110,
    },
  },
  {
    id: 'sw_arch_slot_custom',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-slot-custom',
    title: 'custom',
    data: {
      title: 'custom',
      slug: 'docs-archetypes-slot-custom',
      pageSlug: 'docs-archetypes',
      sectionKey: 'slot_archetypes',
      badgeText: 'Bespoke / Site-Local',
      summary: 'Explicit opt-in for the 10% of genuinely domain-specific components (e.g. code showcases, calculators).',
      order: 120,
    },
  },

  // docs-archetypes: feature_cards (blueprint_strategies)
  {
    id: 'sw_arch_strat_cascade',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-strat-cascade',
    title: "strategy: 'cascade'",
    data: {
      title: "strategy: 'cascade'",
      slug: 'docs-archetypes-strat-cascade',
      pageSlug: 'docs-archetypes',
      sectionKey: 'blueprint_strategies',
      badgeText: 'AUTO-CREATE DRAFT RECORDS',
      summary: 'Creates page-scoped child records in D1/CMS (e.g. page_sections + starter feature_cards) whenever a new page is scaffolded, preventing empty voids on first preview.',
      order: 10,
    },
  },
  {
    id: 'sw_arch_strat_reference',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-strat-reference',
    title: "strategy: 'reference' | 'reuse_shared'",
    data: {
      title: "strategy: 'reference' | 'reuse_shared'",
      slug: 'docs-archetypes-strat-reference',
      pageSlug: 'docs-archetypes',
      sectionKey: 'blueprint_strategies',
      badgeText: 'LINK SHARED COLLECTIONS',
      summary: 'Links existing shared collections (like endorsements, authors, or site_settings) without duplicating records across pages.',
      order: 20,
    },
  },
  {
    id: 'sw_arch_strat_nav',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-strat-nav',
    title: 'addToMenu: true (site_navigation)',
    data: {
      title: 'addToMenu: true (site_navigation)',
      slug: 'docs-archetypes-strat-nav',
      pageSlug: 'docs-archetypes',
      sectionKey: 'blueprint_strategies',
      badgeText: 'ZERO DARK PAGES',
      summary: 'Optionally appends a draft site_navigation link (header_main, footer_primary, etc.) inside the same atomic blueprint so new pages are immediately reachable.',
      order: 30,
    },
  },

  // docs-archetypes: feature_cards (code_examples)
  {
    id: 'sw_arch_code_blueprint',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-code-blueprint',
    title: 'slotwire.config.ts — Declaring a Page Archetype & Generating a Blueprint',
    data: {
      title: 'slotwire.config.ts — Declaring a Page Archetype & Generating a Blueprint',
      slug: 'docs-archetypes-code-blueprint',
      pageSlug: 'docs-archetypes',
      sectionKey: 'code_examples',
      badgeText: 'typescript',
      icon: 'slotwire.config.ts',
      summary: 'Define design-first page archetypes with s.page(), s.section(), s.singleton(), and s.author(), then generate deterministic scaffold bundles.',
      content: `import { defineContract, s, generateBlueprint } from '@slotwire/core';

export const contract = defineContract({
  siteId: 'example.com',
  cms: { provider: 'slottd', apiUrl: 'https://cms.example.com' },

  navigation: s.navigation({
    collection: 'site_navigation',
    menus: ['header_main', 'header_dropdown', 'footer_primary'],
  }),

  archetypes: {
    bento: s.page({
      template: 'bento',
      description: 'Hero + multi-column feature cards + shared endorsements',
      slots: {
        hero: s.section({
          key: 'hero',
          strategy: 'cascade',
          defaultTitle: 'Launch Faster with Archetypes',
        }),
        features: s.section({
          key: 'features',
          strategy: 'cascade',
          children: {
            feature_cards: {
              kind: 'collection',
              collection: 'feature_cards',
              defaultCount: 4,
            },
          },
        }),
        author: s.author({ strategy: 'reference' }),
        social_proof: s.singleton('endorsements', { strategy: 'reference' }),
      },
    }),
  },

  slots: {
    pages: s.collection('pages', {
      title: s.string().max(150),
      slug: s.slug(),
      template: s.enum(['bento', 'narrative', 'standard']).optional(),
      description: s.string().optional(),
    }).previewRoute('/{slug}'),
  },
});

// Deterministically compute all records to create & reuse for /solutions:
const blueprint = generateBlueprint(contract, 'bento', {
  targetSlug: 'solutions',
  targetTitle: 'Solutions',
  addToMenu: true,
  menuKey: 'header_main',
});
// -> 1 pages + 1 site_navigation + 2 page_sections + 4 feature_cards (create)
// -> 1 authors + 1 endorsements (reference)`,
      order: 10,
    },
  },
  {
    id: 'sw_arch_code_astro',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-code-astro',
    title: 'src/pages/[...slug].astro — Dynamic Template Switcher',
    data: {
      title: 'src/pages/[...slug].astro — Dynamic Template Switcher',
      slug: 'docs-archetypes-code-astro',
      pageSlug: 'docs-archetypes',
      sectionKey: 'code_examples',
      badgeText: 'astro',
      icon: 'src/pages/[...slug].astro',
      summary: 'Pair page archetypes with a single Astro catch-all route that dispatches each CMS page record to its canonical template.',
      content: `---
import BaseLayout from '@/layouts/BaseLayout.astro';
import BentoTemplate from '@/components/templates/BentoTemplate.astro';
import NarrativeTemplate from '@/components/templates/NarrativeTemplate.astro';
import StandardTemplate from '@/components/templates/StandardTemplate.astro';
import { getPage } from '@/lib/cms';

const pageSlug = Astro.params.slug || 'home';
const page = await getPage(pageSlug);
if (!page) return new Response(null, { status: 404 });

const templates = {
  bento: BentoTemplate,
  narrative: NarrativeTemplate,
  standard: StandardTemplate,
} as const;

const ActiveTemplate = templates[page.template as keyof typeof templates];
if (!ActiveTemplate) {
  throw new Error(\`[SlotWire] Unknown template "\${page.template}" for page "\${pageSlug}".\`);
}
---
<BaseLayout title={page.title} description={page.description}>
  <ActiveTemplate page={page} />
</BaseLayout>`,
      order: 20,
    },
  },

  // docs-archetypes: feature_cards (governance)
  {
    id: 'sw_arch_gov_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-gov-1',
    title: '1. Standard Packs Are Immutable',
    data: {
      title: '1. Standard Packs Are Immutable',
      slug: 'docs-archetypes-gov-1',
      pageSlug: 'docs-archetypes',
      sectionKey: 'governance',
      badgeText: 'ZERO POLLUTION',
      summary: 'Never add site-specific fields (founderName, bookCoverUrl, pricingTierId) into shared canonical collections like pages, page_sections, or feature_cards.',
      order: 10,
    },
  },
  {
    id: 'sw_arch_gov_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-gov-2',
    title: '2. Pages Are Just Pages',
    data: {
      title: '2. Pages Are Just Pages',
      slug: 'docs-archetypes-gov-2',
      pageSlug: 'docs-archetypes',
      sectionKey: 'governance',
      badgeText: 'CLEAN SEPARATION',
      summary: 'The pages collection owns routing, template selection, and SEO metadata only. Compose rich layouts by attaching page_sections, feature_cards, gallery, and authorSlug references.',
      order: 20,
    },
  },
  {
    id: 'sw_arch_gov_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-gov-3',
    title: '3. The 90/10 Rule',
    data: {
      title: '3. The 90/10 Rule',
      slug: 'docs-archetypes-gov-3',
      pageSlug: 'docs-archetypes',
      sectionKey: 'governance',
      badgeText: 'STANDARD FIRST',
      summary: 'Map ~90% of your UI to the 8 canonical collections. Reserve site-local custom collections strictly for the remaining ~10% of genuinely bespoke domain data (e.g. code_showcases, interactive calculators).',
      order: 30,
    },
  },
  {
    id: 'sw_arch_gov_4',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-gov-4',
    title: '4. The Upstream Promotion Gate',
    data: {
      title: '4. The Upstream Promotion Gate',
      slug: 'docs-archetypes-gov-4',
      pageSlug: 'docs-archetypes',
      sectionKey: 'governance',
      badgeText: 'SLOTWIRE -> SLOTTD',
      summary: 'Before creating a custom collection, ask: would ~80% of sites or a recognized vertical benefit from this shape? If yes, standardize it upstream in @slotwire/core and your SlottD vertical pack instead of creating a one-off.',
      order: 40,
    },
  },

  // docs-archetypes: feature_cards (ai_agents)
  {
    id: 'sw_arch_ai_1',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-ai-1',
    title: 'Zero Schema Guesswork',
    data: {
      title: 'Zero Schema Guesswork',
      slug: 'docs-archetypes-ai-1',
      pageSlug: 'docs-archetypes',
      sectionKey: 'ai_agents',
      badgeText: 'DETERMINISTIC',
      summary: 'When an agent builds a new /services or /docs/archetypes page, it immediately reaches for page_sections and feature_cards keyed by pageSlug + sectionKey instead of inventing bespoke tables.',
      order: 10,
    },
  },
  {
    id: 'sw_arch_ai_2',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-ai-2',
    title: 'Predictable Reverse Routing',
    data: {
      title: 'Predictable Reverse Routing',
      slug: 'docs-archetypes-ai-2',
      pageSlug: 'docs-archetypes',
      sectionKey: 'ai_agents',
      badgeText: '2-WAY CONTRACTS',
      summary: 'Standardized slug and pageSlug keys let .previewRoute() map every CMS document back to its exact live Astro staging URL without brittle URL parsing.',
      order: 20,
    },
  },
  {
    id: 'sw_arch_ai_3',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-ai-3',
    title: 'Fail-Fast Build Verification',
    data: {
      title: 'Fail-Fast Build Verification',
      slug: 'docs-archetypes-ai-3',
      pageSlug: 'docs-archetypes',
      sectionKey: 'ai_agents',
      badgeText: 'CI GUARDRAIL',
      summary: 'Running npx slotwire scan ./dist --strict catches any unregistered slot, broken archetype mapping, or missing CMS block before code ever ships.',
      order: 30,
    },
  },

  // docs-archetypes: feature_cards (real_world)
  {
    id: 'sw_arch_rw_canonical',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-rw-canonical',
    title: '90% Canonical Archetypes on slotwire.dev',
    data: {
      title: '90% Canonical Archetypes on slotwire.dev',
      slug: 'docs-archetypes-rw-canonical',
      pageSlug: 'docs-archetypes',
      sectionKey: 'real_world',
      badgeText: 'REUSED AS-IS',
      summary: 'Every hero, narrative header, feature grid, comparison strip, FAQ accordion, and this entire /docs/archetypes guide is stored in SlottD’s standard pages, page_sections, feature_cards, and qa_items collections.',
      content: 'Zero custom doc tables · Queryable by pageSlug + sectionKey · Editable in-situ via <SlotWire />',
      order: 10,
    },
  },
  {
    id: 'sw_arch_rw_custom',
    site_id: 'slotwire.dev',
    collection: 'feature_cards',
    slug: 'docs-archetypes-rw-custom',
    title: '10% Site-Local Bespoke Collections',
    data: {
      title: '10% Site-Local Bespoke Collections',
      slug: 'docs-archetypes-rw-custom',
      pageSlug: 'docs-archetypes',
      sectionKey: 'real_world',
      badgeText: 'ISOLATED DOMAIN',
      summary: 'Only interactive tabbed code showcases (code_showcases) and global site metadata (site_settings) live in site-local collections — leaving the shared SlotWire pack 100% untouched.',
      content: 'code_showcases (homepage interactive tabs) · site_settings (global site branding & links)',
      order: 20,
    },
  },

  // =========================================================================
  // SLOTTD.DEV
  // =========================================================================
  {
    id: 'sd_settings_main',
    site_id: 'slottd.dev',
    collection: 'site_settings',
    slug: 'default',
    title: 'SlottD Site Settings',
    data: {
      title: 'SlottD Site Settings',
      slug: 'default',
      siteTitle: 'SlottD',
      tagline: 'Edge-Native Micro-CMS for Cloudflare Workers, Astro & SlotWire',
      defaultMetaDescription:
        'A fully online, edge-native micro-CMS deployed as a Cloudflare Worker on D1 and R2 — with Directus-compatible REST, universal Git sync, zero-build Micro-Studio, and native SlotWire synergy.',
      githubUrl: 'https://github.com/bmoelk/slottD',
      copyrightText: 'MIT License © BrainEndeavor',
    },
  },
  {
    id: 'sd_page_home',
    site_id: 'slottd.dev',
    collection: 'pages',
    slug: 'home',
    title: 'SlottD — Edge-Native Micro-CMS for Astro & SlotWire',
    data: {
      title: 'SlottD — Edge-Native Micro-CMS for Astro & SlotWire',
      slug: 'home',
      badgeText: 'EDGE-NATIVE MICRO-CMS',
      subtitle: 'Cloudflare Workers + D1 + R2 + Universal Git Sync.',
      description: 'Designed to slot into Astro and SlotWire with zero Docker containers.',
      content: 'SlottD is an edge-native micro-CMS built for Cloudflare Workers, Astro, and SlotWire.',
      template: 'standard',
    },
  },

  // ── slottd.dev: page_sections ─────────────────────────────────────────────
  {
    id: 'sd_sec_hero',
    site_id: 'slottd.dev',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'The Edge-Native, Git Synchronized, Micro-CMS',
    data: {
      title: 'The Edge-Native, Git Synchronized, Micro-CMS',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'CLOUDFLARE WORKERS · D1 · R2 · DIRECTUS REST · GIT SYNC',
      description:
        'SlottD ("Slotted") is a headless micro-CMS deployed directly to Cloudflare Workers, D1, and R2 — with Directus-compatible REST APIs, Git-preserved immutable releases, a zero-build Micro-Studio, and an optional Rust Briefcase TUI.',
      primaryCtaText: 'Quick Start',
      primaryCtaUrl: '#quickstart',
      secondaryCtaText: 'Pair with SlotWire ↗',
      secondaryCtaUrl: 'https://slotwire.dev',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sd_sec_capabilities',
    site_id: 'slottd.dev',
    collection: 'page_sections',
    slug: 'home-capabilities',
    title: 'Everything You Need at the Edge — Nothing You Don’t',
    data: {
      title: 'Everything You Need at the Edge — Nothing You Don’t',
      slug: 'home-capabilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'CORE CAPABILITIES',
      description:
        'Built for developers who want the ergonomics of a modern headless CMS without maintaining multi-gigabyte Docker stacks or vendor lock-in.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sd_sec_architecture',
    site_id: 'slottd.dev',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'Operational Modes & Three-Tier Topology',
    data: {
      title: 'Operational Modes & Three-Tier Topology',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'DEPLOYMENT & SYNC MODES',
      description:
        'Run SlottD completely hosted in Cloudflare’s cloud, strictly local via the Rust Briefcase TUI, or combine both in mixed mode with Git acting as the open, immutable sync bridge across all three tiers.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sd_sec_slotwire',
    site_id: 'slottd.dev',
    collection: 'page_sections',
    slug: 'home-slotwire-bridge',
    title: 'Engineered as SlotWire’s Native Companion CMS',
    data: {
      title: 'Engineered as SlotWire’s Native Companion CMS',
      slug: 'home-slotwire-bridge',
      pageSlug: 'home',
      sectionKey: 'slotwire_bridge',
      badgeText: 'NATIVE SLOTWIRE SYNERGY',
      description:
        'SlottD runs cleanly as a standalone Directus-compatible micro-CMS, and unlocks full in-situ visual editing when paired with SlotWire in Astro: deep-linked editing, live draft preview bypass, semantic archetype packs, and automated pre-publish contract validation.',
      primaryCtaText: 'Explore slotwire.dev',
      primaryCtaUrl: 'https://slotwire.dev',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sd_sec_quickstart',
    site_id: 'slottd.dev',
    collection: 'page_sections',
    slug: 'home-quickstart',
    title: 'Deploy to Cloudflare Workers in Minutes',
    data: {
      title: 'Deploy to Cloudflare Workers in Minutes',
      slug: 'home-quickstart',
      pageSlug: 'home',
      sectionKey: 'quickstart',
      badgeText: 'QUICK START',
      description:
        'Run online on Cloudflare Workers + D1 + R2, connect from Astro with standard `@directus/sdk`, or launch the optional local Rust Briefcase TUI.',
      order: 50,
      enabled: true,
    },
  },

  // ── slottd.dev: feature_cards (hero_proof) ────────────────────────────────
  {
    id: 'sd_proof_1',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'sd-proof-cf',
    title: 'Cloudflare Workers + D1 + R2',
    data: { title: 'Cloudflare Workers + D1 + R2', slug: 'sd-proof-cf', pageSlug: 'home', sectionKey: 'hero_proof', order: 10 },
  },
  {
    id: 'sd_proof_2',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'sd-proof-directus',
    title: 'Directus REST Compatible',
    data: { title: 'Directus REST Compatible', slug: 'sd-proof-directus', pageSlug: 'home', sectionKey: 'hero_proof', order: 20 },
  },
  {
    id: 'sd_proof_3',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'sd-proof-git',
    title: 'Universal Git Sync',
    data: { title: 'Universal Git Sync', slug: 'sd-proof-git', pageSlug: 'home', sectionKey: 'hero_proof', order: 30 },
  },
  {
    id: 'sd_proof_4',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'sd-proof-briefcase',
    title: 'Optional Rust Briefcase TUI',
    data: { title: 'Optional Rust Briefcase TUI', slug: 'sd-proof-briefcase', pageSlug: 'home', sectionKey: 'hero_proof', order: 40 },
  },

  // ── slottd.dev: feature_cards (operational_modes) ─────────────────────────
  {
    id: 'sd_mode_cloud',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'mode-cloud',
    title: 'A. Hosted / Cloud Only',
    data: {
      title: 'A. Hosted / Cloud Only',
      slug: 'mode-cloud',
      pageSlug: 'home',
      sectionKey: 'operational_modes',
      badgeText: 'PRIMARY ONLINE',
      summary:
        'Run SlottD 100% online on Cloudflare Workers with zero local workstation tooling. Editors work directly in the edge Micro-Studio while Git provides immutable release tags and disaster recovery over Smart HTTP.',
      content: JSON.stringify({
        modeId: 'cloud',
        t1Status: 'Inactive (Not Required)',
        t1Detail: 'No local Rust Briefcase or terminal tools needed — everything runs in the browser.',
        t2Status: 'Optional / Recommended',
        t2Detail: 'Worker syncs flat JSON/Markdown releases over Smart HTTP (isomorphic-git) for immutable backups.',
        t3Status: 'Active (Primary)',
        t3Detail: 'Cloudflare Worker serves Directus REST, Micro-Studio UI, D1 SQLite views, and descriptive R2 media.',
      }),
      order: 10,
    },
  },
  {
    id: 'sd_mode_briefcase',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'mode-briefcase',
    title: 'B. Local / Briefcase Only',
    data: {
      title: 'B. Local / Briefcase Only',
      slug: 'mode-briefcase',
      pageSlug: 'home',
      sectionKey: 'operational_modes',
      badgeText: 'OFFLINE-FIRST',
      summary:
        'Run the entire CMS and Astro site locally on your workstation with zero cloud dependencies. The Rust Briefcase TUI supervises wrangler dev + astro dev side-by-side and pushes content releases via native Git SSH.',
      content: JSON.stringify({
        modeId: 'briefcase',
        t1Status: 'Active (Primary)',
        t1Detail: 'Rust Briefcase TUI supervises local Worker (:8787), Miniflare D1 SQLite, Astro (:4321), and live query telemetry.',
        t2Status: 'Active (Native Git SSH)',
        t2Detail: 'Exports D1 records to flat files, tags releases, and pushes/hydrates using your host Git CLI and ~/.ssh keys.',
        t3Status: 'Inactive (Not Required)',
        t3Detail: 'No remote Cloudflare Worker required — ideal for static-only CI builds or air-gapped local authoring.',
      }),
      order: 20,
    },
  },
  {
    id: 'sd_mode_mixed',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'mode-mixed',
    title: 'C. Main Cloud + Briefcase',
    data: {
      title: 'C. Main Cloud + Briefcase',
      slug: 'mode-mixed',
      pageSlug: 'home',
      sectionKey: 'operational_modes',
      badgeText: 'FULL 3-TIER SYNC',
      summary:
        'Combine both worlds: online teams edit in the live Cloudflare Worker while developers author locally in Briefcase with live telemetry. Universal Git acts as the bidirectional sync and release bridge between edge and workstation.',
      content: JSON.stringify({
        modeId: 'mixed',
        t1Status: 'Active (Dev Workstation)',
        t1Detail: 'Local Briefcase hydrates from any Git release tag, runs offline edits + Astro previews, and exports clean commits.',
        t2Status: 'Active (Sync & Release Hub)',
        t2Detail: 'Decentralized Git repository coordinates immutable release tags between local SSH workstations and edge Smart HTTP.',
        t3Status: 'Active (Production Edge)',
        t3Detail: 'Production Cloudflare Worker serves live sites and online Micro-Studio editors, hydrating or publishing directly via Git.',
      }),
      order: 30,
    },
  },

  // ── slottd.dev: feature_cards (slotwire_synergy) ──────────────────────────
  {
    id: 'sd_syn_1',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'syn-preview-bypass',
    title: 'Live slotwire_preview=true draft bypass',
    data: { title: 'Live slotwire_preview=true draft bypass', slug: 'syn-preview-bypass', pageSlug: 'home', sectionKey: 'slotwire_synergy', order: 10 },
  },
  {
    id: 'sd_syn_2',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'syn-deep-links',
    title: 'Deep-linked Micro-Studio editing',
    data: { title: 'Deep-linked Micro-Studio editing', slug: 'syn-deep-links', pageSlug: 'home', sectionKey: 'slotwire_synergy', order: 20 },
  },
  {
    id: 'sd_syn_3',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'syn-contract-check',
    title: 'Pre-publish slotwireContractCheck',
    data: { title: 'Pre-publish slotwireContractCheck', slug: 'syn-contract-check', pageSlug: 'home', sectionKey: 'slotwire_synergy', order: 30 },
  },
  {
    id: 'sd_syn_4',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'syn-archetype-pack',
    title: 'Built-in slotwirePack archetypes',
    data: { title: 'Built-in slotwirePack archetypes', slug: 'syn-archetype-pack', pageSlug: 'home', sectionKey: 'slotwire_synergy', order: 40 },
  },

  // ── slottd.dev: feature_cards (capabilities) ──────────────────────────────
  {
    id: 'sd_cap_1',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-directus-rest',
    title: 'Directus-Compatible REST Engine',
    data: {
      title: 'Directus-Compatible REST Engine',
      slug: 'cap-directus-rest',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'STANDARD API',
      icon: '🧭',
      summary:
        'Implements Directus filter, sort, pagination, and `/items`, `/files`, and `/activity` endpoints so `@directus/sdk` works out of the box with zero Docker containers.',
      order: 10,
    },
  },
  {
    id: 'sd_cap_2',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-hybrid-d1',
    title: 'Hybrid D1 + Dynamic SQLite Views',
    data: {
      title: 'Hybrid D1 + Dynamic SQLite Views',
      slug: 'cap-hybrid-d1',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'CLOUDFLARE D1',
      icon: '📦',
      summary:
        'Indexed physical routing columns (`collection`, `slug`, `status`) paired with JSON payloads, isolated `draft_data` working copies, and dynamic SQLite `VIEW`s for zero-downtime schema evolution.',
      order: 20,
    },
  },
  {
    id: 'sd_cap_3',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-git-sync',
    title: 'Universal Git Synchronization',
    data: {
      title: 'Universal Git Synchronization',
      slug: 'cap-git-sync',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ZERO LOCK-IN',
      icon: '🔄',
      summary:
        'Pure Smart HTTP via `isomorphic-git` at the edge and native Git CLI + SSH locally. Works with GitHub, GitLab, Bitbucket, or Gitea — with immutable release tags and 1-click D1 hydration.',
      order: 30,
    },
  },
  {
    id: 'sd_cap_4',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-r2-media',
    title: 'Descriptive R2 Media Storage',
    data: {
      title: 'Descriptive R2 Media Storage',
      slug: 'cap-r2-media',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'CLOUDFLARE R2',
      icon: '🖼️',
      summary:
        'Stores assets under clean, human-readable R2 keys (`hero-banner.png`) instead of opaque UUIDs, backed by bi-directional UUID ↔ key resolution in D1.',
      order: 40,
    },
  },
  {
    id: 'sd_cap_5',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-micro-studio',
    title: 'Zero-Build Micro-Studio UI',
    data: {
      title: 'Zero-Build Micro-Studio UI',
      slug: 'cap-micro-studio',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'LEAN UI',
      icon: '⚡',
      summary:
        'Server-rendered via `hono/html` inside the Worker with vendored Alpine.js, live Markdown preview, side-by-side draft diffs, and resilient `<textarea>` fallbacks.',
      order: 50,
    },
  },
  {
    id: 'sd_cap_6',
    site_id: 'slottd.dev',
    collection: 'feature_cards',
    slug: 'cap-briefcase',
    title: 'Optional Rust Briefcase TUI',
    data: {
      title: 'Optional Rust Briefcase TUI',
      slug: 'cap-briefcase',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'LOCAL COMMAND CENTER',
      icon: '🧳',
      summary:
        'Prefer offline-first local dev? The companion Rust TUI supervises `wrangler dev` + `astro dev` side-by-side with live query latency telemetry, native Git SSH bridge, and OS keyring integration.',
      order: 60,
    },
  },

  // ── slottd.dev: code_showcases ────────────────────────────────────────────
  {
    id: 'sd_code_1',
    site_id: 'slottd.dev',
    collection: 'code_showcases',
    slug: 'edge-deploy',
    title: 'Deploy SlottD on Cloudflare Workers',
    data: {
      title: 'Deploy SlottD on Cloudflare Workers',
      slug: 'edge-deploy',
      tabName: '1. Edge Deploy',
      badgeText: 'PRIMARY ONLINE WORKFLOW',
      description: 'Scaffold a zero-Docker micro-CMS from npm, apply bundled D1 migrations, and deploy to Cloudflare’s global edge.',
      codeTitle: 'Terminal',
      language: 'bash',
      code: `# Scaffold a new SlottD CMS instance via npm
npx @brainendeavor/slottd init my-cms
cd my-cms && npm install

# Apply bundled D1 SQLite migrations & start local dev + Git Bridge
npx slottd migrate --local
npx slottd dev

# Deploy to Cloudflare Workers with your private bindings
npx slottd migrate --remote
npm run deploy:prod`,
      order: 10,
    },
  },
  {
    id: 'sd_code_2',
    site_id: 'slottd.dev',
    collection: 'code_showcases',
    slug: 'astro-directus',
    title: 'Query SlottD from Astro with @directus/sdk',
    data: {
      title: 'Query SlottD from Astro with @directus/sdk',
      slug: 'astro-directus',
      tabName: '2. Astro + Directus SDK',
      badgeText: 'STANDARD CLIENT',
      description: 'Use standard Directus REST queries in Astro Content Layer loaders with live preview support.',
      codeTitle: 'src/lib/cms.ts',
      language: 'typescript',
      code: `import { createDirectus, rest, readItems } from '@directus/sdk';

export const cms = createDirectus(import.meta.env.SLOTTD_API_URL).with(rest());

export async function getSections(siteId: string, preview = false) {
  return cms.request(
    readItems('page_sections', {
      filter: {
        site_id: { _eq: siteId },
        status: { _eq: preview ? 'draft' : 'published' },
      },
      sort: ['order'],
    })
  );
}`,
      order: 20,
    },
  },
  {
    id: 'sd_code_3',
    site_id: 'slottd.dev',
    collection: 'code_showcases',
    slug: 'pre-publish',
    title: 'Enforce SlotWire Contracts Before Publishing',
    data: {
      title: 'Enforce SlotWire Contracts Before Publishing',
      slug: 'pre-publish',
      tabName: '3. Pre-Publish Checks',
      badgeText: 'LIFECYCLE HOOKS',
      description: 'Plug SlotWire schema validation and media integrity checks directly into SlottD’s publish pipeline.',
      codeTitle: 'slottd.config.ts',
      language: 'typescript',
      code: `import {
  slotwirePack,
  runCheckPipeline,
  slotwireContractCheck,
  mediaIntegrityCheck,
  type SlottdConfig,
} from '@brainendeavor/slottd';

export const config: SlottdConfig = {
  packs: [slotwirePack],
  hooks: {
    onBeforePublish: (ctx) =>
      runCheckPipeline([
        slotwireContractCheck({
          endpoint: 'https://edit.yourdomain.com/api/slotwire/validate',
        }),
        mediaIntegrityCheck({ severity: 'warning', checkR2: true }),
      ], ctx),
  },
};`,
      order: 30,
    },
  },
  {
    id: 'sd_code_4',
    site_id: 'slottd.dev',
    collection: 'code_showcases',
    slug: 'briefcase-tui',
    title: 'Optional Local Workstation Mode (Rust Briefcase)',
    data: {
      title: 'Optional Local Workstation Mode (Rust Briefcase)',
      slug: 'briefcase-tui',
      tabName: '4. Briefcase TUI',
      badgeText: 'OPTIONAL LOCAL MODE',
      description: 'Supervise both SlottD (:8787) and Astro (:4321) offline with live query telemetry and Git release commands.',
      codeTitle: 'Terminal',
      language: 'bash',
      code: `# Launch the interactive Rust Briefcase TUI
npm run briefcase

# Or run headless Git export / release / restore subcommands in CI:
cargo run --manifest-path briefcase/Cargo.toml -- export
cargo run --manifest-path briefcase/Cargo.toml -- release --tag release-v1.0.0`,
      order: 40,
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

  let swCount = 0;
  let sdCount = 0;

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
    if (rec.site_id === 'slotwire.dev') swCount++;
    else sdCount++;
  }

  console.log(`✅ Seeded ${swCount} records for slotwire.dev and ${sdCount} records for slottd.dev!`);
}

runSeed();
