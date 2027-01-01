export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "layout" | "server" | "database" | "layers" | "wrench" | "network";
  skills: {
    name: string;
    context?: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  type: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer?: string;
  date?: string;
}

export const PROFILE = {
  name: "Diya Saadeh",
  initials: "DS",
  role: "Full-Stack & Cross-Platform Software Developer",
  tagline:
    "Computer Information Systems graduate engineering full-stack web platforms, multi-tenant business systems, financial analytics tools, native desktop shells, and mobile applications.",
  location: "Amman, Jordan",
  timezone: "UTC+3 (Asia/Amman)",
  email: "Saadeh.diya@yahoo.com",
  phone: "+962 780 552 928",
  linkedinUrl: "https://www.linkedin.com/in/diya-saadeh-641b33359",
  linkedinHandle: "linkedin.com/in/diya-saadeh-641b33359",
  githubUrl: "https://github.com/diyasaadeh196",
  githubHandle: "github.com/diyasaadeh196",
  resumePath: "/resume/Diya_Saadeh_Resume.pdf",
  portraitPath: "/assets/portrait.jpg",
  availability: "Available for work",
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Proficient" },
  ],
  aboutParagraphs: [
    "I'm a Computer Information Systems graduate from Tafila Technical University based in Amman, Jordan, focused on building practical, production-minded software across web, desktop, and mobile platforms.",
    "From my Full-Stack Developer internship at Token Masters to designing multi-tenant SaaS architectures, clinical EHR software, real-time financial terminals, native Rust/Direct2D Windows shells, and Kotlin Android apps, I focus on clean architecture, bilingual English/Arabic RTL experiences, and reliable automated testing.",
  ],
  coreTechChips: [
    "TypeScript",
    "Next.js & React",
    "NestJS & Fastify",
    "PostgreSQL",
    "Python",
    "Rust",
    "Kotlin",
    "Electron",
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Verified across production codebases & academic work",
    icon: "code",
    skills: [
      { name: "TypeScript", context: "Multi-tenant SaaS, Trading Bot, TechZone" },
      { name: "JavaScript (ES6+)", context: "Web apps, PWAs, Token Masters" },
      { name: "Python", context: "Crypto Spot Terminal, ML models" },
      { name: "Rust", context: "Harmony Windows 11 desktop shell" },
      { name: "Kotlin & Java", context: "Crafts Android 15 app & coursework" },
      { name: "SQL", context: "PostgreSQL RLS, GiST, triggers, MySQL" },
      { name: "C#", context: "ASP.NET MVC & Windows native launchers" },
      { name: "PHP", context: "Laravel full-stack internship projects" },
      { name: "C++", context: "Academic foundation & OOP" },
      { name: "HTML5 & CSS3", context: "Semantic UI, CSS variables, RTL" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Responsive, accessible & bilingual LTR/RTL interfaces",
    icon: "layout",
    skills: [
      { name: "React 18 / 19", context: "SPAs, real-time terminals, dashboards" },
      { name: "Next.js 15 (App Router)", context: "SSR, middleware, API routes" },
      { name: "Tailwind CSS & Bootstrap", context: "Tokenized dark/light themes" },
      { name: "Radix UI & Recharts", context: "Accessible primitives & charts" },
      { name: "TanStack Query", context: "Server cache & optimistic mutations" },
      { name: "Vite", context: "Fast client & Electron renderer builds" },
      { name: "Plotly Dash & TradingView LWC", context: "Live market visualization" },
      { name: "i18next & Arabic RTL", context: "Full bidirectional UI mirroring" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "APIs, real-time pipelines & financial/clinical engines",
    icon: "server",
    skills: [
      { name: "Node.js", context: "Monorepo APIs & autonomous services" },
      { name: "NestJS & Fastify", context: "Guarded multi-tenant REST APIs" },
      { name: "Express", context: "Trading engine & mobile gateway APIs" },
      { name: "Laravel", context: "Full-stack web apps at Token Masters" },
      { name: "ASP.NET MVC", context: "Coursework & certified fundamentals" },
      { name: "WebSockets & Socket.IO", context: "Live feeds & tenant-scoped events" },
      { name: "RESTful APIs & OpenAPI", context: "Swagger 3.0 & Zod validation" },
      { name: "Stripe & JoFotara UBL 2.1", context: "Payments & national e-invoicing" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Data Layers",
    subtitle: "Isolation, transactional integrity & local-first storage",
    icon: "database",
    skills: [
      { name: "PostgreSQL 16", context: "FORCE RLS, schema-per-tenant, tsvector" },
      { name: "MySQL", context: "Laravel & relational web backends" },
      { name: "SQLite (WAL)", context: "Crash-safe trading & candle caches" },
      { name: "Firebase Suite", context: "Auth, Realtime DB, Storage, FCM" },
      { name: "Redis", context: "Clinic OS caching & real-time state" },
      { name: "Prisma & Drizzle ORM", context: "Type-safe schemas & SQL migrations" },
      { name: "SQLAlchemy & S3 / MinIO", context: "Python ORM & object storage" },
    ],
  },
  {
    id: "frameworks",
    title: "Cross-Platform & Systems",
    subtitle: "Desktop shells, mobile companions & native Android",
    icon: "layers",
    skills: [
      { name: "Electron", context: "Hardened Windows shells & NSIS builds" },
      { name: "Android SDK 35 (ViewBinding)", context: "Native Kotlin apps & MediaStore" },
      { name: "React Native & Expo", context: "Biometric mobile companions" },
      { name: "Capacitor & Offline PWA", context: "Service Workers & hybrid APKs" },
      { name: "Direct2D / DirectComposition", context: "GPU-composited Win32 glass UI" },
      { name: "NextAuth v5 & RBAC", context: "JWT rotation, TOTP MFA & guards" },
    ],
  },
  {
    id: "tools",
    title: "Development & Design Tools",
    subtitle: "Testing, monorepos, containers & visual craft",
    icon: "wrench",
    skills: [
      { name: "Git & GitHub Actions", context: "CI checks, builds & contract sync" },
      { name: "Turborepo & pnpm", context: "Multi-app TypeScript workspaces" },
      { name: "Docker & Caddy", context: "Containerized stacks & wildcard routing" },
      { name: "Vitest, Playwright & pytest", context: "Unit, RLS, E2E & quant tests" },
      { name: "Cargo & Gradle", context: "Native Rust & Android builds" },
      { name: "Adobe Photoshop, Canva & AutoCAD", context: "UI assets & technical design" },
    ],
  },
  {
    id: "architecture",
    title: "Software Architecture",
    subtitle: "Patterns verified in real shipped codebases",
    icon: "network",
    skills: [
      { name: "Multi-Tenant SaaS Isolation", context: "FORCE RLS & schema-per-tenant" },
      { name: "Double-Entry Financial Math", context: "decimal.js & integer minor-units" },
      { name: "Field-Level Encryption", context: "AES-256-GCM, HMAC blind indexes, Ed25519" },
      { name: "Autonomous State Machines", context: "6-agent pipeline & faithful replay" },
      { name: "WCAG AA Design Tokens", context: "Semantic variables & contrast guards" },
      { name: "MVC & OOP Design", context: "Clean modular service layers" },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "newdown-it-manager",
    type: "experience",
    title: "IT Manager",
    organization: "Newdown for Medical Devices & Cosmetics",
    location: "Amman, Jordan",
    period: "Mar 2026 – Sep 2026",
    badge: "6 Months",
    highlights: [
      "Managed IT infrastructure, office systems, networking, and day-to-day technical operations across the company.",
      "Oversaw software systems, workstation administration, data security practices, and technical vendor coordination.",
      "Supported internal digital workflow improvements and resolved hardware, software, and connectivity issues to ensure smooth operations.",
    ],
  },
  {
    id: "token-masters",
    type: "experience",
    title: "Full-Stack Developer Intern",
    organization: "Token Masters",
    location: "Amman, Jordan (Hybrid)",
    period: "Jun 2025 – Aug 2025",
    badge: "Internship",
    highlights: [
      "Developed and maintained full-stack web applications in live production environments.",
      "Built responsive, modern user interfaces using Bootstrap and Tailwind CSS.",
      "Worked across JavaScript, Laravel, MySQL, and React.js to deliver end-to-end features.",
    ],
  },
  {
    id: "ttu-bsc",
    type: "education",
    title: "Bachelor of Science in Computer Information Systems",
    organization: "Tafila Technical University",
    location: "Tafila, Jordan",
    period: "Oct 2020 – Jun 2024",
    badge: "Grade: Good",
    highlights: [
      "Relevant Coursework: Web Development, Database Management, Object-Oriented Programming, and Software Engineering.",
      "Graduation Project: Crafts — Empowering Crafters, a native Android social commerce mobile application built with Firebase.",
      "Additional academic projects included EmoClassify (TF-IDF + Linear SVC tweet emotion classifier) and an AI-based Number Plate Detection System.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "SQL Basics", issuer: "Meta" },
  { title: "ASP.NET (MVC) – Introductory Course" },
  { title: "JavaScript Fundamentals" },
  { title: "React Basics" },
  { title: "Laravel Basics" },
  { title: "Bootstrap Web Design" },
];
