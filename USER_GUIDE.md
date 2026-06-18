# KitCat Journal — Complete User Guide

A simple, step-by-step guide to using **KitCat Journal**: a cat-care blogging platform with a public website and a built-in admin panel for writing and publishing articles.

---

## Table of contents

1. [What is this app?](#1-what-is-this-app)
2. [How the app is organized](#2-how-the-app-is-organized)
3. [First-time setup](#3-first-time-setup)
4. [Signing in to the admin panel](#4-signing-in-to-the-admin-panel)
5. [Using the public website](#5-using-the-public-website)
6. [Managing posts in the admin panel](#6-managing-posts-in-the-admin-panel)
7. [Creating a new article (step by step)](#7-creating-a-new-article-step-by-step)
8. [Draft vs published](#8-draft-vs-published)
9. [Images and the rich text editor](#9-images-and-the-rich-text-editor)
10. [Search, RSS, and SEO](#10-search-rss-and-seo)
11. [Customizing your site](#11-customizing-your-site)
12. [Useful commands (cheat sheet)](#12-useful-commands-cheat-sheet)
13. [Going live on Cloudflare](#13-going-live-on-cloudflare)
14. [Troubleshooting](#14-troubleshooting)

---

## 1. What is this app?

**KitCat Journal** is a niche blog platform. It has two main parts:

| Part | Who uses it | URL (local) |
|------|-------------|-------------|
| **Public site** | Visitors & readers | http://localhost:3000 |
| **Admin panel** | You (the editor) | http://localhost:3000/admin/login/ |

You write articles in the admin panel. Visitors read them on the public site.

```mermaid
flowchart LR
    subgraph You
        A[Admin Panel]
    end
    subgraph Visitors
        B[Public Website]
    end
    subgraph Storage
        C[(Database)]
        D[Images]
    end

    A -->|Create / edit posts| C
    A -->|Upload images| D
    C -->|Published articles| B
    D -->|Featured images| B
```

---

## 2. How the app is organized

### Public pages (what visitors see)

```mermaid
flowchart TD
    Home["/  Homepage"]
    Blog["/blog/  All articles"]
    Article["/blog/[slug]/  Single article"]
    Category["/category/[slug]/  Category listing"]
    About["/about/"]
    Contact["/contact/"]
    Privacy["/privacy/"]
    Disclaimer["/disclaimer/"]

    Home --> Blog
    Home --> Category
    Blog --> Article
    Category --> Article
```

### Admin pages (what you use to manage content)

```mermaid
flowchart TD
    Login["/admin/login/  Sign in"]
    Posts["/admin/posts/  Post list"]
    New["/admin/posts/new/  Create post"]
    Edit["/admin/posts/[id]/edit/  Edit post"]
    Preview["/admin/posts/[id]/preview/  Preview post"]

    Login --> Posts
    Posts --> New
    Posts --> Edit
    Posts --> Preview
    Edit --> Preview
```

### Where data lives

| What | Local development | Production (Cloudflare) |
|------|-------------------|-------------------------|
| Posts & admin users | `.data/kitcat.json` | Cloudflare D1 database |
| Uploaded images | `public/uploads/` | Cloudflare R2 bucket |
| Search index | `src/data/search-index.json` | Same file (regenerated on publish) |
| RSS feed | `public/feed.xml` | Same file (regenerated on publish) |

---

## 3. First-time setup

Follow these steps once on your computer.

### Step 1 — Install dependencies

```bash
npm install
```

### Step 2 — Create your environment file

Copy the example file and edit it:

```bash
cp .env.example .env.local
```

Open `.env.local` and set these values:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-me
SESSION_SECRET=replace-with-a-long-random-string
```

| Variable | What it does |
|----------|--------------|
| `NEXT_PUBLIC_SITE_URL` | Your site’s base URL |
| `ADMIN_EMAIL` | Email you use to sign in (created on first setup) |
| `ADMIN_PASSWORD` | Password for first admin account (seed only) |
| `SESSION_SECRET` | Keeps your admin login session secure |

> **Important:** `ADMIN_EMAIL` and `ADMIN_PASSWORD` are only used when you run the database setup. They are **not** stored in plain text — only a secure hash is saved.

### Step 3 — Initialize the database

This command does three things in one go:

1. Imports sample articles from the `content/` folder
2. Creates your admin account
3. Builds the search index and RSS feed

```bash
npm run db:setup
```

```mermaid
flowchart LR
    A[npm run db:setup] --> B[Import MDX files]
    B --> C[Create admin user]
    C --> D[Generate search + RSS]
    D --> E[Ready to use]
```

### Step 4 — Start the app

```bash
npm run dev
```

Open your browser:

- **Public site:** http://localhost:3000
- **Admin login:** http://localhost:3000/admin/login/

Sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in `.env.local`.

---

## 4. Signing in to the admin panel

1. Go to **http://localhost:3000/admin/login/**
2. Enter your **email** and **password**
3. Click **Sign in**

After login you land on the **Posts** page.

```mermaid
sequenceDiagram
    participant You
    participant Login as /admin/login/
    participant API as Auth API
    participant Posts as /admin/posts/

    You->>Login: Enter email + password
    Login->>API: POST /api/auth/login/
    API-->>Login: Session cookie
    Login->>Posts: Redirect
    You->>Posts: Manage articles
```

**Logout:** Click **Logout** in the top-right of the admin header.

**Protected routes:** Any `/admin/...` page (except login) requires you to be signed in. If your session expires, you are redirected back to login.

---

## 5. Using the public website

### Homepage (`/`)

The homepage shows:

- A **hero** section with site title and search bar
- One **featured article** (if you marked a post as “Feature on homepage”)
- **Latest articles** (6 most recent published posts)
- **Popular categories** (Cats, Health, Nutrition, Behavior)
- A **newsletter signup** form (placeholder — not connected to email yet)

### Header navigation

From the top bar visitors can:

- Browse **Articles** (`/blog/`)
- Jump to **category** pages (Cats, Health, Nutrition, Behavior)
- Read **About** (`/about/`)
- **Search** articles (type in the search box)
- Toggle **light / dark** theme

### Blog listing (`/blog/`)

Shows all **published** articles with pagination (6 per page by default).

### Single article (`/blog/your-article-slug/`)

Each article page includes:

- Title, date, category, featured image
- Full article content (formatted from MDX)
- Table of contents (auto-generated from headings)
- Author section
- FAQ section (if you added FAQs in admin)
- Related posts
- Previous / next article links
- Social share buttons

### Category pages (`/category/cats/`, etc.)

Lists all published posts in that category.

### Other pages

| Page | Purpose |
|------|---------|
| `/about/` | About the site |
| `/contact/` | Contact form (placeholder — connect to your email service before launch) |
| `/privacy/` | Privacy policy |
| `/disclaimer/` | Disclaimer |

### RSS feed

Readers can subscribe at: **http://localhost:3000/feed.xml**

---

## 6. Managing posts in the admin panel

After signing in, you see the **Posts** list.

### Post list features

| Action | How |
|--------|-----|
| **Search** | Type in the search box (matches title, slug, category) |
| **New post** | Click the **New post** button |
| **Preview** | Click **Preview** on a row |
| **Edit** | Click **Edit** on a row |
| **Delete** | Click **Delete** — you must confirm |

Each row shows:

- **Title** and URL slug
- **Category**
- **Status** — Draft or Published
- **Published date**

### Admin navigation

| Link | Goes to |
|------|---------|
| **Posts** | Post list |
| **New Post** | Create form |
| **View site** | Opens the public homepage in a new context |
| **Logout** | Ends your session |

---

## 7. Creating a new article (step by step)

Go to **Admin → New Post** (`/admin/posts/new/`).

The form is split into sections:

### Basics

| Field | Required | Tips |
|-------|----------|------|
| **Title** | Yes | The headline readers see |
| **Slug** | Yes | URL path, e.g. `why-cats-purr` → `/blog/why-cats-purr/` |
| **Category** | Yes | Cats, Health, Nutrition, or Behavior |
| **Status** | Yes | Draft or Published |
| **Publish date** | Yes | Shown on the article; affects sort order |
| **Tags** | No | Comma-separated, e.g. `kittens, behavior, tips` |
| **Description** | Yes | Short summary (used in cards and SEO) |
| **Feature on homepage** | No | Check to show as the main featured article |

### Featured image

- Click **Upload image** to pick a file from your computer, **or**
- Paste an image URL directly

In local dev, uploads are saved to `public/uploads/`.

### Content

Use the rich text editor to write your article. Toolbar options:

- Undo / Redo
- **Bold**, *Italic*, Underline
- Heading types (H1, H2, H3, etc.)
- Bullet and numbered lists
- Links

The editor saves content as **Markdown/MDX**, which renders nicely on the public site.

### Author

| Field | Notes |
|-------|-------|
| **Name** | Defaults to “KitCat Editorial Team” |
| **Avatar URL** | Path or URL to author image |
| **Bio** | Short author description |

### FAQ

Click **Add FAQ** to add question/answer pairs. These appear on the article page and help with SEO (structured data).

Empty FAQ rows are ignored when you save.

### SEO

| Field | Notes |
|-------|-------|
| **SEO title** | Optional override for browser tab / Google title |
| **SEO description** | Optional override for search result snippet |

If left blank, the regular title and description are used.

### Save

Click **Create post** (or **Update post** when editing).

You are returned to the post list. If the post is **Published**, it appears on the public site within about a minute (pages refresh automatically).

```mermaid
flowchart TD
    A[Fill in Basics] --> B[Add featured image]
    B --> C[Write content]
    C --> D[Set author + FAQ + SEO]
    D --> E{Status?}
    E -->|Draft| F[Save — only visible in admin]
    E -->|Published| G[Save — live on public site]
    G --> H[Search index + RSS updated automatically]
```

---

## 8. Draft vs published

| Status | Admin panel | Public site | Search index |
|--------|-------------|-------------|--------------|
| **Draft** | Visible | Hidden | Not included |
| **Published** | Visible | Visible | Included |

**Workflow tip:**

1. Create a post as **Draft**
2. Use **Preview** to check how it looks
3. Change status to **Published** and save when ready

**Preview** (`/admin/posts/[id]/preview/`) shows the full article layout even for drafts — only you can see it while logged in.

---

## 9. Images and the rich text editor

### Featured image (top of article)

Use the **Featured image** section in the post form.

### Images inside article content

In the rich text editor, use the **Create link** tool for external images, or write standard Markdown:

```markdown
![Alt text describing the image](/uploads/your-image.jpg)
```

### Where uploads go

| Environment | Storage location |
|-------------|------------------|
| Local (`npm run dev`) | `public/uploads/` |
| Cloudflare production | R2 bucket (`kitcat-media`) |

---

## 10. Search, RSS, and SEO

### Search

The site search bar uses a pre-built index (`src/data/search-index.json`). It searches:

- Title
- Description
- Tags
- Category

The index is **regenerated automatically** when you publish or update a post. You can also rebuild it manually:

```bash
npm run generate
```

### RSS

Available at `/feed.xml`. Also regenerated on publish.

### Built-in SEO features

Each article automatically gets:

- Page title and meta description
- Open Graph tags (for social sharing)
- JSON-LD structured data (Article, Breadcrumb, FAQ)
- `sitemap.xml` and `robots.txt`

Optional analytics (set in `.env.local`):

- Google Analytics (`NEXT_PUBLIC_GA_ID`)
- Google Search Console verification (`NEXT_PUBLIC_GSC_VERIFICATION`)
- Microsoft Clarity (`NEXT_PUBLIC_CLARITY_ID`)

---

## 11. Customizing your site

### Site name, categories, and author

Edit **`src/config/site.ts`**:

- Site name and tagline
- Description
- Author defaults
- Social links
- **Categories** (add, rename, or remove)
- Posts per page
- Ads (disabled by default)

After changing categories, use matching category slugs when creating posts.

### Styling

The app uses **Tailwind CSS v4**. Global styles are in `src/app/globals.css`.

### Sample content

Pre-loaded articles live in `content/` as MDX files. They are imported once via `npm run db:migrate`. After that, the **database is the source of truth** — edit posts in the admin panel, not the MDX files.

### Contact & newsletter forms

These are **UI placeholders**. Before launch, connect them to your email provider (e.g. Mailchimp, Resend, Formspree).

---

## 12. Useful commands (cheat sheet)

| Command | When to use it |
|---------|----------------|
| `npm run dev` | Start local development server |
| `npm run db:setup` | First-time setup (import + admin + search/RSS) |
| `npm run db:seed` | Create admin user only (if DB exists but no admin) |
| `npm run db:migrate` | Re-import MDX files from `content/` |
| `npm run generate` | Rebuild search index and RSS feed |
| `npm run build` | Production build (standard Next.js) |
| `npm run build:cloudflare` | Build for Cloudflare Workers |
| `npm run preview` | Test Cloudflare build locally |
| `npm run deploy` | Deploy to Cloudflare |

---

## 13. Going live on Cloudflare

High-level deployment steps:

```mermaid
flowchart TD
    A[Create D1 database] --> B[Create R2 bucket]
    B --> C[Apply SQL migrations]
    C --> D[Set secrets in Cloudflare]
    D --> E[npm run deploy]
    E --> F[Seed admin + import content]
    F --> G[Live site]
```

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

### 3. Set environment variables in Cloudflare

| Variable | Required |
|----------|----------|
| `NEXT_PUBLIC_SITE_URL` | Yes — your live domain |
| `SESSION_SECRET` | Yes |
| `R2_PUBLIC_URL` | Yes — public URL for uploaded images |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | For initial seed only |

### 4. Deploy

```bash
npm run deploy
```

### 5. Seed production data

Run migrate and seed against your remote D1 database so posts and your admin account exist in production.

For deeper technical details, see [TECHNICAL.md](./TECHNICAL.md).

---

## 14. Troubleshooting

### “Invalid credentials” at login

- Confirm you ran `npm run db:setup` or `npm run db:seed`
- Use the same email/password from `.env.local`
- If you changed `.env.local` **after** seeding, the old password still applies — re-seed only works when **no** admin exists yet

### Admin pages redirect to login immediately

- Check that `SESSION_SECRET` is set in `.env.local`
- Clear browser cookies for localhost and try again

### Posts don’t appear on the public site

- Status must be **Published** (not Draft)
- Wait up to ~60 seconds (pages cache briefly), or restart `npm run dev`
- Run `npm run generate` to refresh the search index

### Search doesn’t find my new article

- Only **published** posts are indexed
- Run `npm run generate` if search still seems stale

### Image upload fails

- In local dev, ensure the `public/uploads/` folder is writable
- In production, confirm R2 bucket and `R2_PUBLIC_URL` are configured

### `db:seed` says “Admin user already exists”

That’s normal — it only creates the first admin once. To change the password you must update the database directly or reset `.data/kitcat.json` in local dev (this deletes all local data).

### Forgot admin password (local dev only)

1. Stop the dev server
2. Delete `.data/kitcat.json`
3. Run `npm run db:setup` again with new credentials in `.env.local`

---

## Quick reference card

```
┌─────────────────────────────────────────────────────────────┐
│  KITCAT JOURNAL — QUICK REFERENCE                           │
├─────────────────────────────────────────────────────────────┤
│  Public site     →  http://localhost:3000                   │
│  Admin login     →  http://localhost:3000/admin/login/      │
│  RSS feed        →  http://localhost:3000/feed.xml          │
├─────────────────────────────────────────────────────────────┤
│  First setup     →  npm install → cp .env.example .env.local│
│                    → npm run db:setup → npm run dev         │
├─────────────────────────────────────────────────────────────┤
│  Write article   →  Admin → New Post → fill form → Save     │
│  Publish         →  Set Status = Published → Save           │
│  Preview draft   →  Posts → Preview                         │
└─────────────────────────────────────────────────────────────┘
```

---

*For architecture and developer documentation, see [TECHNICAL.md](./TECHNICAL.md) and [README.md](./README.md).*
