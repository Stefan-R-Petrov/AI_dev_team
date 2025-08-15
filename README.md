# AI-Dev Team Starter (WSL + Docker Desktop)

Minimal setup for a 1-person team (you = PM+QA) + AI Dev agent.

## What’s inside
- Monorepo (`npm` workspaces)
- API: Fastify + TypeScript + Vitest
- Devcontainer (Node 22) – consistent dev environment
- Docker Compose (Postgres service)
- GitHub Actions CI (lint → test → build)
- Docs: Task spec template for your AI agent

## Quick start (WSL)
1) Unzip the project somewhere in your WSL home (e.g. `~/projects/ai-dev-team-starter`).
2) Open in VS Code and **Reopen in Container** (requires “Dev Containers” extension).
3) Install deps:
   ```bash
   npm install
   ```
4) (Optional) Start Postgres:
   ```bash
   docker compose up -d db
   ```
5) Run API in dev:
   ```bash
   npm run dev
   ```
   API: http://localhost:3001/health → `{ ok: true }`

## GitHub CI
- Create a new GitHub repo and push this folder.
- CI will run on every PR and on pushes to `main`.

## Next steps
- Create a GitHub Project board (Backlog → In Progress → PR → QA → Done).
- Use `/docs/TASK_SPEC_EXAMPLE.md` to assign tickets to your AI dev agent.
- Add Playwright e2e in `/tests/e2e` (scaffold is ready to extend).

---

### Troubleshooting
- If **Reopen in Container** is missing, ensure Docker Desktop (with WSL 2 backend) and VS Code “Dev Containers” extension are installed.
- If ports are blocked, stop other local services on 3001/5432 or change ports.
