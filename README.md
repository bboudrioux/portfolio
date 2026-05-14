# CreativeBrain — Portfolio

Personal portfolio deployed at [creativebrain.fr](https://creativebrain.fr).

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 App Router (`output: standalone`) |
| Rendering | SSG + `'use client'` for canvas/interactions |
| TypeScript | Strict mode |
| CSS | CSS Modules + global design tokens |
| Fonts | Syne · Inter · JetBrains Mono |
| Container | Docker (node:20-alpine multistage) |
| Registry | GHCR (`ghcr.io/bboudrioux/creativebrain`) |
| Reverse proxy | Nginx + Let's Encrypt (certbot) |
| Infra | Ansible — VPS OVH (Ubuntu) |

## Project structure

```
porfolio/
├── creativebrain/          # Next.js app
│   ├── app/                # App Router — layout, page, globals.css
│   ├── components/         # SpaceCanvas, Nav, pages/, skills/, …
│   ├── context/            # AppContext (page, lang, warp)
│   ├── data/               # projects, experience, skills, i18n
│   ├── hooks/              # useLang, useWarp, useCountUp
│   ├── lib/                # warpEngine, spaceEngine (pure canvas logic)
│   └── Dockerfile.prod
└── infra/
    └── ansible/
        ├── playbooks/      # deploy.yml
        ├── roles/          # system, docker, nginx, certbot, apps
        └── inventory/      # hosts
```

## Local dev

```bash
cd creativebrain
npm install
npm run dev        # http://localhost:3000
```

## Production build (Docker)

```bash
cd creativebrain
docker build -f Dockerfile.prod -t creativebrain .
```

## Deploy

Requires `infra/ansible/secrets.yml` (gitignored) with GHCR credentials.

```bash
cd infra/ansible
ansible-playbook playbooks/deploy.yml -i inventory/hosts
```

The playbook:
1. Provisions system packages + Docker on the VPS
2. Builds and pushes the Docker image to GHCR
3. Deploys via `docker stack deploy` with dynamic port allocation (8100-8199)
4. Configures Nginx as reverse proxy
5. Issues Let's Encrypt certificate via certbot (webroot challenge)

## License

MIT
