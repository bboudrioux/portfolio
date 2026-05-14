export interface Project {
  id: number;
  title: string;
  slug: string;
  thumb: "th-v" | "th-t" | "th-a" | "th-c";
  emoji: string;
  url: string;
  git: string;
  desc: string;
  descEn: string;
  tags: { l: string; c: "v" | "t" | "a" | "g" }[];
  details: { l: string; v: string }[];
  meta: { val: string; key: string }[];
  images: { desktop: string[]; mobile: string[] };
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "StackMap",
    slug: "stackmap",
    thumb: "th-v",
    emoji: "⬡",
    url: "stackmap.creativebrain.fr",
    git: "github.com/bboudrioux/stackmap",
    desc: "Génère des schémas d'infra professionnels depuis un tfstate.json ou docker-compose.yml en 30 secondes. Export PDF/PNG pour COMEX et audits ISO 27001. Parsing multi-provider AWS, GCP, Azure, OVH.",
    descEn:
      "Generates professional infrastructure diagrams from a tfstate.json or docker-compose.yml in 30 seconds. PDF/PNG export for COMEX and ISO 27001 audits. Multi-provider parsing: AWS, GCP, Azure, OVH.",
    tags: [
      { l: "Next.js 15", c: "v" },
      { l: "NestJS", c: "v" },
      { l: "Terraform", c: "t" },
      { l: "Clerk", c: "a" },
      { l: "Stripe", c: "g" },
      { l: "Bull", c: "t" },
      { l: "PostgreSQL", c: "g" },
      { l: "Redis", c: "t" },
    ],
    details: [
      { l: "Parser", v: "tfstate + docker-compose" },
      { l: "Providers", v: "AWS · GCP · Azure · OVH" },
      { l: "Export", v: "PDF · PNG haute qualité" },
      { l: "Plans", v: "FREE · PRO · TEAM · ENTERPRISE" },
      { l: "Auth", v: "Clerk (SSO Enterprise)" },
      { l: "Queue", v: "Bull 4 + Redis 7" },
    ],
    meta: [
      { val: "4", key: "providers" },
      { val: "PDF+PNG", key: "export" },
      { val: "Stripe", key: "billing" },
    ],
    images: {
      desktop: ["home-desktop.png", "schema-desktop.png", "upload-desktop.png"],
      mobile: ["dashboard-mobile.webp"],
    },
  },
  {
    id: 2,
    title: "Mixit",
    slug: "mixit",
    thumb: "th-t",
    emoji: "🍳",
    url: "mixit.creativebrain.fr",
    git: "github.com/bboudrioux/mixit",
    desc: "PWA culinaire qui transforme vos ingrédients disponibles en recettes personnalisées. Algorithme de matching scoring 0–100, notifications Web Push VAPID, mode offline Workbox + IndexedDB.",
    descEn:
      "Culinary PWA that turns your available ingredients into personalized recipes. Matching algorithm with 0–100 scoring, Web Push VAPID notifications, offline mode via Workbox + IndexedDB.",
    tags: [
      { l: "Next.js 14", c: "v" },
      { l: "NestJS", c: "v" },
      { l: "Redis", c: "t" },
      { l: "BullMQ", c: "t" },
      { l: "PWA", c: "a" },
      { l: "PostgreSQL", c: "g" },
      { l: "Nginx", c: "g" },
    ],
    details: [
      { l: "Auth", v: "JWT + Refresh (httpOnly)" },
      { l: "Cache/Queue", v: "Redis 7 + BullMQ" },
      { l: "Notifs", v: "Web Push VAPID" },
      { l: "Offline", v: "Workbox + IndexedDB" },
      { l: "Matching", v: "Score 0–100 + mode strict" },
      { l: "Infra", v: "Docker + Nginx + Let's Encrypt" },
    ],
    meta: [
      { val: "100%", key: "offline" },
      { val: "VAPID", key: "push" },
      { val: "Score 0–100", key: "matching" },
    ],
    images: {
      desktop: ["home-desktop.png"],
      mobile: [
        "dashboard-mobile.webp",
        "login-mobile.webp",
        "profil-mobile.webp",
      ],
    },
  },
  {
    id: 3,
    title: "lvlup",
    slug: "lvlup",
    thumb: "th-a",
    emoji: "💪",
    url: "lvlup.creativebrain.fr",
    git: "github.com/bboudrioux/lvlup",
    desc: "Compagnon de suivi sportif : journal d'entraînements hebdomadaire, templates réutilisables, feedback post-séance, récapitulatif mensuel et conseils IA personnalisés via Groq.",
    descEn:
      "Sports tracking companion: weekly training journal, reusable templates, post-session feedback, monthly recap, and personalized AI tips via Groq.",
    tags: [
      { l: "Next.js 15", c: "v" },
      { l: "NestJS", c: "v" },
      { l: "Prisma", c: "t" },
      { l: "NextAuth", c: "a" },
      { l: "Groq AI", c: "g" },
      { l: "Framer Motion", c: "v" },
      { l: "shadcn/ui", c: "g" },
    ],
    details: [
      { l: "Auth", v: "NextAuth JWT RS256" },
      { l: "ORM", v: "Prisma + PostgreSQL 16" },
      { l: "IA", v: "Groq — conseils personnalisés" },
      { l: "Tests", v: "Vitest (front) + Jest (back)" },
      { l: "Infra", v: "Docker Compose" },
      { l: "UI", v: "shadcn/ui + Framer Motion" },
    ],
    meta: [
      { val: "RS256", key: "JWT" },
      { val: "Groq AI", key: "tips" },
      { val: "Docker", key: "infra" },
    ],
    images: {
      desktop: ["home-desktop.png", "journal-desktop.png"],
      mobile: [
        "dashboard-mobile.webp",
        "home-mobile.webp",
        "login-mobile.webp",
        "recap-mobile.webp",
      ],
    },
  },
  {
    id: 4,
    title: "dataShare",
    slug: "datashare",
    thumb: "th-c",
    emoji: "📁",
    url: "datashare.creativebrain.fr",
    git: "github.com/bboudrioux/datashare",
    desc: "Plateforme de partage de fichiers sécurisée jusqu'à 1 Go. Expiration automatique, protection par mot de passe, contrôle d'accès RBAC, cron de nettoyage toutes les heures.",
    descEn:
      "Secure file sharing platform supporting files up to 1 GB. Auto-expiration, password protection, RBAC access control, and hourly cleanup cron job.",
    tags: [
      { l: "NestJS", c: "v" },
      { l: "React", c: "v" },
      { l: "Prisma", c: "t" },
      { l: "Passport-JWT", c: "a" },
      { l: "Docker", c: "g" },
      { l: "PostgreSQL", c: "t" },
      { l: "Multer", c: "g" },
    ],
    details: [
      { l: "Upload", v: "Multer · jusqu'à 1 Go" },
      { l: "Auth", v: "Passport-JWT + RBAC" },
      { l: "Expiration", v: "Cron job + TTL custom" },
      { l: "Sécurité", v: "Mot de passe chiffré" },
      { l: "Infra", v: "Docker & Docker Compose" },
      { l: "API Docs", v: "Swagger /api/docs" },
    ],
    meta: [
      { val: "1 Go", key: "max upload" },
      { val: "RBAC", key: "access" },
      { val: "Auto", key: "cleanup" },
    ],
    images: {
      desktop: ["home-desktop.png", "dashboard-desktop.png"],
      mobile: [
        "dashboard-mobile.webp",
        "home-mobile.webp",
        "login-mobile.webp",
        "upload-mobile.webp",
      ],
    },
  },
];
