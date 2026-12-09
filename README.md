# Serpa

Minimal Next.js (App Router) app that renders "Hello world" via a client-side fetch from a Postgres-backed API route.

- UI: `src/app/page.tsx` is a client component (`"use client"`) that fetches data in the browser.
- API/DB: `src/app/api/hello/route.ts` reads from Postgres via Prisma (`src/lib/db.ts`).

## Development (Docker Postgres)

Prerequisites: Node.js, Docker.

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open http://localhost:3000. The page fetches `/api/hello`, which reads the greeting from Postgres.

Notes:
- Docker Compose runs Postgres bound to `127.0.0.1:5433` (dev-only). Data is stored in the `postgres_data` volume.
- `db:push` syncs the schema for quick local iteration; `db:seed` is idempotent.

## Production (small VM, bare-metal Postgres)

Run the app on the VM; run Postgres directly on the VM (no Docker for the DB).

1. Install and start Postgres:
```bash
sudo apt install postgresql
sudo systemctl enable --now postgresql
```

2. Create a DB user/database (keep it local-only):
```bash
sudo -u postgres createuser serpa
sudo -u postgres createdb serpa -O serpa
sudo -u postgres psql -c "ALTER USER serpa WITH PASSWORD 'CHANGE_ME';"
```
Keep Postgres listening on localhost only (default) and restrict `pg_hba.conf` to local connections.

3. Configure the app:
```bash
cp .env.production.example .env
# edit .env and set a real DATABASE_URL/password
npm ci
npm run build
npm run db:migrate:deploy
npm run db:seed
npm run start
```

4. Backups (recommended): schedule `pg_dump` to a file and copy it off the VM, e.g.
```bash
pg_dump "$DATABASE_URL" > /var/backups/serpa-$(date +%F).sql
```

## Scripts

- `npm run dev` - start dev server
- `npm run build` / `npm run start` - production build/run
- `npm run lint` - lint
- `npm run db:push` - sync schema (dev)
- `npm run db:migrate:deploy` - apply migrations (prod)
- `npm run db:seed` - seed greeting (idempotent)
