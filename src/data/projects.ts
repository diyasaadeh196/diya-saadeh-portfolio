export type ProjectCategory =
  | "Business Systems"
  | "FinTech & Quant"
  | "Desktop"
  | "Web"
  | "Mobile & Tools";

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  kind: "screenshot" | "artwork";
}

export interface ArchitectureLayer {
  layer: string;
  components: string;
  details: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  secondaryCategories?: ProjectCategory[];
  tier: "flagship" | "featured";
  status: string;
  platforms: string[];
  metrics: { label: string; value: string }[];
  shortDescription: string;
  overview: string;
  problemSolved: string;
  techStack: string[];
  mainFeatures: string[];
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  technicalDecisions: string[];
  challengesAndDetails: string[];
  coverMedia: ProjectMedia;
  gallery: ProjectMedia[];
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
}

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Business Systems",
  "FinTech & Quant",
  "Desktop",
  "Web",
  "Mobile & Tools",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "unified-accounting-system",
    name: "Unified Accounting System",
    tagline: "Multi-Tenant White-Label SaaS Accounting, ERP & JoFotara E-Invoicing Platform",
    category: "Business Systems",
    secondaryCategories: ["Web", "Desktop"],
    tier: "flagship",
    status: "Enterprise SaaS · 4 Platforms",
    platforms: ["Web SaaS", "Super Admin", "Windows Desktop (Electron)", "Mobile (React Native)"],
    metrics: [
      { label: "Codebase Scale", value: "49,104 LOC" },
      { label: "Source Modules", value: "183 Files" },
      { label: "Client Surfaces", value: "4 Apps" },
      { label: "WCAG Themes", value: "12 (EN / AR)" },
    ],
    shortDescription:
      "Multi-tenant white-label accounting and ERP SaaS engineered with PostgreSQL FORCE RLS, NestJS + Fastify, Next.js 15, Ed25519-signed Electron desktop kits, and Jordan ISTD JoFotara UBL 2.1 e-invoicing.",
    overview:
      "Unified Accounting System is a full multi-tenant white-label SaaS platform built as a Turborepo monorepo across 9 packages. It enables isolated client organizations to manage double-entry accounting, sales/invoicing, purchases, cash & banking, receipt-backed expenses, inventory valuation, and financial statements across subdomain-routed Web workspaces, a hardened Electron Windows shell, and a React Native mobile companion—governed by a Super Admin Control Plane.",
    problemSolved:
      "Regional SMEs and accounting practices often struggle with fragmented desktop bookkeeping tools that lack strict multi-tenant data isolation, bilingual English/Arabic RTL support, verifiable audit trails, and native compliance with Jordan's ISTD JoFotara e-invoicing mandate.",
    techStack: [
      "TypeScript",
      "Next.js 15",
      "React 19",
      "NestJS 11",
      "Fastify 5",
      "PostgreSQL 16 (FORCE RLS)",
      "Drizzle ORM",
      "Electron 34",
      "React Native",
      "decimal.js",
      "Docker & Caddy",
      "Vitest & PGlite",
    ],
    mainFeatures: [
      "10 end-to-end business modules: Executive Dashboard, Sales & Credit Notes, Purchases, Core Accounting (COA & Double-Entry Journals), Cash & Banking, Expenses & Approvals, Inventory (Weighted-Average COGS), Financial Reports, People/RBAC, and Settings.",
      "3-layer global security pipeline (AuthGuard → SubscriptionGuard → RbacGuard) with cross-subdomain JWT enforcement, token family rotation, step-up re-authentication, and 7 built-in roles.",
      "Native Jordan ISTD JoFotara UBL 2.1 XML generator supporting all 3 taxpayer categories and credit notes, with AES-256-GCM encrypted credentials and DB triggers locking submitted invoices.",
      "Asymmetric Ed25519 white-label desktop provisioner generating signed tenant-launch configs, pure-TypeScript .ico icons, and PKZIP PowerShell installer kits for one shared Electron binary.",
      "Super Admin Control Plane for tenant provisioning, subscription lifecycle (Active → Grace → Read-Only → Suspended), seat caps, module entitlements, and live WCAG 2.2 AA theme customization.",
      "Full English (LTR) and Arabic (RTL) localization with 12 WCAG-validated palettes and branded A4 / 80mm thermal print layouts with embedded QR codes.",
    ],
    architectureSummary:
      "Centralized NestJS + Fastify REST API backed by a single PostgreSQL 16 database enforcing FORCE Row-Level Security via a non-superuser role and transaction-local tenant context, consumed by four client apps through shared typed packages.",
    architectureLayers: [
      {
        layer: "Client Surfaces",
        components: "apps/web (Next.js 15) · apps/admin · apps/desktop (Electron) · apps/mobile (RN)",
        details: "Wildcard tenant routing ({slug}.domain), pre-auth tenant branding, online-only hardened Electron shell, and single-store mobile workspace discovery.",
      },
      {
        layer: "Shared Domain & UI",
        components: "@accounting/core · @accounting/ui · @accounting/design-tokens · @accounting/api-client",
        details: "Exact decimal.js financial math, pure-TS .ico/PKZIP builders, 12 WCAG-guarded CSS-variable themes, and typed HTTP client.",
      },
      {
        layer: "Guarded API Core",
        components: "apps/api (NestJS 11 + Fastify 5 — 15 domain modules)",
        details: "AuthGuard, SubscriptionGuard, and RbacGuard enforcing JWT scope separation, module entitlements, and approval limits.",
      },
      {
        layer: "Data & Compliance Layer",
        components: "PostgreSQL 16 (FORCE RLS) · Drizzle ORM · S3 / MinIO · JoFotara UBL 2.1",
        details: "Composite (tenant_id, id) foreign keys, immutability triggers on posted journals, audit logs, and submitted e-invoices, plus AES-256-GCM secret encryption.",
      },
    ],
    technicalDecisions: [
      "Used PostgreSQL FORCE RLS with a NOBYPASSRLS role and transaction-scoped set_config('app.current_tenant_id') so tenant isolation is enforced inside the database engine itself.",
      "Eliminated IEEE-754 floating-point drift by standardizing all monetary calculations on decimal.js and PostgreSQL NUMERIC(19,4) / NUMERIC(20,8) columns.",
      "Designed an Ed25519 asymmetric desktop provisioning kit so a single compiled Electron binary can serve unlimited white-labeled client desktops without rebuilding per tenant.",
      "Integrated @electric-sql/pglite directly into Vitest to execute real PostgreSQL RLS policy and trigger tests without requiring Docker during CI.",
    ],
    challengesAndDetails: [
      "Enforcing legal immutability across posted accounting journals, audit trails, and JoFotara-submitted invoices required dual validation in NestJS services and PostgreSQL BEFORE UPDATE/DELETE triggers.",
      "Preventing cross-tenant session reuse across wildcard subdomains required matching the authenticated JWT tenant claim against the resolved host slug on every request.",
      "Maintaining WCAG 2.2 AA contrast while letting Super Admins customize tenant brand themes required a live contrast validator and protected semantic status tokens.",
    ],
    coverMedia: {
      src: "/images/projects/cover-accounting.png",
      alt: "Unified Accounting System cover",
      caption: "Double-entry ledger analytics, FORCE RLS isolation, and Ed25519 / JoFotara verification overview.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-accounting.png",
        alt: "Unified Accounting System overview",
        caption: "Double-entry ledger analytics, FORCE RLS isolation, and Ed25519 / JoFotara verification.",
        kind: "artwork",
      },
      {
        src: "/images/projects/accounting-suite.jpg",
        alt: "Unified Accounting System multi-platform overview",
        caption: "Multi-surface accounting suite illustration across Web, QR Invoicing, and Mobile Companion.",
        kind: "artwork",
      },
      {
        src: "/images/projects/accounting-security.jpg",
        alt: "Multi-tenant security and JoFotara e-invoicing visual",
        caption: "Multi-tenant security isolation, bilingual analytics, and JoFotara e-invoicing.",
        kind: "artwork",
      },
    ],
  },
  {
    slug: "clinic-os",
    name: "CLINIC OS v2.1",
    tagline: "Multi-Tenant White-Label Healthcare EHR & Clinical Operations Platform",
    category: "Business Systems",
    secondaryCategories: ["Web", "Desktop"],
    tier: "flagship",
    status: "v2.1 · Cross-Platform EHR",
    platforms: ["Web SPA", "Super Admin", "Windows Desktop (.exe Installer)", "Expo Mobile"],
    metrics: [
      { label: "Codebase Scale", value: "34,816 LOC" },
      { label: "Medicine Catalog", value: "300 Drugs" },
      { label: "RBAC Matrix", value: "10 Roles" },
      { label: "API Modules", value: "20 Routes" },
    ],
    shortDescription:
      "Schema-per-tenant clinic management & EHR system featuring PostgreSQL GiST double-booking prevention, a 300-entry Jordan medicine catalog with drug-allergy cross-reactivity blocking, and HIPAA/PDPL field encryption.",
    overview:
      "CLINIC OS v2.1 is a multi-tenant white-label Electronic Health Records (EHR) and clinic operations system covering the complete patient journey—from multi-branch appointment scheduling and waiting-room triage to SOAP clinical charting, e-prescribing, laboratory orders, multi-currency billing (including 3-decimal JOD), insurance claims, and stock ledgers. It ships with a Fastify v5 + Swagger OpenAPI backend, React 18 web app, packaged Windows Electron installer & portable .exe, and an Expo mobile companion.",
    problemSolved:
      "Multi-branch clinics require strict patient data isolation, zero double-booking concurrency bugs, bilingual Arabic/English clinical workflows, regional drug safety checks, and legally immutable signed medical records.",
    techStack: [
      "TypeScript",
      "React 18",
      "Vite",
      "Fastify 5",
      "PostgreSQL 16 (Schema-per-Tenant)",
      "Redis & Socket.IO",
      "TanStack Query",
      "Tailwind CSS",
      "Electron 33",
      "Expo / React Native",
      "i18next (EN/AR)",
      "Vitest",
    ],
    mainFeatures: [
      "Atomic double-booking prevention enforced at the database level via PostgreSQL EXCLUDE USING gist constraints on both doctor and room time ranges.",
      "Built-in 300-entry Jordan & Clinical Medicine Catalog across 10 therapeutic categories paired with a bilingual EN/AR drug-allergy cross-reactivity engine (blocking unsafe prescriptions with HTTP 422 unless explicitly overridden and audited).",
      "HIPAA/GDPR/PDPL-aligned privacy controls: AES-256-GCM field-level encryption for National IDs, private clinical notes, and MFA secrets, combined with tenant-salted HMAC-SHA256 blind indexes for encrypted duplicate search.",
      "Signed consultation immutability and append-only clinical addenda, stock movements, and audit logs enforced by PostgreSQL BEFORE UPDATE/DELETE triggers.",
      "10-role granular RBAC (50+ permissions) with branch-level scoping, server-side PII masking, RFC 6238 TOTP MFA, and rotating refresh tokens with family replay revocation.",
      "Multi-currency billing (2dp & 3dp JOD integer minor-unit math), zero-dependency PDF 1.4 invoice/report generator, Socket.IO real-time updates, and pre-built Windows NSIS & Portable .exe desktop distributions.",
    ],
    architectureSummary:
      "Schema-per-tenant PostgreSQL architecture (public control plane + isolated tenant_<slug> schemas via PgBouncer-safe SET LOCAL search_path), Fastify v5 API with OpenAPI 3.0.3 docs, Socket.IO tenant rooms, and semantic token-driven React/Electron/Expo clients.",
    architectureLayers: [
      {
        layer: "Web, Desktop & Mobile Clients",
        components: "apps/web (18 pages) · apps/desktop (Electron 33 NSIS/Portable) · apps/mobile (Expo 52)",
        details: "Tokenized Tailwind CSS (6 WCAG themes × Light/Dark), native thermal/A4 print spooler, biometrics, and conflict-aware offline sync.",
      },
      {
        layer: "Shared Clinical & Security Core",
        components: "@clinic-os/shared (300-drug catalog, ICD-10, allergy safety, WCAG, crypto, RBAC)",
        details: "Shared TypeScript domain logic ensuring client and server agree on WCAG validation, integer minor-unit currency, and allergy cross-reactivity rules.",
      },
      {
        layer: "Fastify API & Real-Time Engine",
        components: "apps/api (20 route modules, Swagger UI, Socket.IO, zero-dep PDF 1.4)",
        details: "Tenant-scoped WebSocket rooms, Zod validation, pluggable JoFotara QR & notification adapters, and server-side PII redaction.",
      },
      {
        layer: "Isolated Tenant Data Layer",
        components: "PostgreSQL 16 (btree_gist, pgcrypto, 7 tenant migrations) · Redis 7",
        details: "Validated schema-per-tenant isolation with GiST exclusion constraints and legal immutability triggers.",
      },
    ],
    technicalDecisions: [
      "Chose schema-per-tenant isolation with SET LOCAL search_path to stay compatible with PgBouncer transaction pooling while cleanly separating each clinic's ~30 relational tables.",
      "Implemented tenant-salted HMAC-SHA256 blind indexes alongside AES-256-GCM encryption so encrypted National IDs remain searchable for duplicate detection without exposing plaintext.",
      "Represented all currency amounts in integer minor units supporting both 2-decimal (USD/EUR/SAR) and 3-decimal (JOD fils) currencies accurately.",
      "Wrote a lightweight zero-dependency PDF 1.4 generator in Node.js to produce tenant-branded invoices and reports without headless-browser overhead.",
    ],
    challengesAndDetails: [
      "Preventing concurrent booking collisions under high clinic reception load was solved cleanly with PostgreSQL btree_gist range exclusion constraints instead of fragile application locks.",
      "Enforcing zero hardcoded colors across 18 pages and full English/Arabic i18n key parity was automated via dedicated Vitest audit suites.",
      "External notification channels (SMS/WhatsApp/SMTP) and JoFotara transport are abstracted behind pluggable adapters ready for live clinic gateway credentials.",
    ],
    coverMedia: {
      src: "/images/projects/cover-clinic.png",
      alt: "CLINIC OS v2.1 cover",
      caption: "Schema-per-tenant EHR, GiST no-collision scheduling, 300-drug formulary, and clinical allergy safety gate.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-clinic.png",
        alt: "CLINIC OS v2.1 overview",
        caption: "Schema-per-tenant EHR, GiST scheduling, 300-drug formulary, and clinical safety gate.",
        kind: "artwork",
      },
      {
        src: "/images/projects/clinic-cover.jpg",
        alt: "CLINIC OS v2.1 workflow guide cover",
        caption: "Multi-branch clinical reception and workspace workflow overview.",
        kind: "artwork",
      },
      {
        src: "/images/projects/clinic-journey.jpg",
        alt: "CLINIC OS 4-step patient journey visual",
        caption: "End-to-end clinical lifecycle: Check-in → Vitals → SOAP Consultation → Pharmacy.",
        kind: "artwork",
      },
    ],
  },
  {
    slug: "molotov-trading-bot",
    name: "Molotov Trading Bot",
    tagline: "Autonomous 6-Agent Binance Spot Trading Engine, Quant Suite & Terminal",
    category: "FinTech & Quant",
    secondaryCategories: ["Web", "Desktop"],
    tier: "flagship",
    status: "v5.2 · Autonomous Quant",
    platforms: ["React 19 Web Terminal", "Node.js Engine", "Telegram Daemon", "LAN Mobile Gateway", "Windows .exe"],
    metrics: [
      { label: "Automated Tests", value: "205 Cases" },
      { label: "Halal Spot Pairs", value: "50 Coins" },
      { label: "REST Endpoints", value: "35 Routes" },
      { label: "Quant Modules", value: "6 Agents + 14 Adaptive" },
    ],
    shortDescription:
      "Full-stack TypeScript autonomous Binance Spot trading system built around a transparent 6-agent pipeline (SCAN → CHECK → SIZE → EXEC → LOG → EQUITY), 14-module Adaptive Quant Engine, faithful zero-divergence backtester, and Telegram/Mobile remote ops.",
    overview:
      "Molotov Trading Bot is an institutional-style autonomous cryptocurrency spot trading engine and real-time glassmorphic web/desktop terminal. Operating strictly on Shariah-compliant Binance Spot markets (zero leverage, zero shorting), it streams live multiplex WebSocket data across 50 vetted pairs, evaluates setups through six decoupled agents and a 14-module Adaptive Spot Quant Architecture, enforces strict drawdown and macro risk gates, persists every decision in crash-safe SQLite WAL, and exposes remote control via a Telegram bot daemon and authenticated Wi-Fi Mobile Gateway.",
    problemSolved:
      "Retail crypto bots often act as opaque black boxes with divergent backtest scripts, weak risk controls, and poor crash recovery. Molotov enforces a 'Log-First' transparent state machine where every scan, rejection, sizing decision, and trade is audited, replayed faithfully in backtests, and protected by multi-layer kill switches.",
    techStack: [
      "TypeScript 5.7",
      "React 19",
      "Vite 8",
      "Tailwind CSS v4",
      "Express & WebSockets",
      "SQLite (WAL / better-sqlite3)",
      "Zod 4",
      "Binance Spot REST & WS",
      "Telegram Bot API",
      "C# Windows Launcher",
      "Node Test Runner",
    ],
    mainFeatures: [
      "Log-First 6-Agent Pipeline (Scanner → RiskCheck → Sizer → Executor → Logger → Equity) visualized live on an animated SVG LiveFlowCanvas alongside a 7-agent status sidebar and Trade Inspector.",
      "14-module Molotov Adaptive Spot V1 architecture combining 1H regime detection, 15M/5M mathematical S/R breakout/pullback/range playbooks, Bearish Capital Shield, and a standalone Aggressive Spot Grid Engine.",
      "Zero-divergence faithful backtesting harness that injects a MockBinanceSpotClient directly into the real production agents, paired with chronological walk-forward validation and seeded Monte Carlo bootstrap CIs.",
      "Institutional safety controls: startup exchange balance reconciliation, atomic slot mutex locks, daily drawdown kill-switch, BTC macro shock guard, negative-expectancy strategy gate, and 1-click PANIC Sell-All.",
      "Remote operations via an autonomous Telegram polling daemon (BotFather slash commands + live alerts) and an authenticated LAN/Wi-Fi Mobile Gateway proxying REST & WebSockets.",
      "Compiled C# Windows desktop launcher and Win32 anti-sleep daemon for reliable overnight monitoring, plus CSV/Excel ledger exports with formula-injection neutralization.",
    ],
    architectureSummary:
      "Strict TypeScript npm-workspaces monorepo (client, server, packages/shared) with CI-verified contract synchronization, loopback-bound Express/WS server secured by SQLite-persisted session tokens, and SQLite WAL persistence across 9 relational tables.",
    architectureLayers: [
      {
        layer: "Terminal & Remote Surfaces",
        components: "React 19 Terminal · Telegram Daemon · LAN Mobile Gateway (:8080) · C# .exe Launcher",
        details: "LiveFlowCanvas pipeline visualization, Adaptive & Precision V2 dashboards, Decision Ledger, and authenticated mobile remote control.",
      },
      {
        layer: "6-Agent & Adaptive Core",
        components: "Scanner · RiskCheck · Sizer · Executor · Logger · Equity + 14 Adaptive Quant Modules",
        details: "Multi-timeframe indicators (EMA, RSI, MACD, VWAP, Keltner Squeeze, ADX, SuperTrend, OBI) and regime-aware spot strategy selection.",
      },
      {
        layer: "Exchange, Validation & Security",
        components: "BinanceSpotClient (HMAC-SHA256 + Multiplex WS) · Faithful Replay Backtester · Zod",
        details: "In-memory 250-bar ring buffers, clock-drift sync, rate-limit tracking, 64-char session token auth, and contract-sync CI checks.",
      },
      {
        layer: "Crash-Safe Persistence",
        components: "better-sqlite3 (WAL, synchronous=FULL — 9 tables) + Historical Kline Cache",
        details: "Stores decision_ledger, trades, session_metrics, equity_curve, active_positions, sr_clusters, and portfolio_risk_ledger.",
      },
    ],
    technicalDecisions: [
      "Reused the exact production agent classes inside the backtest engine via a MockBinanceSpotClient to eliminate live-vs-backtest implementation drift.",
      "Hardened the local server with loopback binding (127.0.0.1), persisted 64-character session tokens on REST & WebSocket upgrades, execFile (zero shell injection), and CSV cell escaping.",
      "Built rigorous Monte Carlo and walk-forward evaluation tooling to validate higher-timeframe spot strategies against realistic 0.2% round-trip exchange fees before any live deployment.",
      "Enforced byte-identical shared TypeScript contracts across client, server, and packages/shared through an automated CI check.",
    ],
    challengesAndDetails: [
      "Preventing duplicate position opens during concurrent WebSocket ticks required atomic slot mutex reservations (reservedSlots) and startup exchange balance reconciliation.",
      "1-minute spot scalping tests showed fee drag outpacing raw edge, directly motivating the engineering of the higher-timeframe SWING_15M, LONG_DEALS, and 14-module Adaptive Spot V1 engines.",
      "Overnight desktop sessions on Windows required a lightweight native C# SetThreadExecutionState utility so Windows sleep modes wouldn't drop live WebSocket feeds.",
    ],
    coverMedia: {
      src: "/images/projects/cover-molotov.png",
      alt: "Molotov Trading Bot 6-agent pipeline cover",
      caption: "6-Agent Spot state machine (SCAN → CHECK → SIZE → EXEC → LOG → EQUITY) and Adaptive Quant V1 engine.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-molotov.png",
        alt: "Molotov Trading Bot 6-agent pipeline overview",
        caption: "6-Agent autonomous pipeline across 50 Halal Binance Spot pairs with 205 automated tests.",
        kind: "artwork",
      },
      {
        src: "/images/projects/molotov-emblem.png",
        alt: "Molotov Trading Bot emblem",
        caption: "Neon Matrix Crypto Emblem used as the terminal visual backdrop.",
        kind: "artwork",
      },
      {
        src: "/images/projects/molotov-logo.png",
        alt: "Molotov official icon mark",
        caption: "Application header and desktop launcher brand mark.",
        kind: "artwork",
      },
    ],
  },
  {
    slug: "harmony-taskbar",
    name: "Harmony Taskbar",
    tagline: "Native Rust & Direct2D Windows 11 Desktop Shell & Productivity Suite",
    category: "Desktop",
    tier: "flagship",
    status: "v1.0 · Native Windows",
    platforms: ["Windows 11 Native (x64 / ARM64)"],
    metrics: [
      { label: "Rust Codebase", value: "66,326 LOC" },
      { label: "Static Binary", value: "4.59 MB" },
      { label: "Languages", value: "40 + RTL" },
      { label: "Workspace Crates", value: "6 Crates" },
    ],
    shortDescription:
      "Privacy-first native Rust desktop shell for Windows 11 rendered with GPU-composited Direct2D & DirectComposition glass—featuring floating taskbar islands, Quick Settings, DPAPI-encrypted clipboard vault with OCR, AI coding-agent monitors, and an offline Islamic Center.",
    overview:
      "Harmony Taskbar is a native Windows 11 desktop shell and productivity utility compiled into a single zero-dependency 4.59 MB Rust executable. Built on a 6-crate Cargo workspace using Direct2D, DirectComposition, and Win32/WinRT APIs, it delivers floating frosted-glass taskbar islands, a context-adaptive Smart Pill, native Quick Settings, DPAPI-encrypted clipboard history with OCR and QR generation, live hardware telemetry, AI coding-agent tracking, and an offline Harmony Islamic Center with full English and Arabic RTL support.",
    problemSolved:
      "Modern desktop shell replacements are often resource-heavy Electron apps or rely on cloud services for personal utilities like clipboard history, hardware monitoring, and prayer times. Harmony delivers GPU-composited native performance, crash-safe taskbar restoration, and 100% offline privacy.",
    techStack: [
      "Rust (Edition 2021)",
      "Direct2D & DirectComposition",
      "DirectWrite (RTL)",
      "Win32 & WinRT APIs",
      "Windows DPAPI",
      "WinRT Media OCR",
      "WinHTTP",
      "GitHub Actions CI",
    ],
    mainFeatures: [
      "Floating DesktopAcrylicBackdrop frosted-glass taskbar islands with live CPU/RAM/Disk rings, weather/Hijri clock, 2FA Smart Pill, multi-monitor support, DWM live previews, virtual desktops, safe --try preview mode, and a detached crash-recovery watchdog.",
      "Native Quick Settings flyout with Wi-Fi, Bluetooth, per-app volume mixer, brightness, power plans, Night Light, color picker, screenshot capture, and focus timer.",
      "Windows DPAPI-encrypted clipboard vault (CryptProtectData) with instant search, pinned items, auto-skipping API keys/secrets, WinRT image OCR, and QR code generation.",
      "Offline Harmony Islamic Center: 772-LOC astronomical prayer engine (8 calculation methods including Jordan Awqaf & Umm al-Qura), 6-category verified Athkar library, Ramadan Center (Hijri calendar & 604-page Quran tracker), and vector Direct2D Qibla compass.",
      "Built-in developer & AI coding-agent monitor (tracking Copilot, OpenCode, and T3 Code states/usage) and live hardware telemetry.",
      "40 built-in language catalogs with full Arabic RTL coordinate mirroring, Windows High-Contrast accessibility fallback, and an offscreen Direct2D --render CLI for automated visual verification.",
    ],
    architectureSummary:
      "Six-crate Cargo workspace cleanly separating geometry/tokens (harmony-shapes), spring physics (harmony-motion), Direct2D/DirectComposition rendering (harmony-compose), OS-independent domain logic (harmony-core), Win32/WinRT platform wrappers (harmony-platform), and the event loop/views (harmony-shell).",
    architectureLayers: [
      {
        layer: "Rendering & Motion",
        components: "harmony-shapes · harmony-motion · harmony-compose",
        details: "Direct2D painter, GPU DirectComposition visual tree, SDF nine-grid shadows, diagonal cyan-purple rim lighting, and spring physics.",
      },
      {
        layer: "Pure Domain Core",
        components: "harmony-core (55 files, 17,477 LOC)",
        details: "Astronomical prayer engine, Athkar, Ramadan, Qibla great-circle math, calendars, AI agent parsers, and 40 compressed localization catalogs.",
      },
      {
        layer: "Native Windows Platform",
        components: "harmony-platform (44 files, 13,938 LOC)",
        details: "Win32 taskbar interop, DPAPI vault, WinRT OCR, CoreAudio mixer, DXGI/GPU/CPU readouts, and raw WinHTTP HTTPS client.",
      },
      {
        layer: "Shell & Safety Watchdog",
        components: "harmony-shell (40 files, 31,305 LOC — 14 glass views)",
        details: "Single-threaded Win32 event loop, detached recovery watchdog, panic hook restoration, UI Automation, and offscreen --render verifier.",
      },
    ],
    technicalDecisions: [
      "Compiled with static MSVC CRT (+crt-static), fat LTO, size optimization, and stripped symbols to ship a single standalone 4.59 MB binary with zero vcruntime140.dll dependency.",
      "Encoded glass geometry in a DirectComposition CompositionPropertySet so backdrop blur, tint, diagonal rim, and SDF shadows animate on the GPU compositor in lockstep without frame lag.",
      "Used a detached watchdog process and panic hook so the native Windows taskbar is always restored safely if the shell exits unexpectedly.",
      "Built an offscreen Direct2D renderer (--render) to produce reproducible English and Arabic RTL UI captures and automatically catch text overflows.",
    ],
    challengesAndDetails: [
      "Implementing authentic Arabic RTL layout mirroring inside a raw Direct2D coordinate painter required systematic coordinate flipping (Painter::mirror) while preserving directional media/clock semantics.",
      "Computing accurate offline prayer times across high latitudes and 8 regional conventions required Julian Date, solar declination, equation-of-time, and hour-angle math validated with unit tests.",
      "Coordinating native Win32 taskbar suppression safely across multi-monitor setups and DPI switches required a detached watchdog recovery architecture.",
    ],
    coverMedia: {
      src: "/images/projects/cover-harmony.png",
      alt: "Harmony Taskbar floating glass islands and feature flyouts",
      caption: "Floating Harmony Taskbar with Quick Settings, DPAPI Clipboard Vault, and Offline Islamic Center.",
      kind: "screenshot",
    },
    gallery: [
      {
        src: "/images/projects/cover-harmony.png",
        alt: "Harmony Taskbar full desktop showcase",
        caption: "Floating Harmony Taskbar with Quick Settings, DPAPI Clipboard Vault, and Offline Islamic Center.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-bar.png",
        alt: "Harmony floating taskbar strip",
        caption: "Floating frosted-glass taskbar islands: AI agent status, CPU sparkline, RAM, Weather/Hijri clock, 2FA Smart Pill, App Dock, and Disk gauge.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-quick.png",
        alt: "Harmony Quick Settings panel",
        caption: "Native Quick Settings flyout with Wi-Fi, Bluetooth, audio/brightness sliders, Night Light, Screenshot, and Color Picker.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-clips.png",
        alt: "Harmony DPAPI Clipboard Vault",
        caption: "DPAPI-encrypted clipboard vault with instant search, pinned items, image previews, OCR, and QR generation.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-islamic.png",
        alt: "Harmony Islamic Center English UI",
        caption: "Offline Harmony Islamic Center with astronomical Prayer Times, countdown ring, and procedural Rub el Hizb geometry.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-islamic-ar.png",
        alt: "Harmony Islamic Center Arabic RTL UI",
        caption: "Full Arabic RTL layout mirroring rendered natively in Direct2D.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/harmony-home.png",
        alt: "Harmony Home Panel UI",
        caption: "Harmony Home panel combining media controls, focus timer, encrypted stash, and dual Gregorian/Hijri calendar.",
        kind: "screenshot",
      },
    ],
    liveDemoUrl: "https://github.com/diyasaadeh196/harmony-taskbar/releases/latest",
    sourceCodeUrl: "https://github.com/diyasaadeh196/harmony-taskbar",
  },
  {
    slug: "crypto-spot-terminal",
    name: "Crypto Spot Terminal (MTCS)",
    tagline: "9-Tab Real-Time Crypto Market Analytics, DBSCAN S/R & 7-Day GBM Forecasting Terminal",
    category: "FinTech & Quant",
    secondaryCategories: ["Web"],
    tier: "featured",
    status: "v2.0 · Python Analytics",
    platforms: ["Python Web App (Plotly Dash)", "CLI Tool"],
    metrics: [
      { label: "Dashboard Tabs", value: "9 Views" },
      { label: "Automated Tests", value: "104 Tests" },
      { label: "Halal Assets", value: "15 Coins" },
      { label: "Local Cache", value: "SQLite + WS" },
    ],
    shortDescription:
      "Full-scale Python 3.13 + Plotly Dash + TradingView Lightweight Charts trading intelligence terminal featuring DBSCAN ML-clustered S/R zones, look-ahead-free vectorbt backtesting, 7-day GBM forecasting, macro news guards, and live English/Arabic RTL switching.",
    overview:
      "Crypto Spot Terminal (MTCS Engine) is a Shariah-compliant, strictly Spot-only read-only market intelligence platform. Streaming live Binance Spot OHLCV candles via ccxt.pro WebSockets and a self-healing SQLite cache, it computes multi-timeframe indicators, clusters Support/Resistance zones with scikit-learn DBSCAN, scores trade setups from -100 to +100, generates 3-tranche split limit entry & fixed-fractional sizing plans, models 7-day price probabilities with Geometric Brownian Motion (GBM), and dispatches SMS/Telegram/Desktop alerts.",
    problemSolved:
      "Crypto spot traders often juggle disconnected charting sites, spreadsheets for position sizing, unreliable indicators that repaint across timeframes, and unvetted news noise. MTCS unifies screening, risk math, ML-clustered key levels, and macro event guards in one self-hosted terminal.",
    techStack: [
      "Python 3.13",
      "Plotly Dash 4",
      "TradingView Lightweight Charts",
      "ccxt & ccxt.pro",
      "pandas & pandas-ta",
      "scikit-learn (DBSCAN)",
      "vectorbt",
      "SQLAlchemy (SQLite)",
      "Pydantic 2",
      "pytest",
    ],
    mainFeatures: [
      "9 interactive terminal tabs: Live Terminal, Market Radar (15 Halal coins), Signal Log (Grade A JSON journal), 7-Day GBM Prediction Engine, Backtest Lab (vectorbt), News & Macro Events, Alerts & SMS, Halal Guide, and Strategy Settings.",
      "Zero-flicker hybrid charting combining direct browser WebSockets to Binance kline streams with Dash-computed EMA/BB/VWAP/S&R/RSI/MACD overlays and clean Trade-Setup mode.",
      "Scale-independent scikit-learn DBSCAN clustering of fractal swing pivots to identify high-confluence Support/Resistance zones scored by touches, recency, and volume.",
      "Look-ahead-bias-free multi-timeframe vectorized backtesting (explicitly shifting HTF bars via .shift(1) before reindexing to LTF) with Win Rate, Profit Factor, Sharpe, and Max Drawdown metrics.",
      "Capital Defense risk engine enforcing hard 5% risk caps, ATR > 15% volatility rejection, portfolio exposure limits, and scheduled macro event danger-window warnings (CoinTelegraph/CoinDesk RSS + events calendar).",
      "Live English LTR / Arabic RTL DOM MutationObserver toggle switching the full Dash interface without page reload.",
    ],
    architectureSummary:
      "Background asyncio DataFeed hydrates a local SQLAlchemy SQLite cache with auto-healing gap detection, feeding modular indicator, strategy, backtest, forecasting, and 9-tab Dash presentation layers.",
    architectureLayers: [
      {
        layer: "Interactive Terminal UI",
        components: "dashboard/app.py (9 tabs) · TradingView LWC · assets/chart_engine.js · i18n.js",
        details: "Clientside Binance WebSocket candle updates, multi-fiat conversion (USDT/USD/EUR/GBP/AED/SAR/TRY), and live EN/AR RTL switching.",
      },
      {
        layer: "Indicators & ML Analytics",
        components: "indicators/* · DBSCAN S/R · strategy/scorer.py · data/price_predictor.py",
        details: "6-pillar -100 to +100 confluence scoring, DBSCAN key-level clustering, and 7-day GBM volatility + drift probability bands.",
      },
      {
        layer: "Backtesting & Risk Guards",
        components: "backtest/vectorized_engine.py (vectorbt) · strategy/position_sizing.py · risk_manager.py",
        details: "Zero-lookahead HTF alignment, worst-case R:R guards, fixed-fractional sizing, and news danger-window protection.",
      },
      {
        layer: "Data Ingestion & Alerts",
        components: "data/feed.py (ccxt.pro) · SQLite candles.db · CoinTelegraph/CoinDesk RSS · Twilio/Telegram/Plyer",
        details: "Self-healing candle gap detector, persistent Grade A signal log, and 5-minute background alert scanner.",
      },
    ],
    technicalDecisions: [
      "Explicitly shifted higher-timeframe DataFrames forward by 1 closed bar before aligning with lower timeframes in vectorbt to guarantee zero look-ahead repainting.",
      "Built a self-healing gap detector inspecting timestamp deltas and staleness to repair broken WebSocket windows from REST automatically.",
      "Connected TradingView Lightweight Charts directly from the browser to Binance public WebSockets so live price ticks update smoothly without re-rendering Dash figures.",
    ],
    challengesAndDetails: [
      "Preventing Dash callbacks from recreating chart instances on every tick required moving live candle updates into a dedicated clientside JS engine while keeping indicator math in Python.",
      "Normalizing DBSCAN epsilon relative to asset price allowed identical S/R zone detection logic to work accurately across both high-priced BTC and sub-$1 altcoins.",
    ],
    coverMedia: {
      src: "/images/projects/cover-crypto-terminal.png",
      alt: "Crypto Spot Terminal MTCS cover",
      caption: "DBSCAN Support/Resistance bands, TradingView WebSocket charting, and 7-day GBM probability forecasting.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/crypto-terminal-2.jpg",
        alt: "Crypto Spot Terminal Live Chart",
        caption: "Live Technical Terminal showing BTC/USDT candlesticks, EMAs, RSI/MACD, and position sizing.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/crypto-terminal-7.jpg",
        alt: "7-Day GBM Prediction Engine",
        caption: "7-Day Price Prediction & 15-Coin Possibility Matrix powered by Geometric Brownian Motion.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/crypto-terminal-1.jpg",
        alt: "Halal Crypto Market Radar",
        caption: "Multi-asset Market Radar screener across 15 vetted Halal spot cryptocurrencies.",
        kind: "screenshot",
      },
      {
        src: "/images/projects/crypto-terminal-3.jpg",
        alt: "Strategy Profile & Risk Settings",
        caption: "Strategy profile switcher, 3-tranche split-entry controls, and risk management settings.",
        kind: "screenshot",
      },
    ],
  },
  {
    slug: "techzone",
    name: "TechZone",
    tagline: "Full-Stack Bilingual E-Commerce Storefront & Retail ERP Dashboard",
    category: "Web",
    secondaryCategories: ["Business Systems"],
    tier: "featured",
    status: "Full-Stack · B2C + ERP",
    platforms: ["Next.js 15 Full-Stack Web App"],
    metrics: [
      { label: "Codebase Scale", value: "24,145 LOC" },
      { label: "Prisma Models", value: "25 Models" },
      { label: "Admin Pages", value: "31 Pages" },
      { label: "API Routes", value: "40 Routes" },
    ],
    shortDescription:
      "Bilingual English/Arabic RTL electronics e-commerce storefront and multi-role ERP admin platform built with Next.js 15, React 19, Prisma 6, PostgreSQL full-text search, Stripe/COD checkout, and 31 admin management views.",
    overview:
      "TechZone is a comprehensive electronics and tech accessories e-commerce platform localized for the Jordanian market (JOD). Going far beyond a standard shopping cart, it pairs a customer-facing storefront—complete with faceted search, side-by-side 4-product comparison, wishlist, verification, coupons, and Stripe/COD checkout—with a 31-page Admin ERP covering CSV bulk catalog import/export, suppliers, purchase orders, stock alerts, employees, revenue charts, and live database-driven storefront theming.",
    problemSolved:
      "Regional electronics retailers often stitch together separate storefronts, inventory spreadsheets, and supplier trackers. TechZone unifies B2C bilingual shopping and back-office retail operations on one transactional PostgreSQL database.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL (tsvector)",
      "Prisma 6",
      "NextAuth v5",
      "Stripe & Webhooks",
      "Resend & React Email",
      "Tailwind CSS & Radix UI",
      "Recharts",
      "Playwright E2E",
    ],
    mainFeatures: [
      "Multi-layer PostgreSQL full-text search (to_tsvector/to_tsquery) spanning English/Arabic product names, SKUs, descriptions, variant names, and technical spec values with parallel live facet calculation.",
      "Side-by-side comparison table (up to 4 products with unified specification rows), persistent wishlist, product reviews, dynamic promo banners, and full English/Arabic RTL switching.",
      "Dual-mode transactional checkout: Cash on Delivery (COD) and Stripe Checkout Sessions with webhook signature verification, coupon validation, atomic inventory decrements, and non-blocking React Email confirmations.",
      "31-page multi-role Admin ERP (CUSTOMER, EMPLOYEE, ADMIN, SUPER_ADMIN) covering products with flexible CSV bulk import/export, hierarchical categories, brands, suppliers, purchase orders, low-stock alerts, employees, and 6-month analytics reports.",
      "Database-driven live storefront theme engine allowing admins to switch the entire storefront between 4 curated dark themes server-side without hydration flicker.",
    ],
    architectureSummary:
      "Next.js 15 App Router monolith separating (storefront) routes, /admin ERP routes, and 40 REST Route Handlers protected by NextAuth v5 JWT/RBAC middleware over a 25-model Prisma/PostgreSQL schema.",
    architectureLayers: [
      {
        layer: "Storefront & Admin UI",
        components: "10 Storefront Pages · 31 Admin ERP Pages · 39 Radix/shadcn UI Primitives",
        details: "Bilingual EN/AR RTL layout, Recharts revenue visualizations, side-by-side spec comparator, and server-injected DB themes.",
      },
      {
        layer: "API & Auth Middleware",
        components: "40 Next.js Route Handlers · src/middleware.ts · NextAuth v5 · Zod",
        details: "Role-gated API/page protection, bcrypt credential auth, 15-min email/phone verification codes, and self-contained validated uploads.",
      },
      {
        layer: "Transactional & Search Layer",
        components: "Prisma 6 ($transaction) · PostgreSQL GIN tsvector · Stripe · Resend",
        details: "Atomic order creation + stock decrement + coupon redemption, plus non-blocking setImmediate email dispatch.",
      },
    ],
    technicalDecisions: [
      "Combined PostgreSQL tsvector full-text search with relational joins on ProductVariant and ProductSpec so queries like '256GB' or 'AMOLED' match accurately alongside live facets.",
      "Attached the database-selected storefront theme class on <body> in Server RootLayout so next-themes never clobbers the admin-configured brand theme during hydration.",
      "Wrapped order creation, stock decrement, cart clearing, and coupon updates inside prisma.$transaction while dispatching Resend confirmation emails asynchronously outside the lock.",
    ],
    challengesAndDetails: [
      "Handling real-world catalog onboarding required building a flexible-header CSV bulk importer/exporter tested against a 100-product seed dataset.",
      "Stripe and Resend integrations are fully wired with webhook verification and React Email templates alongside full local COD checkout.",
    ],
    coverMedia: {
      src: "/images/projects/cover-techzone.png",
      alt: "TechZone B2C storefront and Admin ERP cover",
      caption: "Bilingual electronics storefront, PostgreSQL tsvector search, and 31-page Admin ERP.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-techzone.png",
        alt: "TechZone storefront & ERP overview",
        caption: "Bilingual storefront, 25 Prisma models, and 31-page Admin ERP.",
        kind: "artwork",
      },
      {
        src: "/images/projects/techzone-hero.jpg",
        alt: "TechZone storefront hero banner",
        caption: "Primary dark-mode desktop setup hero banner from TechZone's storefront.",
        kind: "artwork",
      },
    ],
  },
  {
    slug: "crafts",
    name: "Crafts — Empowering Crafters",
    tagline: "Native Android Social Commerce & Showcase App for Artisans & Skilled Trades",
    category: "Mobile & Tools",
    tier: "featured",
    status: "v2.1 · Android 15",
    platforms: ["Native Android (Kotlin · SDK 23–35)"],
    metrics: [
      { label: "Kotlin Source", value: "88 Files (7.5k LOC)" },
      { label: "Android Target", value: "Android 15 (SDK 35)" },
      { label: "UI Components", value: "16 Activities · 6 Frags" },
      { label: "Built APK", value: "14.8 MB Verified" },
    ],
    shortDescription:
      "Graduation project modernized to Kotlin 2.0.21, Gradle 8.13, Android 15 (SDK 35), and 100% ViewBinding—connecting carpenters, electricians, plumbers, smiths, and artisans with real-time feeds, WebP image compression, and 1-to-1 Firebase chat.",
    overview:
      "Crafts — Empowering Crafters (com.dimo.crafts) is a native Android social commerce and showcase platform built as a university graduation project and modernized to Android 15 (SDK 35). It empowers skilled tradespeople and handmade artisans to showcase work through paginated photo/text/video feeds, build follower networks, search crafters live, and message clients directly in real time via Firebase.",
    problemSolved:
      "Local artisans and independent skilled tradespeople often lack an accessible mobile-first showcase tailored to visual portfolios and direct client messaging. Crafts provides fast WebP media publishing, live discovery, and instant chat in a lightweight native Android app.",
    techStack: [
      "Kotlin 2.0.21",
      "Android SDK 35",
      "ViewBinding",
      "Firebase Auth & Google Sign-In",
      "Firebase Realtime Database",
      "Firebase Cloud Storage & FCM",
      "Kotlin Coroutines",
      "Glide & Material Design",
      "Retrofit 2",
      "SQLite",
    ],
    mainFeatures: [
      "Complete authentication & onboarding with Email/Password, Google Sign-In, password reset, profile bio/trade setup, and real-time account moderation checks.",
      "4-tab ViewPager + BottomNavigation experience (Home Discovery Feed, Following Feed, Messages Inbox, Settings) with Facebook Shimmer loading states and SwipeRefreshLayout.",
      "Custom Coroutine-based WebP image compression pipeline enforcing resolution, quality, and byte-size budgets (1080×1080 / 250 KB for posts; 400×400 / 60 KB for avatars).",
      "Real-time 1-to-1 direct messaging backed by Firebase Realtime Database ChildEventListener, live Seen/Last Seen receipts, and targeted FCM push notifications.",
      "Pinch-to-zoom full-screen media viewer with AndroidX Palette dynamic tinting, Scoped Storage MediaStore gallery export, FileProvider sharing, and runtime Light/Dark workshop themes.",
    ],
    architectureSummary:
      "Native Android Activity/Fragment + 12 RecyclerView Adapters + 100% ViewBinding architecture backed by Firebase Auth, Realtime Database, Cloud Storage, FCM, and local SQLite/SharedPreferences state.",
    architectureLayers: [
      {
        layer: "UI & Interaction Layer",
        components: "16 Activities · 6 Fragments · 12 Adapters · 36 XML Layouts (Light & Dark)",
        details: "Shared-element avatar transitions, ZoomageView pinch zoom, Shimmer skeletons, and custom adaptive launcher icons (mdpi–xxxhdpi).",
      },
      {
        layer: "Media & Async Pipeline",
        components: "Kotlin Coroutines · Custom WebP Compressor · Glide 4.16 · MediaStore",
        details: "On-device WebP compression before Firebase Storage upload plus Scoped Storage compliant image downloads.",
      },
      {
        layer: "Real-Time Backend & Local Cache",
        components: "Firebase BOM 33.7 (Auth, RTDB, Storage, FCM, Crashlytics) · SQLite",
        details: "Real-time post likes, threaded comments, follower graph, chat seen receipts, and local preference/message caching.",
      },
    ],
    technicalDecisions: [
      "Migrated the entire codebase from legacy Android API 30 / Kotlin 1.4 / deprecated synthetic view extensions to Kotlin 2.0.21, Gradle 8.13, AGP 8.12, and 100% ViewBinding.",
      "Resolved Android 12+ PendingIntent immutability requirements, Scoped Storage MediaStore downloads, FileProvider image sharing, and RecyclerView background-thread mutation bugs.",
      "Added a constraint-driven WebP compressor using Kotlin Coroutines to keep uploads crisp while dramatically reducing Firebase Storage bandwidth.",
    ],
    challengesAndDetails: [
      "Upgrading a multi-activity Android app across five SDK generations (API 30 → API 35) required auditing all broadcast/notification PendingIntents, permissions, and Gradle/Firebase BOM alignments.",
      "Built collaboratively at Tafila Technical University alongside a complete 4-page case study brochure and verified 14.8 MB SDK 35 APK.",
    ],
    coverMedia: {
      src: "/images/projects/cover-crafts.png",
      alt: "Crafts Empowering Crafters cover",
      caption: "Native Android 15 (Kotlin 2.0) dark workshop UI and Firebase Realtime architecture.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-crafts.png",
        alt: "Crafts overview cover",
        caption: "Native Android 15 dark workshop UI and Firebase Realtime Suite.",
        kind: "artwork",
      },
      {
        src: "/images/projects/crafts-showcase.jpg",
        alt: "Crafts artisan workshop showcase",
        caption: "Featured craft photography from the Crafts case study brochure.",
        kind: "artwork",
      },
      {
        src: "/images/projects/crafts-screen.jpg",
        alt: "Crafts mobile presentation visual",
        caption: "Mobile presentation visual from the Crafts graduation project.",
        kind: "artwork",
      },
    ],
  },
  {
    slug: "tape-major",
    name: "Tape Major",
    tagline: "Precision Edge-Banding Roll Length & Weight Calculator (Offline PWA + Capacitor Android)",
    category: "Mobile & Tools",
    tier: "featured",
    status: "v1.0 · PWA + Android",
    platforms: ["Offline PWA", "Android APK (Capacitor 8.5)"],
    metrics: [
      { label: "Framework Overhead", value: "0 KB (Vanilla)" },
      { label: "Offline Support", value: "Service Worker" },
      { label: "Android SDK", value: "SDK 35 APK" },
      { label: "Localization", value: "EN / AR (RTL)" },
    ],
    shortDescription:
      "Zero-dependency precision roll length, wrap-count, cross-sectional area, and weight calculator engineered for real carpentry workshops—featuring a live proportional SVG cross-section visualizer, bilingual EN/AR RTL UI, offline PWA caching, and a Capacitor Android APK.",
    overview:
      "Tape Major is a practical, zero-dependency engineering utility built for Eiad Saadeh Carpentry to estimate remaining meters of 22 mm PVC edge-banding tape rolls without unrolling them. Measuring just inner diameter (Di), outer diameter (Do), and tape thickness (t), it computes exact annular cross-sectional area, remaining length (meters, feet, yards), wrap count, wall thickness, and estimated roll weight—accompanied by a real-time proportional SVG cross-section diagram.",
    problemSolved:
      "Carpentry workshops frequently need to know whether a partially used roll of PVC edge-banding tape has enough length left for a cabinet job—without physically unrolling dozens of meters on the workshop floor.",
    techStack: [
      "HTML5 & CSS3",
      "Vanilla JavaScript (ES6+)",
      "Dynamic SVG",
      "Service Worker (PWA)",
      "Capacitor 8.5",
      "Android SDK 35",
      "localStorage",
    ],
    mainFeatures: [
      "Instant engineering calculations: annular area A = π(Ro² − Ri²), tape length L = A / t (m, ft, yd), wrap count, wall build thickness, and optional width × material density weight estimation.",
      "Carpentry-ready PVC thickness presets (0.70 mm, 0.80 mm default, 1.00 mm, or Custom) plus live multi-unit conversion across mm, cm, inch, and m.",
      "Dynamic proportional SVG cross-section visualizer scaling inner core, outer roll, up to 20 translucent concentric wrap rings, wall caliper brackets, and crisp translated dimension callouts.",
      "Full bilingual English / Arabic RTL toggle persisted in localStorage, updating labels, SVG annotations, saved roll history (up to 10 named profiles), and copied text summaries.",
      "Dual distribution: installable 100% offline PWA (Service Worker cache) and a compiled Capacitor 8.5 Android APK (com.tapemajor.app).",
    ],
    architectureSummary:
      "Lightweight single-page vanilla ES6 architecture (~674 LOC JS + glassmorphic CSS + Service Worker) synced identically into a Capacitor 8.5 Android project.",
    architectureLayers: [
      {
        layer: "Calculation & Unit Engine",
        components: "app.js (674 LOC) · Multi-Unit Converter · PVC Presets",
        details: "Pure mathematical calculation of annular area, length, turns, and material mass with instant reactive recalculation.",
      },
      {
        layer: "Dynamic SVG & Bilingual UI",
        components: "index.html · styles.css · Dynamic Concentric SVG · EN/AR i18n",
        details: "Proportional concentric roll renderer with stroke-backed callouts, mobile-first glassmorphism, and full RTL mirroring.",
      },
      {
        layer: "Offline & Native Packaging",
        components: "manifest.json · sw.js · Capacitor 8.5 Android (com.tapemajor.app)",
        details: "Offline-first cache strategy and native Android splash/icon packaging producing a verified debug APK.",
      },
    ],
    technicalDecisions: [
      "Avoided heavy frontend frameworks so the calculator loads instantaneously offline on workshop phones with minimal battery and memory footprint.",
      "Used SVG paint-order='stroke fill' and dynamic radius normalization so dimension labels stay legible regardless of extreme inner/outer diameter ratios.",
      "Packaged the exact same synced web bundle as both a PWA and a Capacitor Android APK to support effortless installation across devices.",
    ],
    challengesAndDetails: [
      "Designing a clean mobile-first workshop UX meant adding auto-select-all on numeric input focus/touch, quick carpentry PVC presets, and one-tap summary copying.",
      "Balancing bilingual RTL SVG dimension annotations with crisp dark-mode legibility required stroke-backed vector labels and clean unit conversion.",
    ],
    coverMedia: {
      src: "/images/projects/cover-tape-major.png",
      alt: "Tape Major precision roll calculator cover",
      caption: "Annular cross-section formula model and concentric SVG visualizer for PVC edge-banding rolls.",
      kind: "artwork",
    },
    gallery: [
      {
        src: "/images/projects/cover-tape-major.png",
        alt: "Tape Major precision roll calculator overview",
        caption: "Annular cross-section formula model and precision concentric SVG diagram.",
        kind: "artwork",
      },
      {
        src: "/images/projects/tapemajor-icon.png",
        alt: "Tape Major glowing concentric tape roll icon",
        caption: "Application icon used across the PWA manifest and Android adaptive launcher.",
        kind: "artwork",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
