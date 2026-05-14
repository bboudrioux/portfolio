# StackMap

Génère un schéma d'infrastructure professionnel à partir d'un `tfstate.json` ou d'un `docker-compose.yml` — en moins de 30 secondes, exportable en PDF ou PNG.

Conçu pour les équipes DevOps qui doivent documenter leur infrastructure pour des interlocuteurs non-techniques (COMEX, DAF, audits ISO 27001).

---

## Fonctionnalités

- **Upload en un clic** — glisser-déposer un `tfstate.json` ou `docker-compose.yml`
- **Parsing multi-provider** — AWS, GCP, Azure, OVH, Docker, Kubernetes
- **Deux modes de rendu** — technique complet ou vue simplifiée (masque les ressources IAM, subnets, etc.)
- **Export PDF & PNG** — haute qualité, prêt pour slides COMEX ou dossiers d'appels d'offres
- **Historique des générations** — organisé par workspace
- **Webhooks CI** — déclencher une génération depuis un pipeline
- **Plans tarifaires** — FREE · PRO · TEAM · ENTERPRISE

---

## Architecture

Monorepo npm workspaces avec quatre packages partagés et deux applications.

```
stackmap/
├── apps/
│   ├── api/          # NestJS + Fastify — REST API, jobs Bull, Prisma
│   └── web/          # Next.js 15 — App Router, Tailwind, Clerk, Stripe
├── packages/
│   ├── types/        # Types TypeScript partagés (InfraGraph, InfraNode, plans…)
│   ├── infra-parser/ # Parseurs tfstate / docker-compose, classification des ressources
│   └── svg-renderer/ # Layout hiérarchique + rendu SVG
└── infra/
    └── ansible/      # Déploiement VPS — Docker, Nginx, Certbot
```

### Stack technique

| Couche | Technologie |
|--------|-------------|
| API | NestJS 10, Fastify, Prisma 5, PostgreSQL 16 |
| Queue | Bull 4, Redis 7 |
| Web | Next.js 15, React 18, Tailwind CSS 3, Zustand |
| Auth | Clerk |
| Paiement | Stripe |
| Stockage fichiers | OVH Object Storage (API S3) |
| Export | Puppeteer (PDF), Sharp (PNG) |
| Déploiement | Docker, Ansible, Nginx, Let's Encrypt |

---

## Plans

| | FREE | PRO | TEAM | ENTERPRISE |
|---|---|---|---|---|
| Générations/mois | 3 | Illimité | Illimité | Illimité |
| Taille max fichier | 1 Mo | 10 Mo | 50 Mo | 100 Mo |
| Export PDF | — | ✓ | ✓ | ✓ |
| Export PNG | ✓ | ✓ | ✓ | ✓ |
| Workspaces | 1 | 3 | 10 | Illimité |
| Historique | 7 jours | 90 jours | 1 an | Illimité |
| Webhook CI | — | ✓ | ✓ | ✓ |
| Branding custom | — | — | ✓ | ✓ |
| SSO | — | — | — | ✓ |

---

## Prérequis

- Node.js ≥ 20
- npm ≥ 10
- Docker + Docker Compose

---

## Développement local

### 1. Cloner et installer les dépendances

```bash
git clone <repo>
cd stackmap
npm install
```

### 2. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Remplir `.env` avec les clés suivantes :

| Variable | Description |
|----------|-------------|
| `CLERK_SECRET_KEY` | Clé secrète Clerk (backend) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clé publique Clerk (frontend) |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe |
| `STRIPE_WEBHOOK_SECRET` | Secret webhook Stripe |
| `STRIPE_PRICE_PRO` | ID price Stripe plan PRO |
| `STRIPE_PRICE_TEAM` | ID price Stripe plan TEAM |
| `STRIPE_PRICE_ENTERPRISE` | ID price Stripe plan ENTERPRISE |
| `OVH_S3_ENDPOINT` | Endpoint OVH Object Storage |
| `OVH_S3_BUCKET` | Nom du bucket (défaut : `stackmap-dev`) |
| `OVH_ACCESS_KEY` | Access key OVH |
| `OVH_SECRET_KEY` | Secret key OVH |

> L'OVH Object Storage est optionnel en dev — les uploads échoueront sans lui, mais le parsing et le rendu SVG fonctionnent.

### 3. Démarrer l'environnement

```bash
docker compose up
```

Docker Compose démarre PostgreSQL, Redis, l'API NestJS et l'app Next.js. Les migrations Prisma sont appliquées automatiquement au démarrage.

| Service | URL |
|---------|-----|
| Web | http://localhost:3000 |
| API | http://localhost:3001 |
| PostgreSQL | localhost:5432 |
| Redis | localhost:6379 |

---

## Commandes utiles

```bash
# Lancer tous les tests
npm test

# Type-check tous les packages
npm run type-check

# Build complet (dans l'ordre des dépendances)
npm run build

# Tests d'un package spécifique
npm test -w @stackmap/infra-parser

# Prisma Studio (explorateur de base de données)
cd apps/api && npx prisma studio
```

---

## Déploiement

Le déploiement cible un VPS via Ansible. Les images Docker sont buildées localement et poussées vers le registry avant l'exécution du playbook.

```bash
# 1. Builder et pousser les images
docker build -t registry.example.com/stackmap-api:latest apps/api
docker build -t registry.example.com/stackmap-web:latest apps/web
docker push registry.example.com/stackmap-api:latest
docker push registry.example.com/stackmap-web:latest

# 2. Déployer via Ansible
cd infra/ansible
ansible-playbook playbooks/deploy.yml -i inventory/production.ini
```

Le playbook configure Docker, Nginx (reverse proxy), et Certbot (HTTPS Let's Encrypt) sur le serveur cible. Les secrets de production sont dans `infra/ansible/secrets.yml` (chiffré via Ansible Vault — ne jamais committer le fichier déchiffré).

---

## Structure des packages

### `@stackmap/infra-parser`

Parse les fichiers source et produit un `InfraGraph` normalisé :

- `TfstateParser` — Terraform `.tfstate` (version ≥ 3), détecte le provider depuis la chaîne de registre
- `DockerComposeParser` — `docker-compose.yml`, extrait les services, volumes et dépendances
- `ResourceClassifier` — mappe chaque type de ressource à une catégorie (`compute`, `database`, `network`, `storage`, `security`, `kubernetes`, `monitoring`, `messaging`, `dns`)

### `@stackmap/svg-renderer`

Prend un `InfraGraph` et produit un SVG :

- `LayoutEngine` — algorithme de layout hiérarchique, positionne les nœuds par couches
- `SvgRenderer` — génère le SVG avec code couleur par catégorie (voir `CATEGORY_COLORS` dans `@stackmap/types`)

### `@stackmap/types`

Types partagés entre l'API et le web : `InfraGraph`, `InfraNode`, `InfraEdge`, `Plan`, `GenerationStatus`, `PLAN_LIMITS`, `CATEGORY_COLORS`.

---

## Variables d'environnement — API

| Variable | Défaut | Description |
|----------|--------|-------------|
| `PORT` | `3001` | Port d'écoute |
| `DATABASE_URL` | — | URL PostgreSQL |
| `REDIS_URL` | — | URL Redis |
| `CLERK_SECRET_KEY` | — | Auth Clerk |
| `STRIPE_SECRET_KEY` | — | Paiements Stripe |
| `STRIPE_WEBHOOK_SECRET` | — | Vérification des webhooks Stripe |
| `STRIPE_PRICE_PRO` | — | ID price PRO |
| `STRIPE_PRICE_TEAM` | — | ID price TEAM |
| `STRIPE_PRICE_ENTERPRISE` | — | ID price ENTERPRISE |
| `OVH_S3_ENDPOINT` | — | Endpoint S3 OVH |
| `OVH_S3_BUCKET` | `stackmap-dev` | Bucket S3 |
| `OVH_ACCESS_KEY` | — | Access key S3 |
| `OVH_SECRET_KEY` | — | Secret key S3 |
| `MAX_FILE_SIZE_MB` | `100` | Limite upload (override par plan) |
| `WEB_URL` | `http://localhost:3000` | Origin autorisée (CORS) |
