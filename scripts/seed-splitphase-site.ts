import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Idempotent seed script for splitphase.io in local Miniflare D1 SQLite.
 *
 * Run from /Users/bmo/code/websites-cms:
 *   node --experimental-strip-types scripts/seed-splitphase-site.ts
 */

interface SeedRecord {
  id: string;
  site_id: 'splitphase.io';
  collection: string;
  slug: string;
  title: string;
  data: Record<string, any>;
}

const records: SeedRecord[] = [
  // =========================================================================
  // SITE SETTINGS & NAVIGATION
  // =========================================================================
  {
    id: 'sp_settings_main',
    site_id: 'splitphase.io',
    collection: 'site_settings',
    slug: 'default',
    title: 'SplitPhase Site Settings',
    data: {
      title: 'SplitPhase Site Settings',
      slug: 'default',
      siteTitle: 'SplitPhase',
      tagline: 'Whole-home smart energy with free home Wi-Fi (LAN) monitoring and optional, transparently priced cloud services.',
      defaultMetaDescription:
        'SplitPhase delivers whole-home smart energy monitoring, residential & commercial usage analysis, and local installer transitions for SunPower solar owners—with free home Wi-Fi (LAN) access forever and 3 years of optional cloud access included.',
      contactEmail: 'support@splitphase.io',
      copyrightText: '© 2026 SplitPhase. All rights reserved.',
    },
  },
  {
    id: 'sp_nav_smart_energy',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'nav-smart-energy',
    title: 'Smart Energy',
    data: {
      title: 'Smart Energy',
      slug: 'nav-smart-energy',
      link: '/smart-energy',
      menuKey: 'header_main',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_nav_sunpower',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'nav-sunpower',
    title: 'SunPower Customers',
    data: {
      title: 'SunPower Customers',
      slug: 'nav-sunpower',
      link: '/sunpower',
      menuKey: 'header_main',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_nav_about',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'nav-about',
    title: 'About',
    data: {
      title: 'About',
      slug: 'nav-about',
      link: '/about',
      menuKey: 'header_main',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sp_nav_faq',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'nav-faq',
    title: 'FAQ',
    data: {
      title: 'FAQ',
      slug: 'nav-faq',
      link: '/faq',
      menuKey: 'header_main',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_smart_energy',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-smart-energy',
    title: 'Smart Energy',
    data: {
      title: 'Smart Energy',
      slug: 'footer-smart-energy',
      link: '/smart-energy',
      menuKey: 'footer_primary',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_sunpower',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-sunpower',
    title: 'SunPower Customers',
    data: {
      title: 'SunPower Customers',
      slug: 'footer-sunpower',
      link: '/sunpower',
      menuKey: 'footer_primary',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_about',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-about',
    title: 'About Us',
    data: {
      title: 'About Us',
      slug: 'footer-about',
      link: '/about',
      menuKey: 'footer_primary',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_faq',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-faq',
    title: 'FAQ',
    data: {
      title: 'FAQ',
      slug: 'footer-faq',
      link: '/faq',
      menuKey: 'footer_primary',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_contact',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-contact',
    title: 'Contact',
    data: {
      title: 'Contact',
      slug: 'footer-contact',
      link: '/contact',
      menuKey: 'footer_primary',
      order: 50,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_privacy',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-privacy',
    title: 'Privacy Policy',
    data: {
      title: 'Privacy Policy',
      slug: 'footer-privacy',
      link: '/privacy',
      menuKey: 'footer_legal',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_footer_terms',
    site_id: 'splitphase.io',
    collection: 'site_navigation',
    slug: 'footer-terms',
    title: 'Terms of Service',
    data: {
      title: 'Terms of Service',
      slug: 'footer-terms',
      link: '/terms',
      menuKey: 'footer_legal',
      order: 20,
      enabled: true,
    },
  },

  // =========================================================================
  // PAGES
  // =========================================================================
  {
    id: 'sp_page_home',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'home',
    title: 'SplitPhase — Whole-Home Smart Energy & Local-First Monitoring',
    data: {
      title: 'SplitPhase — Whole-Home Smart Energy & Local-First Monitoring',
      slug: 'home',
      badgeText: 'WHOLE-HOME SMART ENERGY',
      subtitle: 'See every circuit, own your energy data, and never pay rent to monitor hardware you already bought.',
      description:
        'SplitPhase delivers whole-home smart energy visibility, residential and commercial usage & cost analysis, and local partner transitions for SunPower customers.',
      content: 'SplitPhase Smart Energy homepage.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_smart_energy',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'smart-energy',
    title: 'Smart Energy — Whole-Home & Multi-Space Energy Intelligence',
    data: {
      title: 'Smart Energy — Whole-Home & Multi-Space Energy Intelligence',
      slug: 'smart-energy',
      badgeText: 'SMART ENERGY PLATFORM',
      subtitle: 'Real-time whole-home split-phase visibility, circuit-level insights, and accurate usage & cost analysis.',
      description:
        'Monitor whole-home split-phase power, solar, EV, and major circuits with free local LAN access forever and optional cloud services, plus clear usage and cost analysis for multi-tenant commercial and residential spaces.',
      content: 'SplitPhase Smart Energy product page.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_sunpower',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'sunpower',
    title: 'SunPower Customers — Take Back Control of Your Solar Data | SplitPhase',
    data: {
      title: 'SunPower Customers — Take Back Control of Your Solar Data | SplitPhase',
      slug: 'sunpower',
      badgeText: 'FOR FORMER SUNPOWER CUSTOMERS',
      subtitle: 'What happened to SunPower, why you are being charged for monitoring, and how our local installation partners put you back in control.',
      description:
        'Understand SunPower’s Chapter 11 bankruptcy, why SunStrong is charging cash and loan owners for monitoring, and how SplitPhase’s local installation partners get you set up with free home Wi-Fi (LAN) access forever and 3 years of optional cloud access included.',
      content: 'Dedicated guide and partner transition intake for former SunPower customers.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_about',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'about',
    title: 'About SplitPhase — Local-First Energy Ownership',
    data: {
      title: 'About SplitPhase — Local-First Energy Ownership',
      slug: 'about',
      badgeText: 'ABOUT SPLITPHASE',
      subtitle: 'Building transparent, owner-controlled energy software backed by real local installation partners.',
      description:
        'Learn about SplitPhase’s mission to bring whole-home smart energy clarity, free local LAN monitoring forever, and transparently priced optional cloud services through local installation partners.',
      content:
        'SplitPhase was built on a straightforward principle: if you pay for energy hardware on your roof or in your electrical panel, you should always be able to view your live and historical data on your local network for free—forever.\n\nWhen cloud services are useful, we are upfront about the real operational costs of running them, keep cloud access strictly optional, and price it fairly. And instead of squeezing homeowners with mandatory fees, we partner with vetted local electrical and solar installation partners who stand behind the systems they install and maintain.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_faq',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'faq',
    title: 'Frequently Asked Questions — SplitPhase',
    data: {
      title: 'Frequently Asked Questions — SplitPhase',
      slug: 'faq',
      badgeText: 'FREQUENTLY ASKED QUESTIONS',
      subtitle: 'Straight answers on Whole-Home Smart Energy, residential & commercial usage analysis, and SunPower monitoring transitions.',
      description:
        'Find answers to common questions about SplitPhase Smart Energy, California-compliant usage and cost analysis, and eliminating SunStrong monitoring fees.',
      content: 'SplitPhase FAQ hub.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_contact',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'contact',
    title: 'Contact Us — SplitPhase',
    data: {
      title: 'Contact Us — SplitPhase',
      slug: 'contact',
      badgeText: 'GET IN TOUCH',
      subtitle: 'Talk to our team about Whole-Home Smart Energy, SunPower monitoring transitions, or becoming a local installation partner.',
      description:
        'Contact SplitPhase for whole-home smart energy monitoring, SunPower customer transitions, residential or commercial usage analysis, and installation partnerships.',
      content: 'SplitPhase contact page.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_privacy',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'privacy',
    title: 'Privacy Policy — SplitPhase',
    data: {
      title: 'Privacy Policy — SplitPhase',
      slug: 'privacy',
      badgeText: 'LEGAL',
      subtitle: 'Your energy data belongs to you.',
      description: 'SplitPhase Privacy Policy covering website inquiries and energy monitoring data ownership.',
      content:
        'SplitPhase respects your privacy and designs our systems around owner-controlled energy data. Information submitted through our contact or SunPower partner intake forms is used solely to respond to your inquiry and, when requested, connect you with a vetted local installation partner in your area.\n\nWe do not sell your personal contact information or energy telemetry to third-party data brokers or advertisers. To request deletion of any inquiry data, email support@splitphase.io.',
      template: 'standard',
    },
  },
  {
    id: 'sp_page_terms',
    site_id: 'splitphase.io',
    collection: 'pages',
    slug: 'terms',
    title: 'Terms of Service — SplitPhase',
    data: {
      title: 'Terms of Service — SplitPhase',
      slug: 'terms',
      badgeText: 'LEGAL',
      subtitle: 'Clear, plain-English terms for using SplitPhase.',
      description: 'SplitPhase Terms of Service covering website usage, informational analysis, and partner introductions.',
      content:
        'SplitPhase provides energy monitoring software, usage and cost analysis tools, and introductions to independent licensed electrical and solar installation partners. Physical electrical and solar installation or maintenance work is performed directly by independent licensed partners under their own service agreements.\n\nEnergy usage and cost analysis reports are informational tools intended to help homeowners, landlords, and commercial property operators understand electricity consumption and inform rental or lease pricing. SplitPhase does not operate as a regulated utility or third-party utility billing service.',
      template: 'standard',
    },
  },

  // =========================================================================
  // HOME PAGE SECTIONS & FEATURE CARDS
  // =========================================================================
  {
    id: 'sp_home_hero',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'home-hero',
    title: 'Whole-Home Smart Energy. Owned By You.',
    data: {
      title: 'Whole-Home Smart Energy. Owned By You.',
      slug: 'home-hero',
      pageSlug: 'home',
      sectionKey: 'hero',
      badgeText: 'SMART ENERGY · splitphase-edge.local',
      description:
        'See every circuit, solar array, EV charger, and shared space in real time—backed by vetted local installation partners, free access when you’re at home on your Wi-Fi, and 3 years of optional cloud access included.',
      primaryCtaText: 'Explore Smart Energy',
      primaryCtaUrl: '/smart-energy',
      secondaryCtaText: 'SunPower Customer?',
      secondaryCtaUrl: '/sunpower',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_home_capabilities_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'home-capabilities',
    title: 'Built for Clarity, Independence, and Real-World Electrical Panels',
    data: {
      title: 'Built for Clarity, Independence, and Real-World Electrical Panels',
      slug: 'home-capabilities',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'WHY SPLITPHASE',
      description:
        'Whether you are optimizing a single-family home, analyzing shared commercial spaces, or moving off an orphaned solar app, SplitPhase keeps you in control.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_home_cap_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'home-cap-whole-home',
    title: 'Whole-Home Split-Phase Visibility',
    data: {
      title: 'Whole-Home Split-Phase Visibility',
      slug: 'home-cap-whole-home',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'WHOLE-HOME',
      icon: 'bolt',
      summary:
        'Track both 120V legs, major appliances, HVAC, EV chargers, solar generation, and battery flow in real time so you know exactly where every kilowatt-hour goes.',
      linkUrl: '/smart-energy',
      linkText: 'Explore Smart Energy',
      order: 10,
    },
  },
  {
    id: 'sp_home_cap_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'home-cap-pay-once',
    title: 'Free Home Wi-Fi (LAN) Access Forever',
    data: {
      title: 'Free Home Wi-Fi (LAN) Access Forever',
      slug: 'home-cap-pay-once',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'AT HOME ON WI-FI',
      icon: 'shield',
      summary:
        'Whenever you are at home on your Wi-Fi, open splitphase-edge.local from your phone or computer to view live usage and full history for free—forever. Remote cloud access is included for 3 years and always optional afterward.',
      linkUrl: '/sunpower',
      linkText: 'See SunPower Options',
      order: 20,
    },
  },
  {
    id: 'sp_home_cap_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'home-cap-analysis',
    title: 'Usage & Cost Analysis for Shared Spaces',
    data: {
      title: 'Usage & Cost Analysis for Shared Spaces',
      slug: 'home-cap-analysis',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'COMMERCIAL & RESIDENTIAL',
      icon: 'chart',
      summary:
        'Measure real electricity consumption across multi-tenant commercial booths, studios, or residential ADUs so property owners can set fair, data-backed rental and lease pricing.',
      linkUrl: '/smart-energy#usage-analysis',
      linkText: 'See How Analysis Works',
      order: 30,
    },
  },
  {
    id: 'sp_home_cap_4',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'home-cap-partners',
    title: 'Local Installation & Maintenance Partners',
    data: {
      title: 'Local Installation & Maintenance Partners',
      slug: 'home-cap-partners',
      pageSlug: 'home',
      sectionKey: 'capabilities',
      badgeText: 'LOCAL PARTNERSHIP',
      icon: 'handshake',
      summary:
        'We work with vetted local electrical and solar professionals—giving you a real human partner for installation, diagnostics, and long-term maintenance.',
      linkUrl: '/contact',
      linkText: 'Find a Local Partner',
      order: 40,
    },
  },
  {
    id: 'sp_home_how_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'home-how-it-works',
    title: 'How SplitPhase Works in Your Home',
    data: {
      title: 'How SplitPhase Works in Your Home',
      slug: 'home-how-it-works',
      pageSlug: 'home',
      sectionKey: 'how_it_works',
      badgeText: 'SIMPLE ARCHITECTURE',
      description:
        'One straightforward visit from a local installer connects your electrical panel to your home router—giving you free home Wi-Fi access forever plus 3 years of SplitPhase Cloud included.',
      order: 25,
      enabled: true,
    },
  },
  {
    id: 'sp_home_sunpower_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'home-sunpower-spotlight',
    title: 'Former SunPower Customer? You Shouldn’t Pay Monthly Fees to View Your Own Solar System.',
    data: {
      title: 'Former SunPower Customer? You Shouldn’t Pay Monthly Fees to View Your Own Solar System.',
      slug: 'home-sunpower-spotlight',
      pageSlug: 'home',
      sectionKey: 'sunpower_spotlight',
      badgeText: 'SUNPOWER MONITORING TRANSITION',
      description:
        'After SunPower’s bankruptcy, cash and loan system owners were hit with mandatory monitoring fees for hardware they already own. Learn what happened and how a one-time setup with a local installation partner gives you free home Wi-Fi access forever plus 3 years of SplitPhase Cloud included.',
      primaryCtaText: 'Read the SunPower Guide',
      primaryCtaUrl: '/sunpower',
      secondaryCtaText: 'Request a Partner Call',
      secondaryCtaUrl: '/sunpower#partner-intake',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sp_home_cta_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'home-cta',
    title: 'Take Back Control of Your Home or Property’s Energy',
    data: {
      title: 'Take Back Control of Your Home or Property’s Energy',
      slug: 'home-cta',
      pageSlug: 'home',
      sectionKey: 'cta',
      badgeText: 'GET STARTED',
      description:
        'Tell us about your home, commercial space, or legacy SunPower system and we will connect you with the right SplitPhase path.',
      primaryCtaText: 'Contact Us',
      primaryCtaUrl: '/contact',
      order: 40,
      enabled: true,
    },
  },

  // =========================================================================
  // SMART ENERGY PAGE SECTIONS & FEATURE CARDS
  // =========================================================================
  {
    id: 'sp_se_hero',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'smart-energy-hero',
    title: 'Whole-Home Smart Energy, Built for Clarity',
    data: {
      title: 'Whole-Home Smart Energy, Built for Clarity',
      slug: 'smart-energy-hero',
      pageSlug: 'smart-energy',
      sectionKey: 'hero',
      badgeText: 'SPLITPHASE SMART ENERGY',
      description:
        'Understand every kilowatt flowing through your home or property in real time—from split-phase main loads and solar generation to EV charging and dedicated sub-panels.',
      primaryCtaText: 'Request a Smart Energy Assessment',
      primaryCtaUrl: '/contact?topic=smart-energy',
      secondaryCtaText: 'Former SunPower Owner?',
      secondaryCtaUrl: '/sunpower',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_se_core_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'smart-energy-core',
    title: 'Designed for the Modern Electrified Home',
    data: {
      title: 'Designed for the Modern Electrified Home',
      slug: 'smart-energy-core',
      pageSlug: 'smart-energy',
      sectionKey: 'core_features',
      badgeText: 'WHOLE-HOME INTELLIGENCE',
      description:
        'As homes add heat pumps, EV chargers, induction ranges, and solar storage, guessing at your utility bill isn’t enough. SplitPhase turns your electrical panel into clear, actionable insight.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_se_core_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-core-telemetry',
    title: 'Split-Phase & Circuit-Level Clarity',
    data: {
      title: 'Split-Phase & Circuit-Level Clarity',
      slug: 'se-core-telemetry',
      pageSlug: 'smart-energy',
      sectionKey: 'core_features',
      badgeText: 'REAL-TIME',
      icon: 'bolt',
      summary:
        'Monitor both 120V phases and individual high-draw circuits so you can spot phantom loads, HVAC inefficiencies, and peak demand spikes immediately.',
      order: 10,
    },
  },
  {
    id: 'sp_se_core_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-core-tou',
    title: 'Time-of-Use & Cost Awareness',
    data: {
      title: 'Time-of-Use & Cost Awareness',
      slug: 'se-core-tou',
      pageSlug: 'smart-energy',
      sectionKey: 'core_features',
      badgeText: 'COST INSIGHT',
      icon: 'clock',
      summary:
        'Map real kWh consumption against peak and off-peak utility rate windows so you know when to run EV charging, laundry, and climate control.',
      order: 20,
    },
  },
  {
    id: 'sp_se_core_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-core-solar-ev',
    title: 'Solar, Battery & EV Visibility',
    data: {
      title: 'Solar, Battery & EV Visibility',
      slug: 'se-core-solar-ev',
      pageSlug: 'smart-energy',
      sectionKey: 'core_features',
      badgeText: 'ALL-IN-ONE',
      icon: 'sun',
      summary:
        'See generation alongside real home consumption in one unified view instead of juggling disconnected apps from separate vendors.',
      order: 30,
    },
  },
  {
    id: 'sp_se_core_4',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-core-ownership',
    title: 'Free Home Wi-Fi (LAN) Access Forever',
    data: {
      title: 'Free Home Wi-Fi (LAN) Access Forever',
      slug: 'se-core-ownership',
      pageSlug: 'smart-energy',
      sectionKey: 'core_features',
      badgeText: 'OWN YOUR DATA',
      icon: 'shield',
      summary:
        'Whenever you are at home on your Wi-Fi, view live dashboards and full historical energy trends at splitphase-edge.local for free forever. Optional cloud services are included for 3 years and clearly priced to cover operational costs afterward.',
      order: 40,
    },
  },
  {
    id: 'sp_se_analysis_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'smart-energy-analysis',
    title: 'Usage & Cost Analysis for Multi-Tenant Commercial & Residential Spaces',
    data: {
      title: 'Usage & Cost Analysis for Multi-Tenant Commercial & Residential Spaces',
      slug: 'smart-energy-analysis',
      pageSlug: 'smart-energy',
      sectionKey: 'usage_analysis',
      badgeText: 'PROPERTY & COMMERCIAL APPLICATIONS',
      description:
        'When multiple spaces share a single utility meter, guessing at energy overhead eats into margins or creates friction. SplitPhase provides accurate kWh usage and cost analysis so property owners and operators can set fair, data-informed rental or lease pricing—without acting as a third-party utility biller.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sp_se_an_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-analysis-commercial',
    title: 'Commercial Multi-Tenant Spaces & Booths',
    data: {
      title: 'Commercial Multi-Tenant Spaces & Booths',
      slug: 'se-analysis-commercial',
      pageSlug: 'smart-energy',
      sectionKey: 'usage_analysis',
      badgeText: 'COMMERCIAL',
      icon: 'building',
      summary:
        'Ideal for salon suites, retail booths, maker studios, commissary kitchens, and shared workshops. Track actual per-space electrical load to inform accurate lease pricing and overhead recovery.',
      order: 10,
    },
  },
  {
    id: 'sp_se_an_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-analysis-adu',
    title: 'Residential ADUs & Shared-Meter Units',
    data: {
      title: 'Residential ADUs & Shared-Meter Units',
      slug: 'se-analysis-adu',
      pageSlug: 'smart-energy',
      sectionKey: 'usage_analysis',
      badgeText: 'RESIDENTIAL',
      icon: 'home',
      summary:
        'For properties with an accessory dwelling unit or separate living area on a shared meter, quantify real monthly energy impact so landlords can appropriately price all-inclusive rent at lease signing or renewal.',
      order: 20,
    },
  },
  {
    id: 'sp_se_an_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-analysis-reports',
    title: 'Transparent Usage & Cost Breakdowns',
    data: {
      title: 'Transparent Usage & Cost Breakdowns',
      slug: 'se-analysis-reports',
      pageSlug: 'smart-energy',
      sectionKey: 'usage_analysis',
      badgeText: 'COMPLIANT ANALYTICS',
      icon: 'chart',
      summary:
        'Review clear historical kWh ratios and seasonal cost trends across spaces—giving landlords and commercial operators objective numbers while staying strictly compliant with utility regulations.',
      order: 30,
    },
  },
  {
    id: 'sp_se_steps_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'smart-energy-steps',
    title: 'How It Works',
    data: {
      title: 'How It Works',
      slug: 'smart-energy-steps',
      pageSlug: 'smart-energy',
      sectionKey: 'how_it_works',
      badgeText: 'SIMPLE ROLLOUT',
      description: 'Three straightforward steps from panel assessment to permanent energy clarity.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sp_se_step_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-step-1',
    title: '1. Review Your Panel & Goals',
    data: {
      title: '1. Review Your Panel & Goals',
      slug: 'se-step-1',
      pageSlug: 'smart-energy',
      sectionKey: 'how_it_works',
      badgeText: 'STEP 01',
      summary:
        'Share whether you are monitoring a whole home, solar/EV setup, or multi-space commercial or residential property.',
      order: 10,
    },
  },
  {
    id: 'sp_se_step_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-step-2',
    title: '2. Clean Local Partner Install',
    data: {
      title: '2. Clean Local Partner Install',
      slug: 'se-step-2',
      pageSlug: 'smart-energy',
      sectionKey: 'how_it_works',
      badgeText: 'STEP 02',
      summary:
        'A vetted local installation partner configures your panel monitoring cleanly and verifies accurate split-phase readings.',
      order: 20,
    },
  },
  {
    id: 'sp_se_step_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'se-step-3',
    title: '3. Monitor Locally Forever (Add Cloud Anytime)',
    data: {
      title: '3. Monitor Locally Forever (Add Cloud Anytime)',
      slug: 'se-step-3',
      pageSlug: 'smart-energy',
      sectionKey: 'how_it_works',
      badgeText: 'STEP 03',
      summary:
        'Access live telemetry, full history, and per-space usage & cost analysis free forever on your local network—with optional, transparently priced cloud access whenever you want remote convenience.',
      order: 30,
    },
  },

  // =========================================================================
  // SUNPOWER CUSTOMERS PAGE SECTIONS & FEATURE CARDS
  // =========================================================================
  {
    id: 'sp_sun_hero',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'sunpower-hero',
    title: 'Own Your SunPower System? Take Back Control of Your Solar Data.',
    data: {
      title: 'Own Your SunPower System? Take Back Control of Your Solar Data.',
      slug: 'sunpower-hero',
      pageSlug: 'sunpower',
      sectionKey: 'hero',
      badgeText: 'FOR FORMER SUNPOWER CUSTOMERS',
      description:
        'SunPower’s bankruptcy left homeowners facing mandatory fees just to see data from solar equipment they already bought. We partner with vetted local installers—for a one-time setup fee that covers the installer visit, panel energy monitor, plug-in router device, free home Wi-Fi access forever, and 3 years of SplitPhase Cloud included.',
      primaryCtaText: 'Connect With a Local Partner',
      primaryCtaUrl: '#partner-intake',
      secondaryCtaText: 'Why Am I Being Charged?',
      secondaryCtaUrl: '#why-charged',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_sun_happened_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'sunpower-what-happened',
    title: 'What Happened to SunPower?',
    data: {
      title: 'What Happened to SunPower?',
      slug: 'sunpower-what-happened',
      pageSlug: 'sunpower',
      sectionKey: 'what_happened',
      badgeText: 'THE TIMELINE',
      description:
        'If your monitoring app suddenly changed names and asked for a credit card, you are not alone. Here is what happened behind the scenes.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_sun_hap_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-hap-bankruptcy',
    title: 'Chapter 11 Bankruptcy (August 2024)',
    data: {
      title: 'Chapter 11 Bankruptcy (August 2024)',
      slug: 'sun-hap-bankruptcy',
      pageSlug: 'sunpower',
      sectionKey: 'what_happened',
      badgeText: '01 · BANKRUPTCY',
      summary:
        'SunPower Corporation filed for Chapter 11 bankruptcy and shut down its legacy residential solar operations, abruptly ending the original support relationship for hundreds of thousands of homeowners.',
      order: 10,
    },
  },
  {
    id: 'sp_sun_hap_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-hap-sunstrong',
    title: 'Monitoring Moved to SunStrong Management',
    data: {
      title: 'Monitoring Moved to SunStrong Management',
      slug: 'sun-hap-sunstrong',
      pageSlug: 'sunpower',
      sectionKey: 'what_happened',
      badgeText: '02 · SERVICER HANDOFF',
      summary:
        'SunStrong Management assumed servicing for leased systems and took over the legacy mySunPower cloud infrastructure—rebranding the mobile app as SunStrong Connect.',
      order: 20,
    },
  },
  {
    id: 'sp_sun_hap_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-hap-abandoned',
    title: 'Cash & Loan Owners Left Without a Partner',
    data: {
      title: 'Cash & Loan Owners Left Without a Partner',
      slug: 'sun-hap-abandoned',
      pageSlug: 'sunpower',
      sectionKey: 'what_happened',
      badgeText: '03 · ORPHANED OWNERS',
      summary:
        'Homeowners who purchased their systems outright with cash or a loan lost their original warranty and service point of contact—and were soon asked to pay recurring subscription fees for monitoring.',
      order: 30,
    },
  },
  {
    id: 'sp_sun_why_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'sunpower-why-charged',
    title: 'Why Are You Being Charged for Monitoring Now?',
    data: {
      title: 'Why Are You Being Charged for Monitoring Now?',
      slug: 'sunpower-why-charged',
      pageSlug: 'sunpower',
      sectionKey: 'why_charged',
      badgeText: 'THE NEW MONITORING FEES',
      description:
        'When SunStrong took over the cloud servers that power the legacy app, they split customers into two groups—and monetized the homeowners who already own their equipment.',
      order: 30,
      enabled: true,
    },
  },
  {
    id: 'sp_sun_why_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-why-tiers',
    title: 'Freemium Subscription (~$9.99/mo or $99.99/yr)',
    data: {
      title: 'Freemium Subscription (~$9.99/mo or $99.99/yr)',
      slug: 'sun-why-tiers',
      pageSlug: 'sunpower',
      sectionKey: 'why_charged',
      badgeText: 'SUBSCRIPTION FEES',
      summary:
        'While lease and PPA customers generally keep monitoring bundled, cash and loan system owners are restricted to basic live views unless they pay roughly $9.99/month or $99.99/year for historical data, panel-level telemetry, and analytics.',
      order: 10,
    },
  },
  {
    id: 'sp_sun_why_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-why-cellular',
    title: 'Cellular Connectivity Surcharges',
    data: {
      title: 'Cellular Connectivity Surcharges',
      slug: 'sun-why-cellular',
      pageSlug: 'sunpower',
      sectionKey: 'why_charged',
      badgeText: 'LEGACY GATEWAYS',
      summary:
        'Older monitoring gateways that rely on cellular links rather than home Wi-Fi or Ethernet can incur extra connectivity fees just to keep sending data to a third-party cloud.',
      order: 20,
    },
  },
  {
    id: 'sp_sun_why_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-why-hardware',
    title: 'Your Panels Still Work—You Own the Hardware',
    data: {
      title: 'Your Panels Still Work—You Own the Hardware',
      slug: 'sun-why-hardware',
      pageSlug: 'sunpower',
      sectionKey: 'why_charged',
      badgeText: 'IMPORTANT FACT',
      summary:
        'Declining a monitoring subscription does NOT turn off your solar panels. You physically own the panels, inverters, and electrical equipment on your home—you only need an independent way to monitor and maintain them.',
      order: 30,
    },
  },
  {
    id: 'sp_sun_offer_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'sunpower-what-we-offer',
    title: 'What SplitPhase & Our Local Installation Partners Offer',
    data: {
      title: 'What SplitPhase & Our Local Installation Partners Offer',
      slug: 'sunpower-what-we-offer',
      pageSlug: 'sunpower',
      sectionKey: 'what_we_offer',
      badgeText: 'A BETTER PATH FORWARD',
      description:
        'We partner with vetted local electrical and solar installers so you get a real local relationship—not a distant bankruptcy servicer. A single one-time fee covers the installer visit, panel energy monitor, plug-in SplitPhase LAN device, and 3 years of SplitPhase Cloud access.',
      order: 40,
      enabled: true,
    },
  },
  {
    id: 'sp_sun_off_1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-off-pay-once',
    title: 'One-Time Setup, Free Home Wi-Fi (LAN) Access Forever & 3 Years of Cloud',
    data: {
      title: 'One-Time Setup, Free Home Wi-Fi (LAN) Access Forever & 3 Years of Cloud',
      slug: 'sun-off-pay-once',
      pageSlug: 'sunpower',
      sectionKey: 'what_we_offer',
      badgeText: 'ONE-TIME SETUP',
      icon: 'shield',
      summary:
        'Your one-time fee pays for the installer visit, panel energy monitor & CT clamps, the SplitPhase LAN device that plugs into your home router, and 3 years of SplitPhase Cloud. At home on your Wi-Fi, splitphase-edge.local (with full history) is free forever. After 36 months, cloud access is optional and fairly priced to cover operational costs.',
      order: 10,
    },
  },
  {
    id: 'sp_sun_off_2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-off-local-partner',
    title: 'A Real Local Installation & Maintenance Partnership',
    data: {
      title: 'A Real Local Installation & Maintenance Partnership',
      slug: 'sun-off-local-partner',
      pageSlug: 'sunpower',
      sectionKey: 'what_we_offer',
      badgeText: 'LOCAL ACCOUNTABILITY',
      icon: 'handshake',
      summary:
        'A national corporation abandoned its customers. We connect you with a vetted local solar and electrical partner who inspects your array, handles future maintenance, and actually answers the phone.',
      order: 20,
    },
  },
  {
    id: 'sp_sun_off_3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-off-health',
    title: 'Full System Health & Production Check',
    data: {
      title: 'Full System Health & Production Check',
      slug: 'sun-off-health',
      pageSlug: 'sunpower',
      sectionKey: 'what_we_offer',
      badgeText: 'PEACE OF MIND',
      icon: 'check',
      summary:
        'Our local partner verifies that your panels, inverters, and electrical connections are healthy and producing what they should—catching silent underproduction before it costs you on your utility bill.',
      order: 30,
    },
  },
  {
    id: 'sp_sun_off_4',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'sun-off-smart-energy',
    title: 'Seamless Path to Whole-Home Smart Energy',
    data: {
      title: 'Seamless Path to Whole-Home Smart Energy',
      slug: 'sun-off-smart-energy',
      pageSlug: 'sunpower',
      sectionKey: 'what_we_offer',
      badgeText: 'FUTURE-READY',
      icon: 'bolt',
      summary:
        'Go beyond basic solar-only charts. Pair your solar monitoring with SplitPhase Whole-Home Smart Energy to see HVAC, EV charging, battery flow, and circuit-level costs in one place.',
      order: 40,
    },
  },
  {
    id: 'sp_sun_intake_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'sunpower-intake',
    title: 'Connect With a Vetted Local Installation Partner',
    data: {
      title: 'Connect With a Vetted Local Installation Partner',
      slug: 'sunpower-intake',
      pageSlug: 'sunpower',
      sectionKey: 'intake',
      badgeText: 'FREE ASSESSMENT REQUEST',
      description:
        'Tell us a little about your SunPower system and location. We will follow up with your local monitoring and 3-year included cloud options and introduce you to a trusted local installation and maintenance partner.',
      order: 50,
      enabled: true,
    },
  },

  // =========================================================================
  // ABOUT PAGE SECTIONS & CARDS
  // =========================================================================
  {
    id: 'sp_about_hero',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'about-hero',
    title: 'Energy Clarity Owned By You, Backed By Local Pros',
    data: {
      title: 'Energy Clarity Owned By You, Backed By Local Pros',
      slug: 'about-hero',
      pageSlug: 'about',
      sectionKey: 'hero',
      badgeText: 'ABOUT SPLITPHASE',
      description:
        'SplitPhase builds whole-home smart energy software and partners with independent local installers so homeowners and property operators always keep free local access to their energy data alongside transparent, optional cloud services.',
      order: 10,
      enabled: true,
    },
  },
  {
    id: 'sp_about_pillars_sec',
    site_id: 'splitphase.io',
    collection: 'page_sections',
    slug: 'about-pillars',
    title: 'Our Principles',
    data: {
      title: 'Our Principles',
      slug: 'about-pillars',
      pageSlug: 'about',
      sectionKey: 'pillars',
      badgeText: 'HOW WE BUILD',
      description: 'Three commitments that guide every product decision and partner relationship.',
      order: 20,
      enabled: true,
    },
  },
  {
    id: 'sp_about_p1',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'about-pillar-ownership',
    title: 'Owner-Controlled Data',
    data: {
      title: 'Owner-Controlled Data',
      slug: 'about-pillar-ownership',
      pageSlug: 'about',
      sectionKey: 'pillars',
      badgeText: '01 · SOVEREIGNTY',
      summary:
        'When you invest in energy monitoring or solar hardware, your data should belong to you—never held hostage behind surprise monthly subscriptions.',
      order: 10,
    },
  },
  {
    id: 'sp_about_p2',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'about-pillar-partners',
    title: 'Local Partner Accountability',
    data: {
      title: 'Local Partner Accountability',
      slug: 'about-pillar-partners',
      pageSlug: 'about',
      sectionKey: 'pillars',
      badgeText: '02 · COMMUNITY',
      summary:
        'Big national energy corporations come and go. Independent local electrical and solar professionals live in your community and build their reputation on long-term service.',
      order: 20,
    },
  },
  {
    id: 'sp_about_p3',
    site_id: 'splitphase.io',
    collection: 'feature_cards',
    slug: 'about-pillar-pragmatic',
    title: 'Pragmatic, Standards-Driven Engineering',
    data: {
      title: 'Pragmatic, Standards-Driven Engineering',
      slug: 'about-pillar-pragmatic',
      pageSlug: 'about',
      sectionKey: 'pillars',
      badgeText: '03 · CRAFTSMANSHIP',
      summary:
        'We focus on accurate split-phase measurement, resilient software, and clear numbers that help homeowners and property operators make smarter decisions.',
      order: 30,
    },
  },

  // =========================================================================
  // FAQ ITEMS (qa_items)
  // =========================================================================
  {
    id: 'sp_qa_sun_1',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'sunpower-panels-keep-working',
    title: 'Will my SunPower panels stop producing power if I do not pay SunStrong?',
    data: {
      question: 'Will my SunPower panels stop producing power if I do not pay SunStrong?',
      slug: 'sunpower-panels-keep-working',
      answer:
        'No. Your solar panels and inverters continue generating electricity normally even if you decline SunStrong’s paid monitoring tier. The subscription only gates app features like historical production charts, panel-level telemetry, and analytics.',
      category: 'SunPower Customers',
      pageSlug: 'sunpower',
      featured: true,
      order: 10,
    },
  },
  {
    id: 'sp_qa_sun_2',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'sunpower-own-vs-lease',
    title: 'Does the SunStrong monitoring fee apply to leased systems or owned systems?',
    data: {
      question: 'Does the SunStrong monitoring fee apply to leased systems or owned systems?',
      slug: 'sunpower-own-vs-lease',
      answer:
        'SunStrong generally includes monitoring at no extra charge for active lease and Power Purchase Agreement (PPA) customers because SunStrong services those contracts. Homeowners who bought their systems outright via cash or a solar loan are the ones being placed on the freemium subscription (~$9.99/month or $99.99/year).',
      category: 'SunPower Customers',
      pageSlug: 'sunpower',
      featured: true,
      order: 20,
    },
  },
  {
    id: 'sp_qa_sun_3',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'sunpower-replace-panels',
    title: 'Do I have to replace my solar panels to stop paying monitoring fees?',
    data: {
      question: 'Do I have to replace my solar panels to stop paying monitoring fees?',
      slug: 'sunpower-replace-panels',
      answer:
        'No. Your existing panels stay right where they are. Our local installation partners evaluate your current monitoring setup and electrical panel to recommend the cleanest transition to free local LAN monitoring (plus 3 years of included optional cloud access) without unnecessary hardware replacement.',
      category: 'SunPower Customers',
      pageSlug: 'sunpower',
      featured: true,
      order: 30,
    },
  },
  {
    id: 'sp_qa_sun_4',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'sunpower-local-partner-role',
    title: 'What does a SplitPhase local installation & maintenance partner do?',
    data: {
      question: 'What does a SplitPhase local installation & maintenance partner do?',
      slug: 'sunpower-local-partner-role',
      answer:
        'Our local partners are licensed electrical and solar professionals in your area. They inspect your system’s health, install and configure your local monitoring and optional whole-home smart energy visibility, and serve as your ongoing local service contact for maintenance, batteries, or upgrades.',
      category: 'SunPower Customers',
      pageSlug: 'sunpower',
      featured: true,
      order: 40,
    },
  },
  {
    id: 'sp_qa_se_1',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'what-is-whole-home-smart-energy',
    title: 'What does SplitPhase Whole-Home Smart Energy monitor?',
    data: {
      question: 'What does SplitPhase Whole-Home Smart Energy monitor?',
      slug: 'what-is-whole-home-smart-energy',
      answer:
        'SplitPhase monitors both legs of your residential split-phase electrical service along with key circuits—such as HVAC, heat pumps, EV chargers, solar generation, battery storage, and sub-panels—so you have a complete picture of real-time power flow and historical cost.',
      category: 'Whole-Home Smart Energy',
      pageSlug: 'smart-energy',
      featured: true,
      order: 50,
    },
  },
  {
    id: 'sp_qa_se_wifi',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'home-wifi-lan-access',
    title: 'How do I view my energy data at home on my Wi-Fi?',
    data: {
      question: 'How do I view my energy data at home on my Wi-Fi?',
      slug: 'home-wifi-lan-access',
      answer:
        'Your installer plugs the small SplitPhase edge device directly into your home router. Whenever your phone, tablet, or computer is connected to your home Wi-Fi, simply open your web browser and go to splitphase-edge.local. You will immediately see live power flow and your full historical energy data—no monthly plan or cloud account required, free forever.',
      category: 'Whole-Home Smart Energy',
      pageSlug: 'smart-energy',
      featured: true,
      order: 55,
    },
  },
  {
    id: 'sp_qa_se_2',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'no-monthly-monitoring-fee',
    title: 'What does the one-time fee cover, and how does optional cloud pricing work?',
    data: {
      question: 'What does the one-time fee cover, and how does optional cloud pricing work?',
      slug: 'no-monthly-monitoring-fee',
      answer:
        'The one-time setup fee pays for your local installer visit, installation of the energy monitor and CT clamps in your electrical panel, the SplitPhase LAN device that plugs into your home router, and 3 years of SplitPhase Cloud access (for checking your system away from home and giving your local installer diagnostic support access). After 36 months, cloud access is strictly optional—if you find it useful, we charge a fair, transparent price designed to cover our operational expenses (undercutting legacy servicers). Even without cloud, your home Wi-Fi access at splitphase-edge.local and full history remain free forever.',
      category: 'Whole-Home Smart Energy',
      pageSlug: 'smart-energy',
      featured: true,
      order: 60,
    },
  },
  {
    id: 'sp_qa_an_1',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'usage-analysis-vs-third-party-billing',
    title: 'Does SplitPhase handle third-party utility billing for tenants?',
    data: {
      question: 'Does SplitPhase handle third-party utility billing for tenants?',
      slug: 'usage-analysis-vs-third-party-billing',
      answer:
        'No. In jurisdictions like California, third-party utility reselling and tenant utility billing are heavily restricted. Instead, SplitPhase provides accurate energy usage and cost analysis across shared-meter spaces so landlords and commercial operators can understand true electricity costs and appropriately set or adjust rental and lease prices.',
      category: 'Usage & Cost Analysis',
      pageSlug: 'smart-energy',
      featured: true,
      order: 70,
    },
  },
  {
    id: 'sp_qa_an_2',
    site_id: 'splitphase.io',
    collection: 'qa_items',
    slug: 'commercial-multi-tenant-use-cases',
    title: 'Can SplitPhase be used for commercial multi-tenant spaces or booths?',
    data: {
      question: 'Can SplitPhase be used for commercial multi-tenant spaces or booths?',
      slug: 'commercial-multi-tenant-use-cases',
      answer:
        'Yes. Commercial operators use SplitPhase usage and cost analysis across salon suites, retail booths, maker studios, shared workshops, and multi-tenant spaces—as well as residential properties with ADUs—to measure real energy impact per space and inform fair lease rates.',
      category: 'Usage & Cost Analysis',
      pageSlug: 'smart-energy',
      featured: true,
      order: 80,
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

  console.log(`✅ Seeded ${records.length} records for splitphase.io into local SlottD D1!`);
}

runSeed();
