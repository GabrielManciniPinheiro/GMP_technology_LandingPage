// English copy. Text wrapped in *asterisks* renders as serif italic.
// Facts taken from the résumé and the previous site.
import type { Dictionary } from "./pt";

const en: Dictionary = {
  meta: {
    title: "Gabriel Mancini — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer in São Paulo with 5 years of experience. Currently at Lenovo, in partnership with Inteli; previously Santander, PwC and Stefanini, with 20+ projects live.",
    keywords: [
      "Gabriel Mancini",
      "Gabriel Mancini Pinheiro",
      "software engineer",
      "full-stack developer",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "São Paulo",
      "portfolio",
    ],
  },
  a11y: {
    skip: "Skip to content",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    switchTo: "Switch to",
    localTime: "Local time in São Paulo",
    newTab: "opens in a new tab",
    home: "Gabriel Mancini — home",
  },
  nav: {
    about: "About",
    experience: "Experience",
    work: "Work",
    approach: "Approach",
    stack: "Stack",
    contact: "Contact",
    cta: "Let’s talk",
  },
  preloader: {
    caption: "Portfolio",
  },
  hero: {
    eyebrow: "Full-Stack Software Engineer",
    location: "São Paulo, Brazil",
    titleLines: ["Gabriel", "Mancini"],
    lead: "I architect and build scalable web platforms, from the first commit to cloud deployment — focused on React, Next.js and TypeScript, with a solid back-end foundation.",
    ctaPrimary: "View work",
    ctaSecondary: "Download résumé",
    status: "Open to new opportunities",
    nowLabel: "Now",
    now: "Full-Stack AI Software Engineer · Lenovo × Inteli",
    previouslyLabel: "Previously",
    previously: "Santander (F1st) · PwC · Stefanini",
    scroll: "Scroll to explore",
    markHint: "Drag to rotate · click to split",
    markHintTouch: "Tap to split the pieces",
    front: { label: "Front-end", detail: "React · Next.js · TypeScript" },
    back: { label: "Back-end", detail: "Node.js · Java · Python" },
  },
  marquee: {
    label: "Experience and education",
    items: ["Lenovo", "F1st Digital Services · Santander Group", "PwC", "Stefanini Group", "Inteli", "GMP Technology"],
  },
  about: {
    label: "About",
    title: "Engineering with *banking-grade* rigor and *product* pace.",
    paragraphs: [
      "I’m a full-stack software engineer with a strong front-end focus — React, Next.js and TypeScript — backed by solid experience in back-end, data and architecture. I have five years of professional experience turning complex business rules into high-performance software.",
      "In the financial sector, I built critical fraud-prevention microservices at F1st, part of the Santander Group, and modernized internal audit tooling at PwC. At Stefanini Group, I brought large language models (LLMs) into enterprise applications.",
      "Today I work as a Full-Stack AI Software Engineer on a Lenovo project run in partnership with Inteli, in a temporary role. In parallel, I’m pursuing a postgraduate degree in Artificial Intelligence and Data Science at Inteli and running my own SaaS products under the GMP Technology brand — scheduling, e-commerce, self-service and management — integrating AI, payment providers and cloud databases.",
    ],
    facts: [
      { label: "Based in", value: "São Paulo, Brazil" },
      { label: "Degree", value: "Bachelor of Information Systems" },
      { label: "Postgrad", value: "AI & Data Science — Inteli (in progress)" },
      { label: "Languages", value: "Portuguese, English and Spanish" },
      { label: "Specialty", value: "React, Next.js and TypeScript" },
      { label: "Status", value: "Open to new opportunities" },
    ],
    stats: [
      { value: 5, suffix: "", label: "years of professional experience" },
      { value: 20, suffix: "+", label: "projects live in production" },
      { value: 4, suffix: "", label: "large companies" },
      { value: 3, suffix: "", label: "languages: Portuguese, English and Spanish" },
    ],
    resumeTitle: "Résumé",
    resumePt: "Português",
    resumeEn: "English",
    resumeHint: "PDF",
    photoAlt: "Professional portrait of Gabriel Mancini Pinheiro wearing a navy suit",
    photoCaption: "Gabriel Mancini Pinheiro",
  },
  experience: {
    label: "Experience",
    title: "Where I built my *foundation*.",
    intro:
      "From audit to banking and now artificial intelligence at Lenovo — always close to critical systems, sensitive data and high-volume workloads.",
    present: "Present",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    duration: { year: "yr", years: "yrs", month: "mo", months: "mos", and: "" },
    educationTitle: "Education",
    roles: {
      lenovo: {
        group: "In partnership with Inteli",
        role: "Full-Stack AI Software Engineer",
        kind: "Temporary role",
        summary:
          "A Lenovo project run in partnership with Inteli, where I work as a full-stack engineer focused on artificial intelligence.",
        highlights: [
          {
            title: "AI end to end",
            text: "Full-stack development of AI-powered solutions, from the back end to the interface.",
          },
          {
            title: "Industry meets academia",
            text: "Working within a partnership between Lenovo and Inteli — where I’m also pursuing my postgraduate degree in AI and Data Science.",
          },
        ],
      },
      f1st: {
        group: "Santander Group",
        role: "Full-Stack Developer",
        kind: "",
        summary:
          "Software engineering for Santander’s financial ecosystem — from anti-fraud microservices to data pipelines.",
        highlights: [
          {
            title: "Transaction shielding",
            text: "Developed critical microservices for bank fraud detection and prevention, ensuring the financial integrity of thousands of daily transactions.",
          },
          {
            title: "Performance & scale",
            text: "Optimized RESTful APIs in Java and Spring Boot to handle high request volumes, focused on low latency.",
          },
          {
            title: "Modernization",
            text: "Took part in architecting cloud-native solutions, applying SOLID and Clean Code to support continuous product evolution.",
          },
          {
            title: "Operational efficiency",
            text: "Redesigned internal full-stack portals (Node.js, TypeScript and React), automating manual processes and cutting response times for operations teams.",
          },
          {
            title: "Data engineering",
            text: "Strategically migrated ETL pipelines from an on-premise environment (Denodo) to a cloud Lakehouse architecture.",
          },
        ],
      },
      stefanini: {
        group: "Stefanini Group",
        role: "Software Development Intern",
        kind: "",
        summary: "Applied innovation: generative AI and automation for enterprise operations.",
        highlights: [
          {
            title: "AI innovation",
            text: "Built LLM-based features for corporate decision support, with intuitive interfaces in React, Node.js, TypeScript and Python.",
          },
          {
            title: "Automation",
            text: "Developed a custom ERP system that integrates multiple departments and reduces reliance on decentralized spreadsheets.",
          },
        ],
      },
      pwc: {
        group: "",
        role: "Automation Specialist II",
        kind: "",
        summary: "Automation and modernization of internal tooling for audit processes.",
        highlights: [
          {
            title: "Automation & efficiency",
            text: "Wrote Python automation scripts for audit processes, reducing repetitive manual work and mitigating human error with sensitive data.",
          },
          {
            title: "Tool modernization",
            text: "Built responsive dashboards and portals that replaced legacy processes, using Angular, React, Node.js, TypeScript, React Native and PostgreSQL.",
          },
        ],
      },
    },
    education: [
      { title: "Postgraduate degree in Artificial Intelligence and Data Science", institution: "Inteli", status: "In progress" },
      { title: "Bachelor of Information Systems", institution: "", status: "Completed" },
    ],
  },
  work: {
    label: "Work",
    title: "Real products, *in production*.",
    intro:
      "A selection from the 20+ projects I have live — SaaS, e-commerce, self-service and management. Click through and explore.",
    count: "featured",
    more: {
      label: "projects live in production",
      text: "These are a few highlights. Want to see more — or one close to what you need?",
      cta: "Ask for more examples",
    },
    visit: "Visit site",
    cursor: "Open",
    highlightsLabel: "Highlights",
    tagsLabel: "Technology and scope",
    projects: {
      purpletech: {
        name: "PurpleTech Store",
        category: "E-commerce",
        summary:
          "A complete gaming-peripherals store built from scratch with Next.js (App Router) — from catalog to checkout with real payments.",
        highlights: [
          "Real payments through Asaas: PIX, credit card and bank slip",
          "Token-validated webhooks to keep order status in sync",
          "Sign-in with NextAuth (Google) and role-based access control (RBAC)",
          "Admin dashboard with inventory, catalog and real-time revenue",
          "GA4 events to measure conversions and the sales funnel",
        ],
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma", "Supabase", "NextAuth", "Asaas"],
      },
      fastfoods: {
        name: "GMP Fastfoods",
        category: "SaaS · Self-service",
        summary:
          "A multi-tenant SaaS platform for self-service kiosks, letting franchise networks scale their operations digitally.",
        highlights: [
          "Hybrid rendering (SSR/CSR) with Next.js for instant touch response",
          "Stripe integration, including payment splitting",
          "Dynamic menus served through a custom slug per operation",
          "Multi-tenant architecture designed for high concurrency",
        ],
        tags: ["Next.js", "TypeScript", "Stripe", "Multi-tenant", "SSR/CSR"],
      },
      barber: {
        name: "GMP Barber",
        category: "SaaS · Scheduling",
        summary:
          "A scheduling SaaS for barbershops, with a mobile-first experience for clients and an admin area for the business.",
        highlights: [
          "Online booking with service and barber selection",
          "Search and service categories — haircut, beard, brows and more",
          "Real-time admin dashboard and multi-unit management",
          "Mobile-first interface designed for phones",
        ],
        tags: ["SaaS", "Scheduling", "Real-time dashboard", "Mobile-first"],
      },
      wellness: {
        name: "GMP Wellness",
        category: "SaaS · Health & beauty",
        summary:
          "A scheduling SaaS for aesthetic and massage clinics, centered on the patient journey — from first click to confirmation.",
        highlights: [
          "Guided five-step flow: service, therapist, date and time, contact and confirmation",
          "Automatic confirmation emails triggered by webhooks",
          "Booking deposit to hold the slot, deducted from the final payment",
          "Business rules such as a birthday-month discount",
        ],
        tags: ["SaaS", "Scheduling", "Webhooks", "Transactional email"],
      },
      crm: {
        name: "CRM & Management",
        category: "ERP · CRM",
        summary:
          "A complete management system to run the operation — sales, inventory, purchasing, customers and finance in one place, with a strategic view of the business.",
        highlights: [
          "Sales, inventory, purchasing, customers, finance and team modules",
          "Dashboard with receipts, open balances, sales volume and average ticket",
          "Freight, average price and top product and customer analytics",
          "Date-range filters to follow how the business evolves",
        ],
        tags: ["CRM", "ERP", "Dashboard", "B2B"],
      },
      landing: {
        name: "Roberta Mancini Real Estate",
        category: "Landing page",
        summary:
          "An institutional landing page for a real-estate broker, with an editorial art direction and a focus on qualified leads.",
        highlights: [
          "Editorial identity with serif typography and hero photography",
          "Introduction, developments and contact sections",
          "Credibility indicators right above the fold",
          "Responsive layout for every device",
        ],
        tags: ["Landing page", "Real estate", "Conversion", "Responsive"],
      },
    },
  },
  approach: {
    label: "Approach",
    title: "How I *work*.",
    intro: "Four principles behind every technical decision — and where each has already been put to the test.",
    inPractice: "In practice",
    items: [
      {
        title: "Architecture that scales",
        text: "SOLID, Clean Code and clear layering, so the system stays easy to maintain as the product and the team grow.",
        practice: "Anti-fraud microservices and high-volume APIs in Java and Spring Boot at F1st (Santander).",
      },
      {
        title: "AI inside the product",
        text: "Language models wired into real workflows — not as decoration, but as a tool for decisions and productivity.",
        practice: "Today as a Full-Stack AI Software Engineer at Lenovo (with Inteli); before that, corporate decision support at Stefanini Group and AI-generated customer-service scripts in a CRM.",
      },
      {
        title: "From code to operations",
        text: "Deployment, cloud databases, webhooks and payment gateways treated as part of the product — not as an infrastructure afterthought.",
        practice: "Stripe payment splitting in the multi-tenant kiosk; Asaas with PIX, card and bank slip at PurpleTech; Vercel, Supabase and Neon day to day.",
      },
      {
        title: "Interfaces that convert",
        text: "Perceived performance, hybrid rendering (SSR/CSR) with the App Router and responsive design — validated with data, not guesswork.",
        practice: "A kiosk with instant touch response, KPI dashboards for managers at PwC and conversion events with GA4.",
      },
    ],
  },
  stack: {
    label: "Stack",
    title: "Tools of the *trade*.",
    intro:
      "The technologies I build products with, laid out as a mechanical keyboard. Hover or tap the keys to see where I’ve used each one.",
    hintKeys: "On a computer, try typing — Q, W, E… or hit the space bar.",
    promptTitle: "Pick a key",
    promptText: "Every key is a technology. Select one to see the context I use it in.",
    usedAt: "Where I used it",
    keyLabel: "Key",
    listTitle: "Full stack",
    alsoLabel: "Also in the toolbox",
    also: "SQL, Asaas, NextAuth, Google Analytics 4, ETL / Lakehouse and Denodo",
    loading: "Loading 3D keyboard…",
    noWebgl: "Your browser doesn’t support WebGL — the full stack is listed below.",
    categories: {
      language: "Language",
      frontend: "Front-end",
      mobile: "Mobile",
      backend: "Back-end",
      architecture: "Architecture",
      infra: "Infra & Cloud",
      data: "Data",
      payments: "Payments",
      ai: "Artificial Intelligence",
      tools: "Tools",
      brand: "Brand",
      shortcut: "Shortcut",
    },
  },
  contact: {
    label: "Contact",
    title: "Shall we build something *together*?",
    intro: "Whether it’s a new role, a freelance project or simply a good technical conversation.",
    emailLabel: "Email",
    copy: "Copy email",
    copied: "Email copied",
    socialLabel: "Social",
    locationLabel: "Based in",
    location: "São Paulo, Brazil",
    timezone: "UTC−3 · Brasília time",
    availability: "Open to new opportunities",
    globeLabel: "Interactive globe highlighting São Paulo — drag to rotate",
    globeMarker: "São Paulo",
    form: {
      title: "Send a message",
      name: "Name",
      namePlaceholder: "What should I call you?",
      email: "Email",
      emailPlaceholder: "you@company.com",
      topic: "Subject",
      topics: ["Job / recruiting", "Freelance project", "Networking"],
      message: "Message",
      messagePlaceholder: "Tell me a bit about the role or the project…",
      submit: "Send message",
      sending: "Sending…",
      successTitle: "Message sent!",
      successText: "Thanks for reaching out — your message landed in my inbox.",
      sendAnother: "Send another message",
      error: "The message couldn’t be sent right now. Please try again or email me directly.",
      privacy: "Your details are only used to reply to this message.",
    },
  },
  footer: {
    tagline: "Full-stack engineering, from first commit to deployment.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    resumeTitle: "Résumé",
    backToTop: "Back to top",
    rights: "© 2026 Gabriel Mancini Pinheiro. All rights reserved.",
    builtWith: "Built with Next.js, React Three Fiber and Tailwind CSS.",
    localTime: "São Paulo",
  },
  notFound: {
    title: "Page not found",
    text: "The address you tried doesn’t exist or has moved.",
    back: "Back to home",
  },
};

export default en;
