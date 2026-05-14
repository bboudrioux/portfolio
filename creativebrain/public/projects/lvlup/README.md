# lvlup — Suivi sportif

Compagnon de suivi d'activité sportive : journal d'entraînements, modèles réutilisables, feedback post-séance et récapitulatif mensuel.

---

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | Next.js 15, React 19, Tailwind CSS, shadcn/ui, Framer Motion |
| Backend | NestJS 10, Prisma ORM |
| Base de données | PostgreSQL 16 |
| Auth | NextAuth.js (JWT RS256) |
| Infra | Docker / Docker Compose |

---

## Prérequis

- [Docker](https://docs.docker.com/get-docker/) ≥ 24
- [Docker Compose](https://docs.docker.com/compose/) ≥ 2.20
- [Node.js](https://nodejs.org/) ≥ 20 (uniquement pour le développement sans Docker)
- [OpenSSL](https://www.openssl.org/) (pour générer les clés JWT)

---

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/bboudrioux/lvlup.git
cd lvlup
```

### 2. Générer les clés JWT

```bash
openssl genrsa -out private.pem 2048
openssl rsa -in private.pem -pubout -out public.pem
```

### 3. Créer le fichier `.env`

```bash
cp .env.example .env
```

Puis renseigner les variables :

```env
# Clés JWT encodées en base64
JWT_PRIVATE_KEY_BASE64=$(base64 -w 0 private.pem)
JWT_PUBLIC_KEY_BASE64=$(base64 -w 0 public.pem)

# NextAuth
NEXTAUTH_SECRET=une_chaine_aleatoire_longue

# Groq AI (optionnel — pour les conseils personnalisés)
APP_GROQ=votre_cle_groq
```

### 4. Lancer avec Docker Compose

```bash
docker compose up --build
```

Le premier démarrage effectue automatiquement :
- les migrations Prisma
- le seed (sports et conseils)

| Service | URL |
|---------|-----|
| Application | http://localhost:3000 |
| API | http://localhost:3001 |

---

## Développement sans Docker

### Backend

```bash
cd server
npm install
# Adapter DATABASE_URL dans un .env local
npx prisma migrate dev
npx ts-node prisma/seed.ts
npm run dev
```

### Frontend

```bash
cd client
npm install
# Adapter les variables dans .env.local
npm run dev
```

Variables d'environnement client (`.env.local`) :

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=une_chaine_aleatoire_longue
API_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## Structure du projet

```
lvlup/
├── client/                  # Next.js frontend
│   ├── app/
│   │   ├── (app)/           # Pages protégées (journal, récap, profil…)
│   │   ├── (auth)/          # Login / Register
│   │   ├── (onboarding)/    # Parcours d'inscription
│   │   └── (public)/        # Landing page
│   ├── components/
│   │   ├── features/        # Composants métier
│   │   ├── layout/          # Sidebar, fond animé, providers
│   │   └── ui/              # Composants shadcn/ui
│   └── hooks/               # React Query hooks
├── server/                  # NestJS backend
│   ├── src/
│   │   ├── auth/            # Authentification JWT
│   │   ├── trainings/       # Entraînements
│   │   ├── feedbacks/       # Feedbacks post-séance
│   │   ├── templates/       # Modèles d'entraînement
│   │   ├── sports/          # Sports disponibles
│   │   └── users/           # Profil & récapitulatif
│   └── prisma/
│       ├── schema.prisma
│       └── seed.ts
└── docker-compose.yml
```

---

## Fonctionnalités

- **Journal** — planifier et suivre ses séances semaine par semaine
- **Modèles** — créer des templates réutilisables pour ses entraînements récurrents
- **Feedback** — évaluer chaque séance (ressenti, difficulté, durée réelle)
- **Validation** — marquer une activité comme réalisée
- **Récapitulatif** — visualiser son activité par sport sur le mois en cours ou le mois précédent
- **Conseils** — tips personnalisés selon le contexte (entraînement ou repos)
- **Dark mode** — thème clair et sombre avec palette violet/indigo

---

## Tests

```bash
# Frontend (Vitest)
cd client && npm run test

# Backend (Jest)
cd server && npm run test
```

---

## Licence

MIT
