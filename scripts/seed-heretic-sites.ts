import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Idempotent seed script for hereticphone.com and heretic.is (beheretic.com)
 * in local Miniflare D1 SQLite.
 *
 * Run from /Users/bmo/code/websites-cms:
 *   node --experimental-strip-types scripts/seed-heretic-sites.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'hereticphone.com' | 'heretic.is';
  collection: string;
  slug: string;
  title: string;
  data: Record<string, any>;
}

const records: SeedRecord[] = [
  // =========================================================================
  // SITE 1: hereticphone.com — SETTINGS, PAGE & NAVIGATION
  // =========================================================================
  {
    id: 'hp_settings_main',
    site_id: 'hereticphone.com',
    collection: 'site_settings',
    slug: 'default',
    title: 'Heretic Phone Site Settings',
    data: {
      title: 'Heretic Phone Site Settings',
      slug: 'default',
      siteTitle: 'Heretic Phone',
      tagline: 'Rooted in self-determination, grounded in sovereignty.',
      defaultMetaDescription:
        'A de-Googled LineageOS audio focused phone with zero feeds and zero surveillance. Connect any AI agent to Heretic’s MCP server and build whatever app you want.',
      githubUrl: 'https://github.com/bmoelk/heretic',
      releasesUrl: 'https://github.com/bmoelk/heretic/releases',
      docsUrl: 'https://github.com/bmoelk/heretic/tree/main/docs',
      copyrightText: 'Heretic Phone OS · Built on LineageOS, Rust & Open Standards',
    },
  },
  {
    id: 'hp_page_home',
    site_id: 'hereticphone.com',
    collection: 'pages',
    slug: 'home',
    title: 'Heretic Phone — Minimal Phone. Amazing Audio. Limitless Apps.',
    data: {
      title: 'Heretic Phone — Minimal Phone. Amazing Audio. Limitless Apps.',
      slug: 'home',
      badgeText: 'MINIMALIST AUDIO PHONE · AI-EXTENSIBLE VIA MCP',
      subtitle:
        'A de-Googled LineageOS audio focused phone with zero feeds, and zero surveillance.',
      description:
        'Your phone, your apps: connect any AI agent to Heretic’s MCP server and build whatever you need. No gatekeepers. No developer accounts. Build it, load it, use it.',
      content:
        'Heretic is a minimalist, distraction-free, privacy-first Android operating environment focused on high-quality local audio, device lockdown, and personal AI-enabled app creation via MCP.',
      template: 'standard',
    },
  },
  {
    id: 'hp_nav_preview',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-preview',
    title: 'Why Heretic',
    data: { title: 'Why Heretic', slug: 'nav-preview', link: '#why-heretic', menuKey: 'header_main', order: 10, enabled: true },
  },
  {
    id: 'hp_nav_build_apps',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-build-apps',
    title: 'Build Apps',
    data: { title: 'Build Apps', slug: 'nav-build-apps', link: '#build-apps', menuKey: 'header_main', order: 15, enabled: true },
  },
  {
    id: 'hp_nav_features',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-features',
    title: 'Features',
    data: { title: 'Features', slug: 'nav-features', link: '#features', menuKey: 'header_main', order: 20, enabled: true },
  },
  {
    id: 'hp_nav_architecture',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-architecture',
    title: 'Architecture',
    data: { title: 'Architecture', slug: 'nav-architecture', link: '#architecture', menuKey: 'header_main', order: 30, enabled: true },
  },
  {
    id: 'hp_nav_devices',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-devices',
    title: 'Devices & Carriers',
    data: { title: 'Devices & Carriers', slug: 'nav-devices', link: '#devices', menuKey: 'header_main', order: 40, enabled: true },
  },
  {
    id: 'hp_nav_install',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'nav-install',
    title: 'Install',
    data: { title: 'Install', slug: 'nav-install', link: '#install', menuKey: 'header_main', order: 50, enabled: true },
  },
  {
    id: 'hp_nav_philosophy',
    site_id: 'hereticphone.com',
    collection: 'site_navigation',
    slug: 'footer-philosophy',
    title: 'heretic.is Manifesto',
    data: { title: 'heretic.is Manifesto', slug: 'footer-philosophy', link: 'https://heretic.is', menuKey: 'footer_primary', order: 10, enabled: true },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — PAGE SECTIONS
  // =========================================================================
  {
    id: 'hp_sec_hero',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Minimal phone. Amazing audio. Limitless apps.',
    data: {
      title: 'Minimal phone. Amazing audio. Limitless apps.',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'MINIMALIST AUDIO PHONE · AI-EXTENSIBLE VIA MCP',
      description:
        'A de-Googled LineageOS audio focused phone with zero feeds, and zero surveillance. Your phone, your apps: connect any AI agent to Heretic’s MCP server and build whatever you need. No gatekeepers. No developer accounts. Build it, load it, use it.',
      order: 10,
      enabled: true,
      primaryCtaText: 'Get Heretic',
      primaryCtaUrl: '#install',
      secondaryCtaText: 'Build Your Own Apps',
      secondaryCtaUrl: '#build-apps',
    },
  },
  {
    id: 'hp_sec_why',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-why-heretic',
    title: 'Why a dedicated phone on proven hardware works better.',
    data: {
      title: 'Why a dedicated phone on proven hardware works better.',
      slug: 'home-why-heretic',
      pageSlug: 'home',
      sectionKey: 'why_heretic',
      badgeText: 'WHY HERETIC',
      description:
        'You do not need an expensive niche startup phone—and willpower alone rarely survives a pocket supercomputer designed to pull you back in.',
      order: 15,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_ai_apps',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-ai-apps',
    title: 'Your phone, your apps.',
    data: {
      title: 'Your phone, your apps.',
      slug: 'home-ai-apps',
      pageSlug: 'home',
      sectionKey: 'ai_apps',
      badgeText: 'MAXIMALIST EMPOWERMENT · HERETIC MCP',
      description:
        'Hook up your favorite AI agent to the MCP server embedded in heretic-desktop and create custom, distraction-free apps tailored to your life. No App Store approval, no developer accounts, no gatekeepers—just build it, load it, use it.',
      order: 18,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_capabilities',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-capabilities',
    title: 'Built for music, essentials, and stillness—extensible on your terms.',
    data: {
      title: 'Built for music, essentials, and stillness—extensible on your terms.',
      slug: 'home-capabilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'CORE CAPABILITIES',
      description:
        'Every component is deliberately scoped: high-quality local audio, direct artist patronage, encrypted PARA notes, personal MCP apps, and essential daily utilities inside a reversible kiosk lockdown.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_architecture',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-architecture',
    title: 'Four focused layers on proven hardware.',
    data: {
      title: 'Four focused layers on proven hardware.',
      slug: 'home-architecture',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'HYBRID ARCHITECTURE',
      description:
        'Why Heretic works on real phones without broken cellular, GPS, or audio drivers: a lean Rust daemon and zero-bloat Web UI layered cleanly atop de-Googled LineageOS.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_devices',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-devices',
    title: 'Three supported phones. Honest carrier guidance.',
    data: {
      title: 'Three supported phones. Honest carrier guidance.',
      slug: 'home-devices',
      pageSlug: 'home',
      sectionKey: 'devices',
      badgeText: 'SUPPORTED HARDWARE & CARRIERS',
      description:
        'Heretic officially supports exactly three tested handsets with unlockable bootloaders and physical 3.5mm headphone jacks. Because Heretic is based on LineageOS, hardware support is constrained by LineageOS—and carrier provisioning matters just as much as the phone.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_install',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-install',
    title: 'Install Heretic in three steps.',
    data: {
      title: 'Install Heretic in three steps.',
      slug: 'home-install',
      pageSlug: 'home',
      sectionKey: 'install',
      badgeText: 'SOFTWARE DISTRIBUTION & QUICKSTART',
      description:
        'Use heretic-desktop—our guided native desktop app—for the easiest setup, or run the Rust CLI directly. Flash LineageOS, provision Heretic, and sync your local music library. Reversible anytime via heretic kiosk off.',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'hp_sec_footer_bridge',
    site_id: 'hereticphone.com',
    collection: 'page_sections',
    slug: 'home-footer-bridge',
    title: 'Want to know why we built this?',
    data: {
      title: 'Want to know why we built this?',
      slug: 'home-footer-bridge',
      pageSlug: 'home',
      sectionKey: 'footer_bridge',
      badgeText: 'THE MANIFESTO',
      description:
        'Heretic is more than a minimalist launcher. Read the philosophy behind reclaiming your attention, paying musicians fairly, and owning your data at heretic.is.',
      order: 60,
      enabled: true,
      primaryCtaText: 'Read the manifesto at heretic.is →',
      primaryCtaUrl: 'https://heretic.is',
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — HERO HIGHLIGHTS (4 COMPACT STRIP CARDS)
  // =========================================================================
  {
    id: 'hp_hero_hl_01',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'hero-essentials',
    title: 'ESSENTIALS',
    data: {
      title: 'ESSENTIALS',
      slug: 'hero-essentials',
      pageSlug: 'home',
      sectionKey: 'hero_highlights',
      summary: 'Calls, texts, maps & rideshare',
      order: 10,
    },
  },
  {
    id: 'hp_hero_hl_02',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'hero-mcp-server',
    title: 'MCP SERVER',
    data: {
      title: 'MCP SERVER',
      slug: 'hero-mcp-server',
      pageSlug: 'home',
      sectionKey: 'hero_highlights',
      summary: 'Build any app with your AI agent',
      order: 20,
    },
  },
  {
    id: 'hp_hero_hl_03',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'hero-flac-wav',
    title: 'FLAC / WAV',
    data: {
      title: 'FLAC / WAV',
      slug: 'hero-flac-wav',
      pageSlug: 'home',
      sectionKey: 'hero_highlights',
      summary: 'Lossless local audio & USB-C DAC',
      order: 30,
    },
  },
  {
    id: 'hp_hero_hl_04',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'hero-3-models',
    title: '3 MODELS',
    data: {
      title: '3 MODELS',
      slug: 'hero-3-models',
      pageSlug: 'home',
      sectionKey: 'hero_highlights',
      summary: 'Tested LineageOS handsets',
      order: 40,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — WHY HERETIC (3 COMPELLING PILLARS)
  // =========================================================================
  {
    id: 'hp_why_01',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'why-older-hardware',
    title: 'Older hardware is more than capable',
    data: {
      title: 'Older hardware is more than capable',
      slug: 'why-older-hardware',
      pageSlug: 'home',
      sectionKey: 'why_heretic',
      badgeText: '01 · STREAMLINED SOFTWARE',
      summary:
        'A minimalist phone running lean Rust and WebView software does not need a flagship processor or annual hardware churn.',
      content:
        'Proven older handsets feel snappy, last all day, and still include physical 3.5mm headphone jacks and MicroSD slots.',
      order: 10,
    },
  },
  {
    id: 'hp_why_02',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'why-cheaper-no-startup-risk',
    title: 'Cheaper—and free of startup longevity risk',
    data: {
      title: 'Cheaper—and free of startup longevity risk',
      slug: 'why-cheaper-no-startup-risk',
      pageSlug: 'home',
      sectionKey: 'why_heretic',
      badgeText: '02 · OWN THE STACK',
      summary:
        'Buying a $100–$175 used phone and installing open-source software beats paying $400+ for a purpose-built minimalist phone tied to a single startup.',
      content:
        'If a niche hardware startup pivots, shuts down, or drops updates, your device becomes e-waste. With LineageOS and open software, you stay in control.',
      order: 20,
    },
  },
  {
    id: 'hp_why_03',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'why-separate-device',
    title: 'A physically separate device brings real peace',
    data: {
      title: 'A physically separate device brings real peace',
      slug: 'why-separate-device',
      pageSlug: 'home',
      sectionKey: 'why_heretic',
      badgeText: '03 · ZERO WORKAROUND TEMPTATION',
      summary:
        'Restricting your current smartphone with screen-time locks always leaves temptation—and a workaround—a few taps away.',
      content:
        'Carrying a physically separate, single-purpose phone removes the friction and mental negotiation altogether. Stillness becomes the default.',
      order: 30,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — AI-ENABLED APP CREATION (MCP WORKFLOW PILLARS)
  // =========================================================================
  {
    id: 'hp_ai_01',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'ai-zero-gatekeepers',
    title: 'No App Store. No Developer Account.',
    data: {
      title: 'No App Store. No Developer Account.',
      slug: 'ai-zero-gatekeepers',
      pageSlug: 'home',
      sectionKey: 'ai_apps',
      badgeText: '01 · ZERO GATEKEEPERS',
      summary:
        'Skip $99/year developer fees, signing certificates, SDK bloat, and App Store review rejections.',
      content:
        'It is your hardware. If you want a custom utility on your phone, you do not ask a platform gatekeeper for permission—you just make it.',
      order: 10,
    },
  },
  {
    id: 'hp_ai_02',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'ai-connect-any-agent',
    title: 'Hook Up Your Favorite AI via MCP',
    data: {
      title: 'Hook Up Your Favorite AI via MCP',
      slug: 'ai-connect-any-agent',
      pageSlug: 'home',
      sectionKey: 'ai_apps',
      badgeText: '02 · EMBEDDED IN HERETIC-DESKTOP',
      summary:
        'Point Claude, Cursor, Antigravity, Codex, or any MCP-compatible agent at the local MCP server built right into heretic-desktop.',
      content:
        'Describe what you want in plain English, iterate with your agent, and push the finished app directly to your handset over USB.',
      order: 20,
    },
  },
  {
    id: 'hp_ai_03',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'ai-built-for-stack',
    title: 'Build It, Load It, Use It',
    data: {
      title: 'Build It, Load It, Use It',
      slug: 'ai-built-for-stack',
      pageSlug: 'home',
      sectionKey: 'ai_apps',
      badgeText: '03 · ZERO-BUILD WEB UI + RUST DAEMON',
      summary:
        'Heretic apps are pure HTML5, CSS, and vanilla ES modules backed by a local Rust daemon—the exact stack AI agents write fluently.',
      content:
        'Zero transpilation, zero framework churn, and instant offline execution inside the same calm obsidian interface as your core apps.',
      order: 30,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — CORE CAPABILITIES (BENTO GRID)
  // =========================================================================
  {
    id: 'hp_cap_herefi',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-herefi',
    title: 'HEREFI Audio Engine',
    data: {
      title: 'HEREFI Audio Engine',
      slug: 'cap-herefi',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'LOSSLESS AUDIO & UX',
      icon: 'waveform',
      summary:
        'Local lossless playback (FLAC, WAV, ALAC, MP3) via patched OpenSL ES backend, native USB-C DAC hotplugging, and LDAC Bluetooth.',
      content:
        'Hierarchical SD card library (`Artist/Album/Song`), human-readable TOML playlists, and SQLite-persisted playback queues with zero cloud streaming dependencies.',
      colSpan: 2,
      order: 10,
    },
  },
  {
    id: 'hp_cap_paid_fairly',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-paid-fairly',
    title: 'Paid Fairly',
    data: {
      title: 'Paid Fairly',
      slug: 'cap-paid-fairly',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'ARTIST PATRONAGE',
      icon: 'heart',
      summary:
        'Built-in local play tracker that calculates fair artist compensation for your offline library and tracks direct album purchases and donations.',
      content:
        'Turn local playback into transparent monthly patronage balances—supporting musicians directly instead of routing pennies through streaming intermediaries.',
      colSpan: 1,
      order: 20,
    },
  },
  {
    id: 'hp_cap_paper',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-paper',
    title: 'Paper',
    data: {
      title: 'Paper',
      slug: 'cap-paper',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'PARA NOTES',
      icon: 'note',
      summary:
        'Distraction-free notes organized by PARA (Projects, Areas, Resources, Archives) with optional local encryption lock and sync.',
      content:
        'Fast, local-first plain text and markdown capture that stays on your device—no cloud lock-in, no AI popups, no subscriptions.',
      colSpan: 1,
      order: 30,
    },
  },
  {
    id: 'hp_cap_utilities',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-utilities',
    title: 'Essential Utilities Only',
    data: {
      title: 'Essential Utilities Only',
      slug: 'cap-utilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'DAILY ESSENTIALS',
      icon: 'grid',
      summary:
        'Dialer, Contacts, SMS/Messages, Maps, Lyft, Camera, Timer, Weather, Cards (offline barcode/QR wallet), and TinyWeb (minimal DuckDuckGo/Ecosia browser).',
      content:
        'Modern life still requires reliable calls, transit, maps, and return barcodes. Heretic keeps the essentials fast and clean while stripping away social media and algorithmic noise.',
      colSpan: 2,
      order: 40,
    },
  },
  {
    id: 'hp_cap_mcp_apps',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-mcp-apps',
    title: 'Personal Apps via MCP',
    data: {
      title: 'Personal Apps via MCP',
      slug: 'cap-mcp-apps',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'AI-ENABLED EXTENSIBILITY',
      icon: 'sparkles',
      summary:
        'Connect any MCP-compatible AI agent to heretic-desktop to build, load, and run bespoke personal apps directly inside Heretic.',
      content:
        'No App Store approval, no developer accounts, and no subscriptions—just fast, offline-capable tools built for an audience of one.',
      colSpan: 2,
      order: 45,
    },
  },
  {
    id: 'hp_cap_kiosk',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'cap-kiosk',
    title: 'Kiosk Lockdown',
    data: {
      title: 'Kiosk Lockdown',
      slug: 'cap-kiosk',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'DEVICE OWNER',
      icon: 'lock',
      summary:
        'Operates as Android Device Owner in LockTaskMode with Play Store disabled—keeping the phone intentional, while reversible anytime via heretic kiosk off.',
      content:
        'You own the root of trust. Lock down distractions for calm daily use, and unlock or reprovision from your workstation whenever you choose.',
      colSpan: 1,
      order: 50,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — HYBRID ARCHITECTURE (4 LAYERS)
  // =========================================================================
  {
    id: 'hp_arch_01',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'arch-web-ui',
    title: 'Minimalist Web UI',
    data: {
      title: 'Minimalist Web UI',
      slug: 'arch-web-ui',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'LAYER 01 · HTML5 / CSS / ES MODULES',
      summary:
        'Pure HTML5, CSS, and vanilla ES modules with zero build tools or framework bloat—making 60fps UIs and AI-generated personal apps effortless to author.',
      order: 10,
    },
  },
  {
    id: 'hp_arch_02',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'arch-kiosk-launcher',
    title: 'Kotlin Kiosk Launcher',
    data: {
      title: 'Kotlin Kiosk Launcher',
      slug: 'arch-kiosk-launcher',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'LAYER 02 · ANDROID DEVICE OWNER',
      summary:
        'Default Android home app hosting the full-screen WebView alongside native system intents for Wi-Fi, Bluetooth, telephony, and LockTaskMode.',
      order: 20,
    },
  },
  {
    id: 'hp_arch_03',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'arch-daemon',
    title: 'Rust heretic-daemon',
    data: {
      title: 'Rust heretic-daemon',
      slug: 'arch-daemon',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'LAYER 03 · TOKIO / AXUM / RODIO / RUSB',
      summary:
        'Local HTTP/WebSocket daemon managing SQLite queue & Paid Fairly state, lossless audio (rodio/symphonia/cpal), USB-C DAC access (rusb), and local APIs for custom MCP-deployed apps.',
      order: 30,
    },
  },
  {
    id: 'hp_arch_04',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'arch-lineageos',
    title: 'LineageOS Base ROM (AOSP)',
    data: {
      title: 'LineageOS Base ROM (AOSP)',
      slug: 'arch-lineageos',
      pageSlug: 'home',
      sectionKey: 'architecture',
      badgeText: 'LAYER 04 · DE-GOOGLED AOSP',
      summary:
        'De-Googled Android base providing proven Linux kernel support, cellular/VoLTE modems, GPS, camera HALs, and rock-solid hardware drivers.',
      order: 40,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — SUPPORTED DEVICES (EXACTLY 3 MODELS)
  // =========================================================================
  {
    id: 'hp_dev_xz1c',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'device-sony-xperia-xz1-compact',
    title: 'Sony Xperia XZ1 Compact',
    data: {
      title: 'Sony Xperia XZ1 Compact',
      slug: 'device-sony-xperia-xz1-compact',
      pageSlug: 'home',
      sectionKey: 'supported_devices',
      badgeText: 'LILAC · 4.6" ULTRA-COMPACT',
      icon: '4.6"',
      summary: 'Built-in 3.5mm headphone jack, MicroSD slot, and USB-C OTG DAC support in a genuinely pocketable 4.6-inch chassis.',
      content:
        'Primary Heretic reference and test handset. Clean AOSP/LineageOS support, physical MicroSD expansion for large FLAC libraries, and typically around $100–$175 used.',
      order: 10,
    },
  },
  {
    id: 'hp_dev_pixel4a',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'device-google-pixel-4a',
    title: 'Google Pixel 4a',
    data: {
      title: 'Google Pixel 4a',
      slug: 'device-google-pixel-4a',
      pageSlug: 'home',
      sectionKey: 'supported_devices',
      badgeText: 'SUNFISH · 5.8" OLED',
      icon: '5.8"',
      summary: 'Built-in 3.5mm headphone jack + USB-C OTG DAC support with flawless official LineageOS and microG stability.',
      content:
        'Simple AOSP drivers, straightforward bootloader unlock, crisp 5.8-inch OLED display, and strong everyday reliability (~$120–$175 used). Use unlocked non-Verizon variants.',
      order: 20,
    },
  },
  {
    id: 'hp_dev_motogpower',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'device-moto-g-power',
    title: 'Motorola Moto G Power',
    data: {
      title: 'Motorola Moto G Power',
      slug: 'device-moto-g-power',
      pageSlug: 'home',
      sectionKey: 'supported_devices',
      badgeText: 'SOFIA / BORNEO · 5000mAh',
      icon: '3-DAY',
      summary: 'Built-in 3.5mm headphone jack, MicroSD slot, and 5000mAh battery delivering multi-day playback endurance.',
      content:
        'Supported on Retail Unlocked Qualcomm 2020 (`sofia`) and 2021 (`borneo`) models with stable LineageOS builds. Carrier-locked and later MediaTek Moto G models are not supported.',
      order: 30,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — DISTRIBUTION LINKS
  // =========================================================================
  {
    id: 'hp_dist_desktop',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'dist-desktop',
    title: 'Heretic Desktop App',
    data: {
      title: 'Heretic Desktop App',
      slug: 'dist-desktop',
      pageSlug: 'home',
      sectionKey: 'distribution',
      badgeText: 'RECOMMENDED · MACOS / LINUX / WINDOWS',
      summary: 'Guided native Tauri desktop app with an embedded MCP server (127.0.0.1:4373/mcp) for provisioning Heretic, managing kiosk lock, loading music, and deploying AI-built personal apps.',
      linkUrl: 'https://github.com/bmoelk/heretic/releases',
      linkText: 'Download heretic-desktop ↗',
      order: 10,
    },
  },
  {
    id: 'hp_dist_github',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'dist-github',
    title: 'Source Repository',
    data: {
      title: 'Source Repository',
      slug: 'dist-github',
      pageSlug: 'home',
      sectionKey: 'distribution',
      badgeText: 'OPEN SOURCE',
      summary: 'Inspect the Rust daemon, Kotlin kiosk launcher, minimalist Web UI, heretic-desktop, and CLI provisioning scripts.',
      linkUrl: 'https://github.com/bmoelk/heretic',
      linkText: 'Browse on GitHub ↗',
      order: 20,
    },
  },
  {
    id: 'hp_dist_docs',
    site_id: 'hereticphone.com',
    collection: 'feature_cards',
    slug: 'dist-docs',
    title: 'Setup Documentation',
    data: {
      title: 'Setup Documentation',
      slug: 'dist-docs',
      pageSlug: 'home',
      sectionKey: 'distribution',
      badgeText: 'FLASH & PROVISION',
      summary: 'Step-by-step LineageOS flashing instructions, US Mobile (T-Mobile) APN setup, and USB DAC notes.',
      linkUrl: 'https://github.com/bmoelk/heretic/tree/main/docs',
      linkText: 'Read Setup Docs ↗',
      order: 30,
    },
  },

  // =========================================================================
  // SITE 1: hereticphone.com — INSTALL STEPS (CODE SHOWCASES)
  // =========================================================================
  {
    id: 'hp_install_step1',
    site_id: 'hereticphone.com',
    collection: 'code_showcases',
    slug: 'install-step-1-flash-rom',
    title: 'Check & Flash Base ROM',
    data: {
      title: 'Check & Flash Base ROM',
      slug: 'install-step-1-flash-rom',
      tabName: 'Step 1',
      badgeText: 'STEP 01 · LINEAGEOS BASE',
      description:
        'Verify your device has an unlockable bootloader and matches one of the three supported codenames (lilac, sunfish, or sofia/borneo), then flash de-Googled LineageOS.',
      codeTitle: 'Verify Device Codename via ADB',
      language: 'bash',
      code: '# Confirm connected handset codename (lilac | sunfish | sofia | borneo)\nadb shell getprop ro.product.device\n\n# Reboot into bootloader to unlock & flash LineageOS recovery\nadb reboot bootloader',
      order: 10,
    },
  },
  {
    id: 'hp_install_step2',
    site_id: 'hereticphone.com',
    collection: 'code_showcases',
    slug: 'install-step-2-heretic-cli',
    title: 'Provision with heretic-desktop (or CLI)',
    data: {
      title: 'Provision with heretic-desktop (or CLI)',
      slug: 'install-step-2-heretic-cli',
      tabName: 'Step 2',
      badgeText: 'STEP 02 · HERETIC-DESKTOP APP OR CLI',
      description:
        'Plug in your phone over USB and open heretic-desktop for guided one-click app provisioning, modem setup, and Kiosk lockdown—or run the Rust CLI if you prefer the terminal.',
      codeTitle: 'Desktop App (Recommended) or Rust CLI',
      language: 'bash',
      code: '# Option A (Recommended): Launch the native heretic-desktop GUI app\n# -> Detects device, installs heretic-daemon, configures APN & Kiosk lock\n\n# Option B (Terminal): Run the interactive Rust CLI\ncargo run --bin heretic\n\n# Reversible anytime:\nheretic kiosk off',
      order: 20,
    },
  },
  {
    id: 'hp_install_step3',
    site_id: 'hereticphone.com',
    collection: 'code_showcases',
    slug: 'install-step-3-heretic-loader',
    title: 'Load Lossless Music',
    data: {
      title: 'Load Lossless Music',
      slug: 'install-step-3-heretic-loader',
      tabName: 'Step 3',
      badgeText: 'STEP 03 · LOCAL LIBRARY SYNC',
      description:
        'Sync your local FLAC, WAV, ALAC, or MP3 library through heretic-desktop or heretic-loader into the clean Artist/Album/Song hierarchy expected by HEREFI and Paid Fairly.',
      codeTitle: 'Sync via heretic-desktop or heretic-loader',
      language: 'bash',
      code: '# Sync directly from heretic-desktop, or via CLI:\ncargo run -p heretic-loader -- ~/Music/Lossless',
      order: 30,
    },
  },

  // =========================================================================
  // SITE 2: heretic.is (+ beheretic.com) — SETTINGS, PAGE & NAVIGATION
  // =========================================================================
  {
    id: 'hi_settings_main',
    site_id: 'heretic.is',
    collection: 'site_settings',
    slug: 'default',
    title: 'Heretic.is Site Settings',
    data: {
      title: 'Heretic.is Site Settings',
      slug: 'default',
      siteTitle: 'HERETIC.IS',
      tagline: 'Rooted in self-determination, grounded in sovereignty.',
      defaultMetaDescription:
        'We need phone service. We have modern needs. But our time, our attention, and which companies we support, matters.',
      githubUrl: 'https://github.com/bmoelk/heretic',
      copyrightText: 'heretic.is · beheretic.com · Rooted in self-determination',
    },
  },
  {
    id: 'hi_page_home',
    site_id: 'heretic.is',
    collection: 'pages',
    slug: 'home',
    title: 'Heretic.is — Rooted in Self-Determination, Grounded in Sovereignty',
    data: {
      title: 'Heretic.is — Rooted in Self-Determination, Grounded in Sovereignty',
      slug: 'home',
      badgeText: 'THE HERETIC MANIFESTO',
      subtitle: 'Rooted in self-determination. Grounded in sovereignty.',
      description:
        'We need phone service. We have modern needs. But our time, our attention, and which companies we support, matters.',
      content:
        'Heretic is a quiet refusal of the orthodoxy that more is always better.',
      template: 'manifesto',
    },
  },
  {
    id: 'hi_nav_manifesto',
    site_id: 'heretic.is',
    collection: 'site_navigation',
    slug: 'nav-manifesto',
    title: 'Manifesto',
    data: { title: 'Manifesto', slug: 'nav-manifesto', link: '#manifesto', menuKey: 'header_main', order: 10, enabled: true },
  },
  {
    id: 'hi_nav_attention',
    site_id: 'heretic.is',
    collection: 'site_navigation',
    slug: 'nav-attention',
    title: 'Attention',
    data: { title: 'Attention', slug: 'nav-attention', link: '#chapter-ii', menuKey: 'header_main', order: 20, enabled: true },
  },
  {
    id: 'hi_nav_paid_fairly',
    site_id: 'heretic.is',
    collection: 'site_navigation',
    slug: 'nav-paid-fairly',
    title: 'Paid Fairly',
    data: { title: 'Paid Fairly', slug: 'nav-paid-fairly', link: '#tactile-proof', menuKey: 'header_main', order: 30, enabled: true },
  },
  {
    id: 'hi_nav_horizon',
    site_id: 'heretic.is',
    collection: 'site_navigation',
    slug: 'nav-horizon',
    title: 'The Horizon',
    data: { title: 'The Horizon', slug: 'nav-horizon', link: '#horizon', menuKey: 'header_main', order: 40, enabled: true },
  },
  {
    id: 'hi_footer_phone',
    site_id: 'heretic.is',
    collection: 'site_navigation',
    slug: 'footer-phone',
    title: 'hereticphone.com',
    data: { title: 'hereticphone.com', slug: 'footer-phone', link: 'https://hereticphone.com', menuKey: 'footer_primary', order: 10, enabled: true },
  },

  // =========================================================================
  // SITE 2: heretic.is — PAGE SECTIONS
  // =========================================================================
  {
    id: 'hi_sec_hero',
    site_id: 'heretic.is',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'HERETIC.IS',
    data: {
      title: 'HERETIC.IS',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'ROOTED IN SELF-DETERMINATION · GROUNDED IN SOVEREIGNTY',
      description:
        'We need phone service. We have modern needs. But our time, our attention, and which companies we support, matters.',
      order: 10,
      enabled: true,
      primaryCtaText: 'Read the Manifesto',
      primaryCtaUrl: '#manifesto',
      secondaryCtaText: 'Explore the Phone ↗',
      secondaryCtaUrl: 'https://hereticphone.com',
    },
  },
  // =========================================================================
  // SITE 2: heretic.is — ROTATING HERO STATEMENTS (sectionKey: hero_rotator)
  // =========================================================================
  {
    id: 'hi_rot_01',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-attention-economy',
    title: 'taking your life back from the attention economy.',
    data: {
      title: 'taking your life back from the attention economy.',
      slug: 'rotator-attention-economy',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 10,
    },
  },
  {
    id: 'hi_rot_02',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-infinite-scroll',
    title: 'refusing the infinite scroll of social media.',
    data: {
      title: 'refusing the infinite scroll of social media.',
      slug: 'rotator-infinite-scroll',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 20,
    },
  },
  {
    id: 'hi_rot_03',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-staying-present',
    title: 'staying present with people.',
    data: {
      title: 'staying present with people.',
      slug: 'rotator-staying-present',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 30,
    },
  },
  {
    id: 'hi_rot_04',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-notifications',
    title: 'removing all non-essential notifications.',
    data: {
      title: 'removing all non-essential notifications.',
      slug: 'rotator-notifications',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 40,
    },
  },
  {
    id: 'hi_rot_05',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-paying-musicians',
    title: 'paying musicians directly for the art you love.',
    data: {
      title: 'paying musicians directly for the art you love.',
      slug: 'rotator-paying-musicians',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 50,
    },
  },
  {
    id: 'hi_rot_06',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'rotator-predatory-capitalism',
    title: 'taking a stand against predatory capitalism.',
    data: {
      title: 'taking a stand against predatory capitalism.',
      slug: 'rotator-predatory-capitalism',
      pageSlug: 'home',
      sectionKey: 'hero_rotator',
      order: 60,
    },
  },
  {
    id: 'hi_sec_tactile_proof',
    site_id: 'heretic.is',
    collection: 'page_sections',
    slug: 'home-tactile-proof',
    title: 'Not just a manifesto—working software you can hold.',
    data: {
      title: 'Not just a manifesto—working software you can hold.',
      slug: 'home-tactile-proof',
      pageSlug: 'home',
      sectionKey: 'tactile_proof',
      badgeText: 'TACTILE PROOF · PAID FAIRLY & HEREFI',
      description:
        'Try the interactive Heretic OS preview below. Log a sample album purchase or artist donation in Paid Fairly, switch to Music (HEREFI) for local lossless playback, or open Paper for encrypted PARA notes.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'hi_sec_horizon',
    site_id: 'heretic.is',
    collection: 'page_sections',
    slug: 'home-horizon',
    title: 'Heretic is what the phone stands for. Be Heretic is what you make of it.',
    data: {
      title: 'Heretic is what the phone stands for. Be Heretic is what you make of it.',
      slug: 'home-horizon',
      pageSlug: 'home',
      sectionKey: 'horizon',
      badgeText: 'BEHERETIC.COM · THE HORIZON',
      description:
        'Today, beheretic.com mirrors this manifesto while our focus stays on shipping a dependable phone. Tomorrow, it will grow into a community space.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'hi_sec_closing_cta',
    site_id: 'heretic.is',
    collection: 'page_sections',
    slug: 'home-closing-cta',
    title: 'Ready to see the phone?',
    data: {
      title: 'Ready to see the phone?',
      slug: 'home-closing-cta',
      pageSlug: 'home',
      sectionKey: 'closing_cta',
      badgeText: 'THE PRODUCT & DISTRIBUTION',
      description:
        'Explore the three supported LineageOS devices, carrier guidance, and open-source desktop & CLI toolchain on hereticphone.com.',
      order: 40,
      enabled: true,
      primaryCtaText: 'Visit hereticphone.com →',
      primaryCtaUrl: 'https://hereticphone.com',
    },
  },

  // =========================================================================
  // SITE 2: heretic.is — MANIFESTO CHAPTERS (I – IV)
  // =========================================================================
  {
    id: 'hi_chap_1',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'chapter-i',
    title: 'Against the Orthodoxy of "More"',
    data: {
      title: 'Against the Orthodoxy of "More"',
      slug: 'chapter-i',
      pageSlug: 'home',
      sectionKey: 'manifesto_chapters',
      badgeText: 'I',
      summary: 'Corporate orthodoxy insists that more is always better. Heretic is a deliberate refusal.',
      content:
        'Silicon Valley treats restraint as a defect. Every release pushes more notifications, more infinite scroll, more AI slop, more cloud lock-in, and more annual hardware upgrades.\n\nHeretic strips the phone back to what actually serves a human life: clear calls, reliable messages, maps when you need to get somewhere, and music that belongs to you.',
      order: 10,
    },
  },
  {
    id: 'hi_chap_2',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'chapter-ii',
    title: 'Your Time, Attention & Money Matter',
    data: {
      title: 'Your Time, Attention & Money Matter',
      slug: 'chapter-ii',
      pageSlug: 'home',
      sectionKey: 'manifesto_chapters',
      badgeText: 'II',
      summary: 'Reclaiming your phone is a quiet, daily act of self-determination.',
      content:
        'We need phone service and modern utilities—but we refuse to accept surveillance, addiction loops, and rent-seeking as the price of admission.\n\nEvery tap in an attention-harvesting app is an extraction of your hours. Every default subscription funnels money to intermediaries rather than makers. Choosing simpler tools is how you take that leverage back.',
      order: 20,
    },
  },
  {
    id: 'hi_chap_3',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'chapter-iii',
    title: 'Fair Wages & Supporting Musicians',
    data: {
      title: 'Fair Wages & Supporting Musicians',
      slug: 'chapter-iii',
      pageSlug: 'home',
      sectionKey: 'manifesto_chapters',
      badgeText: 'III',
      summary: 'Art is not background content—and musicians deserve more than fractions of a cent.',
      content:
        'Streaming platforms turned recorded music into an all-you-can-eat utility while starving the artists who create it.\n\nHeretic pairs bit-perfect local ownership (**HEREFI**) with **Paid Fairly**—tracking what you actually listen to offline and helping you pay musicians directly through album purchases and direct donations.',
      order: 30,
    },
  },
  {
    id: 'hi_chap_4',
    site_id: 'heretic.is',
    collection: 'feature_cards',
    slug: 'chapter-iv',
    title: 'Control Your Own Data & Destiny',
    data: {
      title: 'Control Your Own Data & Destiny',
      slug: 'chapter-iv',
      pageSlug: 'home',
      sectionKey: 'manifesto_chapters',
      badgeText: 'IV',
      summary: 'Your notes, your music, and your tools belong on your device—not in an extractive profile.',
      content:
        'Your thoughts in **Paper**, your lossless queue in **HEREFI**, your membership barcodes in **Cards**, and your daily habits live locally on hardware you control.\n\nAnd by running on proven, affordable, headphone-jack phones via de-Googled LineageOS, Heretic extends hardware life instead of feeding the e-waste treadmill.',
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

  // Remove old distribution card slug if replaced by dist-desktop
  db.prepare(
    `DELETE FROM documents WHERE site_id = 'hereticphone.com' AND collection = 'feature_cards' AND slug = 'dist-releases'`
  ).run();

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

  let hpCount = 0;
  let hiCount = 0;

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
    if (rec.site_id === 'hereticphone.com') hpCount++;
    else hiCount++;
  }

  console.log(
    `✅ Seeded ${records.length} records (${hpCount} for hereticphone.com, ${hiCount} for heretic.is)!`
  );
}

runSeed();
