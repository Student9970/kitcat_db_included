# KitCat Journal

A production-ready, SEO-focused niche blogging platform built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **MDX**. It includes a **database-backed admin panel** for creating and managing posts, with deployment on **Cloudflare Workers** via OpenNext.

Starting niche: **cats** — but the architecture supports any future niche by updating site config and categories.

## Tech stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- MDX via `next-mdx-remote` + MDXEditor (admin)
- Cloudflare D1 (posts) + R2 (image uploads)
- OpenNext Cloudflare adapter
- JWT session auth for admin

## Installation

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your-secure-password
SESSION_SECRET=long-random-secret-string
```

Initialize the local database (imports existing MDX + creates admin user):

```bash
npm run db:setup
```

Start the dev server:

```bash
npm run dev
```

- **Site:** [http://localhost:3000](http://localhost:3000)
- **Admin:** [http://localhost:3000/admin/login/](http://localhost:3000/admin/login/)

## Admin panel

| Route | Purpose |
|-------|---------|
| `/admin/login/` | Sign in |
| `/admin/posts/` | List, search, edit, delete posts |
| `/admin/posts/new/` | Create a post |
| `/admin/posts/[id]/edit/` | Edit a post |
| `/admin/posts/[id]/preview/` | Live preview (drafts included) |

### Admin features

- Create, edit, and delete posts
- Draft / publish workflow
- Rich MDX editor (MDXEditor)
- Featured image upload (local `public/uploads/` in dev, R2 in production)
- FAQ builder, SEO fields, author metadata
- Auto-regenerates search index + RSS on publish

## Adding content

### Via admin (recommended)

1. Sign in at `/admin/login/`
2. Click **New post**
3. Fill in fields and publish or save as draft

### Via MDX files (legacy import)

MDX files in `content/` can be imported once with:

```bash
npm run db:migrate
```

After migration, the database is the source of truth.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development |
| `npm run build` | Next.js production build |
| `npm run build:cloudflare` | OpenNext build for Cloudflare |
| `npm run preview` | Build + preview on Cloudflare runtime |
| `npm run deploy` | Build + deploy to Cloudflare |
| `npm run db:setup` | Import MDX, seed admin, generate search/RSS |
| `npm run db:migrate` | Import MDX files into database |
| `npm run db:seed` | Create first admin user |
| `npm run generate` | Regenerate search index + RSS |

## Deployment (Cloudflare)

### 1. Create Cloudflare resources

```bash
npx wrangler d1 create kitcat-db
npx wrangler r2 bucket create kitcat-media
```

Update `wrangler.toml` with your D1 `database_id` if needed.

### 2. Apply database migrations

```bash
npx wrangler d1 migrations apply kitcat-db --remote
```

### 3. Set secrets / env vars

In the Cloudflare dashboard (or via Wrangler):

- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (for initial `npm run db:seed` only)
- `SESSION_SECRET`
- `R2_PUBLIC_URL` (public R2 custom domain or worker route)

### 4. Deploy

```bash
npm run deploy
```

Or configure CI with:

- **Build command:** `npm run build:cloudflare`
- **Deploy command:** `npx wrangler deploy`

### 5. Seed production database

Run once after deploy:

```bash
npx wrangler d1 execute kitcat-db --remote --command "SELECT COUNT(*) FROM admin_users"
```

If empty, run migrate + seed against remote D1 (or use wrangler to execute SQL).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL |
| `ADMIN_EMAIL` | Setup | First admin email |
| `ADMIN_PASSWORD` | Setup | First admin password (seed only) |
| `SESSION_SECRET` | Yes | JWT signing secret |
| `R2_PUBLIC_URL` | Production | Public base URL for uploaded images |
| `USE_LOCAL_DB` | No | Force JSON file DB (set `true` for local-only) |

## Folder structure

```text
kitcat/
├── content/              # Legacy MDX (import via db:migrate)
├── migrations/           # D1 SQL migrations
├── public/uploads/       # Local dev image uploads
├── scripts/              # db:setup, seed, migrate, generate
├── src/
│   ├── app/
│   │   ├── admin/        # Admin panel routes
│   │   └── api/          # Auth + CRUD APIs
│   ├── components/admin/ # Admin UI
│   └── lib/db/           # D1 + local JSON data layer
├── .data/                # Local JSON database (gitignored)
├── open-next.config.ts
└── wrangler.toml
```

## Documentation

See [TECHNICAL.md](./TECHNICAL.md) for full architecture documentation.

## License

MIT
