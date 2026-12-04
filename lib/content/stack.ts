import type { Locale } from "@/lib/i18n";
import type { TechIconSlug } from "@/lib/tech-icons";

export type StackCategory =
  | "language"
  | "frontend"
  | "mobile"
  | "backend"
  | "architecture"
  | "infra"
  | "data"
  | "payments"
  | "ai"
  | "tools"
  | "brand"
  | "shortcut";

/** Custom glyphs for technologies without a brand icon. */
export type KeyGlyph = "microservices" | "webhooks" | "sparkle" | "braces";

export type KeycapColor = "graphite" | "dark" | "violet" | "silver";

type Localized = Record<Locale, string>;

export type KeyDef = {
  id: string;
  /** KeyboardEvent.code of the matching physical key. */
  code?: string;
  /** Small legend printed in the corner (the physical key). */
  legend?: string;
  /** Width in key units (1u = one letter key). */
  width: number;
  color: KeycapColor;
  /** What is printed on the keycap. */
  icon?: TechIconSlug | "gmp";
  glyph?: KeyGlyph;
  text?: string;
  /** Short name printed under the icon. */
  short?: string;
  /** Present when the key can be selected. */
  info?: {
    name: string;
    category: StackCategory;
    usedAt: Localized | null;
    note: Localized;
  };
  /** Keys that do something when activated. */
  action?: "contact";
};

const SANTANDER_STEFANINI_PWC_OWN: Localized = {
  pt: "F1st (Santander), Stefanini, PwC e produtos próprios",
  en: "F1st (Santander), Stefanini, PwC and my own products",
};

/** Four rows, each exactly 12.5u wide, staggered like a real keyboard. */
export const KEY_ROWS: KeyDef[][] = [
  [
    {
      id: "gmp",
      code: "Escape",
      legend: "esc",
      width: 1.25,
      color: "violet",
      icon: "gmp",
      info: {
        name: "GMP Technology",
        category: "brand",
        usedAt: { pt: "Barber, Wellness, Fastfoods, PurpleTech e mais", en: "Barber, Wellness, Fastfoods, PurpleTech and more" },
        note: {
          pt: "Minha marca de produtos SaaS — “inteligência que gera resultado”.",
          en: "My SaaS product brand — “intelligence that delivers results”.",
        },
      },
    },
    {
      id: "react", code: "KeyQ", legend: "Q", width: 1, color: "graphite", icon: "react", short: "React",
      info: {
        name: "React", category: "frontend", usedAt: SANTANDER_STEFANINI_PWC_OWN,
        note: { pt: "A base das minhas interfaces: componentes, estado e composição em escala.", en: "The foundation of my interfaces: components, state and composition at scale." },
      },
    },
    {
      id: "nextjs", code: "KeyW", legend: "W", width: 1, color: "graphite", icon: "nextdotjs", short: "Next.js",
      info: {
        name: "Next.js", category: "frontend",
        usedAt: { pt: "PurpleTech Store, totem GMP Fastfoods e este portfólio", en: "PurpleTech Store, the GMP Fastfoods kiosk and this portfolio" },
        note: { pt: "App Router, Server Components e renderização híbrida (SSR/CSR) para performance e SEO.", en: "App Router, Server Components and hybrid rendering (SSR/CSR) for performance and SEO." },
      },
    },
    {
      id: "javascript", code: "KeyE", legend: "E", width: 1, color: "graphite", icon: "javascript", short: "JavaScript",
      info: {
        name: "JavaScript", category: "language",
        usedAt: { pt: "PwC e todos os projetos web", en: "PwC and every web project" },
        note: { pt: "A linguagem da web, do navegador ao servidor.", en: "The language of the web, from browser to server." },
      },
    },
    {
      id: "tailwind", code: "KeyR", legend: "R", width: 1, color: "graphite", icon: "tailwindcss", short: "Tailwind",
      info: {
        name: "Tailwind CSS", category: "frontend",
        usedAt: { pt: "CRM com IA, PurpleTech Store e este portfólio", en: "AI-powered CRM, PurpleTech Store and this portfolio" },
        note: { pt: "Design systems consistentes e interfaces responsivas, com produtividade.", en: "Consistent design systems and responsive interfaces, fast." },
      },
    },
    {
      id: "reactnative", code: "KeyT", legend: "T", width: 1, color: "graphite", icon: "react", short: "Native",
      info: {
        name: "React Native", category: "mobile", usedAt: { pt: "PwC", en: "PwC" },
        note: { pt: "Apps mobile multiplataforma sobre a mesma base do React.", en: "Cross-platform mobile apps on the same React foundation." },
      },
    },
    {
      id: "angular", code: "KeyY", legend: "Y", width: 1, color: "graphite", icon: "angular", short: "Angular",
      info: {
        name: "Angular", category: "frontend", usedAt: { pt: "PwC", en: "PwC" },
        note: { pt: "Dashboards e portais internos que substituíram processos legados.", en: "Internal dashboards and portals that replaced legacy processes." },
      },
    },
    {
      id: "nodejs", code: "KeyU", legend: "U", width: 1, color: "graphite", icon: "nodedotjs", short: "Node.js",
      info: {
        name: "Node.js", category: "backend",
        usedAt: { pt: "F1st (Santander), Stefanini, PwC, CRM com IA e PurpleTech", en: "F1st (Santander), Stefanini, PwC, the AI CRM and PurpleTech" },
        note: { pt: "APIs, integrações e processamento de dados em tempo real.", en: "APIs, integrations and real-time data processing." },
      },
    },
    {
      id: "java", code: "KeyI", legend: "I", width: 1, color: "graphite", icon: "openjdk", short: "Java",
      info: {
        name: "Java", category: "backend", usedAt: { pt: "F1st (Santander)", en: "F1st (Santander)" },
        note: { pt: "Microsserviços críticos de prevenção a fraudes bancárias.", en: "Critical microservices for bank fraud prevention." },
      },
    },
    {
      id: "springboot", code: "KeyO", legend: "O", width: 1, color: "graphite", icon: "springboot", short: "Spring",
      info: {
        name: "Spring Boot", category: "backend", usedAt: { pt: "F1st (Santander)", en: "F1st (Santander)" },
        note: { pt: "APIs RESTful otimizadas para alta volumetria e baixa latência.", en: "RESTful APIs tuned for high volume and low latency." },
      },
    },
    {
      id: "python", code: "KeyP", legend: "P", width: 1, color: "graphite", icon: "python", short: "Python",
      info: {
        name: "Python", category: "backend", usedAt: { pt: "PwC e Stefanini", en: "PwC and Stefanini" },
        note: { pt: "Automação de processos de auditoria e funcionalidades com LLMs.", en: "Audit process automation and LLM-powered features." },
      },
    },
    { id: "backspace", code: "Backspace", width: 1.25, color: "dark", text: "del" },
  ],
  [
    { id: "tab", width: 1.5, color: "dark", text: "tab" },
    {
      id: "csharp", code: "KeyA", legend: "A", width: 1, color: "graphite", text: "C#", short: "C#",
      info: {
        name: "C#", category: "backend", usedAt: null,
        note: { pt: "Linguagem fortemente tipada do ecossistema .NET, parte do meu repertório de back-end.", en: "A strongly typed .NET language, part of my back-end toolbox." },
      },
    },
    {
      id: "microservices", code: "KeyS", legend: "S", width: 1, color: "graphite", glyph: "microservices", short: "Services",
      info: {
        name: "Microservices", category: "architecture", usedAt: { pt: "F1st (Santander)", en: "F1st (Santander)" },
        note: { pt: "Serviços independentes e resilientes em sistemas distribuídos.", en: "Independent, resilient services in distributed systems." },
      },
    },
    {
      id: "rest", code: "KeyD", legend: "D", width: 1, color: "graphite", glyph: "braces", short: "REST",
      info: {
        name: "REST APIs", category: "architecture",
        usedAt: { pt: "F1st (Santander), CRM com IA e PurpleTech", en: "F1st (Santander), the AI CRM and PurpleTech" },
        note: { pt: "Contratos claros e performáticos entre sistemas.", en: "Clear, performant contracts between systems." },
      },
    },
    {
      id: "webhooks", code: "KeyF", legend: "F", width: 1, color: "graphite", glyph: "webhooks", short: "Hooks",
      info: {
        name: "Webhooks", category: "architecture",
        usedAt: { pt: "PurpleTech Store e GMP Wellness", en: "PurpleTech Store and GMP Wellness" },
        note: { pt: "Eventos assíncronos com validação de token — pagamentos e e-mails automáticos.", en: "Async events with token validation — payments and automated emails." },
      },
    },
    {
      id: "docker", code: "KeyG", legend: "G", width: 1, color: "graphite", icon: "docker", short: "Docker",
      info: {
        name: "Docker", category: "infra", usedAt: null,
        note: { pt: "Ambientes reproduzíveis, do desenvolvimento à produção.", en: "Reproducible environments, from development to production." },
      },
    },
    {
      id: "kubernetes", code: "KeyH", legend: "H", width: 1, color: "graphite", icon: "kubernetes", short: "K8s",
      info: {
        name: "Kubernetes", category: "infra", usedAt: null,
        note: { pt: "Orquestração de containers para serviços que precisam escalar.", en: "Container orchestration for services that need to scale." },
      },
    },
    {
      id: "aws", code: "KeyJ", legend: "J", width: 1, color: "graphite", text: "AWS", short: "Cloud",
      info: {
        name: "AWS / Cloud", category: "infra", usedAt: null,
        note: { pt: "Infraestrutura em nuvem para soluções cloud-native.", en: "Cloud infrastructure for cloud-native solutions." },
      },
    },
    {
      id: "vercel", code: "KeyK", legend: "K", width: 1, color: "graphite", icon: "vercel", short: "Vercel",
      info: {
        name: "Vercel", category: "infra", usedAt: null,
        note: { pt: "Deploy contínuo e entrega na edge para aplicações Next.js.", en: "Continuous deployment and edge delivery for Next.js apps." },
      },
    },
    {
      id: "git", code: "KeyL", legend: "L", width: 1, color: "graphite", icon: "git", short: "Git",
      info: {
        name: "Git", category: "tools", usedAt: null,
        note: { pt: "Versionamento, revisão de código e fluxo de trabalho em equipe.", en: "Version control, code review and team workflows." },
      },
    },
    {
      id: "enter",
      code: "Enter",
      width: 2,
      color: "silver",
      text: "enter",
      action: "contact",
      info: {
        name: "Enter → Contato", category: "shortcut", usedAt: null,
        note: { pt: "Clique nesta tecla para ir direto ao contato.", en: "Click this key to jump straight to the contact section." },
      },
    },
  ],
  [
    { id: "shift-l", code: "ShiftLeft", width: 2.25, color: "dark", text: "shift" },
    {
      id: "postgresql", code: "KeyZ", legend: "Z", width: 1, color: "graphite", icon: "postgresql", short: "Postgres",
      info: {
        name: "PostgreSQL", category: "data",
        usedAt: { pt: "PwC e PurpleTech Store (via Supabase)", en: "PwC and PurpleTech Store (via Supabase)" },
        note: { pt: "Modelagem relacional sólida para dados transacionais.", en: "Solid relational modeling for transactional data." },
      },
    },
    {
      id: "mongodb", code: "KeyX", legend: "X", width: 1, color: "graphite", icon: "mongodb", short: "MongoDB",
      info: {
        name: "MongoDB", category: "data", usedAt: null,
        note: { pt: "Documentos flexíveis para dados semiestruturados.", en: "Flexible documents for semi-structured data." },
      },
    },
    {
      id: "prisma", code: "KeyC", legend: "C", width: 1, color: "graphite", icon: "prisma", short: "Prisma",
      info: {
        name: "Prisma ORM", category: "data", usedAt: { pt: "PurpleTech Store", en: "PurpleTech Store" },
        note: { pt: "ORM type-safe, com migrations e schema declarativo.", en: "Type-safe ORM with migrations and a declarative schema." },
      },
    },
    {
      id: "supabase", code: "KeyV", legend: "V", width: 1, color: "graphite", icon: "supabase", short: "Supabase",
      info: {
        name: "Supabase", category: "data", usedAt: { pt: "PurpleTech Store", en: "PurpleTech Store" },
        note: { pt: "PostgreSQL gerenciado, com autenticação e storage.", en: "Managed PostgreSQL with auth and storage." },
      },
    },
    {
      id: "neon", code: "KeyB", legend: "B", width: 1, color: "graphite", icon: "neon", short: "Neon",
      info: {
        name: "Neon", category: "data", usedAt: null,
        note: { pt: "PostgreSQL serverless, com branching por ambiente.", en: "Serverless PostgreSQL with per-environment branching." },
      },
    },
    {
      id: "stripe", code: "KeyN", legend: "N", width: 1, color: "graphite", icon: "stripe", short: "Stripe",
      info: {
        name: "Stripe", category: "payments", usedAt: { pt: "Totem GMP Fastfoods", en: "GMP Fastfoods kiosk" },
        note: { pt: "Checkout e split de pagamentos em ambiente multi-tenant.", en: "Checkout and payment splitting in a multi-tenant setup." },
      },
    },
    {
      id: "llm", code: "KeyM", legend: "M", width: 1, color: "graphite", glyph: "sparkle", short: "LLMs",
      info: {
        name: "LLMs", category: "ai", usedAt: { pt: "Stefanini e CRM com IA", en: "Stefanini and the AI CRM" },
        note: { pt: "Modelos de linguagem integrados a fluxos reais de decisão e atendimento.", en: "Language models wired into real decision and support workflows." },
      },
    },
    { id: "shift-r", code: "ShiftRight", width: 3.25, color: "dark", text: "shift" },
  ],
  [
    { id: "ctrl", code: "ControlLeft", width: 1.25, color: "dark", text: "ctrl" },
    { id: "alt-l", code: "AltLeft", width: 1.25, color: "dark", text: "alt" },
    {
      id: "typescript", code: "Space", width: 7.5, color: "violet", icon: "typescript", short: "TypeScript",
      info: {
        name: "TypeScript", category: "language", usedAt: SANTANDER_STEFANINI_PWC_OWN,
        note: { pt: "Tipagem estática em quase tudo que escrevo — a tecla que mais uso.", en: "Static typing in nearly everything I write — the key I press the most." },
      },
    },
    { id: "alt-r", code: "AltRight", width: 1.25, color: "dark", text: "alt" },
    { id: "fn", width: 1.25, color: "dark", text: "fn" },
  ],
];

export const ALL_KEYS = KEY_ROWS.flat();
export const SELECTABLE_KEYS = ALL_KEYS.filter((key) => key.info && key.info.category !== "shortcut" && key.info.category !== "brand");

/** Grouped list for the accessible/SEO text version of the stack. */
export const STACK_GROUPS: { category: StackCategory; items: string[] }[] = (() => {
  const order: StackCategory[] = ["language", "frontend", "mobile", "backend", "architecture", "data", "infra", "payments", "ai", "tools"];
  return order
    .map((category) => ({
      category,
      items: SELECTABLE_KEYS.filter((k) => k.info!.category === category).map((k) => k.info!.name),
    }))
    .filter((group) => group.items.length > 0);
})();
