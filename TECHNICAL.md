# KitCat Journal — Technical Documentation

**Version:** 0.1.0  
**Last updated:** June 2026  
**Repository:** `kitcat`

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Architecture Overview](#2-architecture-overview)
3. [Technology Stack](#3-technology-stack)
4. [Project Structure](#4-project-structure)
5. [Build Pipeline](#5-build-pipeline)
6. [Routing & Pages](#6-routing--pages)
7. [Content System](#7-content-system)
8. [MDX Rendering Pipeline](#8-mdx-rendering-pipeline)
9. [Component Architecture](#9-component-architecture)
10. [SEO System](#10-seo-system)
11. [Search System](#11-search-system)
12. [RSS Feed](#12-rss-feed)
13. [Styling & Theming](#13-styling--theming)
14. [Monetization Layer](#14-monetization-layer)
15. [Analytics Integration](#15-analytics-integration)
16. [Environment Variables](#16-environment-variables)
17. [Performance Strategy](#17-performance-strategy)
18. [Deployment](#18-deployment)
19. [Extensibility & Niche Migration](#19-extensibility--niche-migration)
20. [Development Workflow](#20-development-workflow)
21. [Limitations & Trade-offs](#21-limitations--trade-offs)
22. [Appendix](#22-appendix)

---

## 1. Executive Summary

**KitCat Journal** is a statically generated, SEO-focused niche blogging platform built with Next.js 16 App Router. It is designed as a **file-based CMS** — content authors add MDX files with YAML frontmatter; the build system automatically generates pages, sitemaps, RSS feeds, and search indexes.

### Design goals

| Goal | Implementation |
|------|----------------|
| Static-first | `output: "export"` — no Node.js runtime required in production |
| SEO excellence | Metadata API, JSON-LD, sitemap, robots.txt, canonical URLs |
| Niche-agnostic | Config-driven categories and branding in `src/config/site.ts` |
| Zero CMS | Local MDX files only |
| Cloudflare-ready | Static export to `out/` with `wrangler.toml` |
| Performance | SSG, font optimization, lazy images, minimal client JS |

### Current state

- **8 sample articles** across 4 categories (`cats`, `health`, `nutrition`, `behavior`)
- **23 prerendered routes** at build time
- **No backend** — forms and comments are placeholders

---

## 2. Architecture Overview

### High-level diagram

```mermaid
flowchart TB
    subgraph Authoring
        MDX[MDX Files in content/]
        Config[site.ts Config]
    end

    subgraph BuildTime["Build Time"]
        Prebuild[prebuild: generate-static-files.ts]
        SearchIdx[search-index.json]
        RSS[feed.xml]
        NextBuild[next build]
        StaticOut[out/ directory]
    end

    subgraph Runtime["Runtime (Browser)"]
        StaticHTML[Pre-rendered HTML]
        ClientSearch[Fuse.js Search]
        Theme[Dark/Light Toggle]
        Forms[Placeholder Forms]
    end

    MDX --> Prebuild
    MDX --> NextBuild
    Config --> NextBuild
    Prebuild --> SearchIdx
    Prebuild --> RSS
    NextBuild --> StaticOut
    StaticOut --> StaticHTML
    SearchIdx --> ClientSearch
```

### Rendering model

| Layer | Type | Description |
|-------|------|-------------|
| Server Components | RSC (build-time) | Pages, layouts, MDX compilation |
| Client Components | Hydrated | Search, blog filters, theme toggle, forms |
| Static assets | CDN | HTML, CSS, JS, images from `out/` |

There is **no server-side rendering at request time**. All dynamic routes are resolved via `generateStaticParams()` during `next build`.

### Data flow (article publish)

```mermaid
sequenceDiagram
    participant Author
    participant MDX as content/*.mdx
    participant ContentLib as lib/content.ts
    participant Build as next build
    participant Out as out/blog/[slug]/

    Author->>MDX: Create file + frontmatter
    Author->>Build: npm run build
    Build->>ContentLib: getAllArticles()
    ContentLib->>MDX: Read + parse (gray-matter)
    Build->>Build: generateStaticParams()
    Build->>Build: renderMDX() per article
    Build->>Out: Write static HTML
```

---

## 3. Technology Stack

### Core

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.9 | Framework, App Router, static export |
| `react` | 19.2.4 | UI library |
| `typescript` | ^5 | Type safety |
| `tailwindcss` | ^4 | Utility-first CSS |

### Content & MDX

| Package | Purpose |
|---------|---------|
| `gray-matter` | Parse YAML frontmatter from MDX files |
| `next-mdx-remote` | Compile MDX to React Server Components |
| `remark-gfm` | GitHub Flavored Markdown (tables, strikethrough) |
| `rehype-slug` | Auto-generate heading `id` attributes |
| `rehype-autolink-headings` | Wrap headings with anchor links |
| `reading-time` | Calculate reading time and word count |

### Search & utilities

| Package | Purpose |
|---------|---------|
| `fuse.js` | Fuzzy client-side search |
| `clsx` | Conditional CSS class merging |
| `date-fns` | Date utilities (package import optimized) |
| `next-themes` | Dark/light mode with system preference |

### Build tools

| Package | Purpose |
|---------|---------|
| `tsx` | Run TypeScript build scripts |
| `eslint` + `eslint-config-next` | Linting |

### Infrastructure

| Tool | Purpose |
|------|---------|
| Cloudflare Pages | Primary deployment target |
| Wrangler | CLI deployment (`wrangler pages deploy out`) |

---

## 4. Project Structure

```
kitcat/
├── content/                      # MDX article source (file-based CMS)
│   ├── cats/
│   ├── health/
│   ├── nutrition/
│   └── behavior/
├── public/
│   ├── feed.xml                  # Generated RSS (prebuild)
│   └── images/
│       ├── logo.svg
│       ├── og-default.svg
│       └── authors/
├── scripts/
│   └── generate-static-files.ts  # Prebuild: search index + RSS
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home
│   │   ├── globals.css
│   │   ├── blog/
│   │   │   ├── page.tsx          # Blog listing
│   │   │   └── [slug]/page.tsx   # Single article
│   │   ├── category/[slug]/page.tsx
│   │   ├── about|contact|privacy|disclaimer/
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ads/                  # Ad placement slots
│   │   ├── affiliate/            # Product box component
│   │   ├── analytics/            # GA, GSC, Clarity
│   │   ├── articles/             # Cards, featured, related, nav
│   │   ├── author/
│   │   ├── blog/                 # BlogListing (client)
│   │   ├── categories/
│   │   ├── comments/
│   │   ├── forms/
│   │   ├── layout/               # Header, Footer
│   │   ├── navigation/           # Breadcrumb, TOC, Pagination
│   │   ├── providers/            # ThemeProvider
│   │   ├── search/               # SearchBar
│   │   ├── seo/                  # JsonLd, FAQSection
│   │   ├── social/
│   │   └── ui/                   # ThemeToggle
│   ├── config/
│   │   └── site.ts               # Central site configuration
│   ├── data/
│   │   └── search-index.json     # Generated search metadata
│   ├── lib/
│   │   ├── content.ts            # File system content API
│   │   ├── mdx.ts                # MDX compilation
│   │   ├── seo.ts                # Metadata + JSON-LD helpers
│   │   ├── rss.ts                # RSS XML generator
│   │   └── utils.ts              # Shared utilities
│   └── types/
│       ├── content.ts            # Article, Author, FAQ types
│       └── article-list.ts       # Lightweight article type
├── .env.example
├── .node-version                 # Node 20
├── next.config.ts
├── wrangler.toml
├── package.json
├── README.md
└── TECHNICAL.md                  # This document
```

### Path aliases

TypeScript path mapping via `tsconfig.json`:

```json
"@/*": ["./src/*"]
```

---

## 5. Build Pipeline

### npm scripts

| Script | Command | When it runs |
|--------|---------|--------------|
| `dev` | `next dev` | Local development |
| `prebuild` | `tsx scripts/generate-static-files.ts` | Automatically before `build` |
| `build` | `next build` | Production static export |
| `generate` | `tsx scripts/generate-static-files.ts` | Manual regeneration |
| `lint` | `eslint` | Code quality |
| `start` | `next start` | Not used for static export |

### Prebuild phase (`scripts/generate-static-files.ts`)

Executes **before** `next build` and produces:

1. **`src/data/search-index.json`** — metadata-only article index for Fuse.js
2. **`public/feed.xml`** — RSS 2.0 feed (latest 20 articles)

### Build phase (`next build`)

With `output: "export"` in `next.config.ts`:

1. Compiles all App Router pages
2. Calls `generateStaticParams()` for dynamic routes
3. Prerenders HTML for every route
4. Outputs to **`out/`** directory

### next.config.ts

```typescript
{
  output: "export",           // Static HTML export
  trailingSlash: true,        // /blog/slug/ URLs
  images: {
    unoptimized: true,        // Required for static export (no Image Optimization API)
    remotePatterns: [{ hostname: "images.unsplash.com" }],
  },
  experimental: {
    optimizePackageImports: ["date-fns", "fuse.js"],
  },
}
```

---

## 6. Routing & Pages

### Route map

| Route | File | Render | Description |
|-------|------|--------|-------------|
| `/` | `app/page.tsx` | Static | Home: hero, featured, latest, categories, newsletter |
| `/blog/` | `app/blog/page.tsx` | Static | Paginated listing with filters |
| `/blog/[slug]/` | `app/blog/[slug]/page.tsx` | SSG | Single article (8 paths) |
| `/category/[slug]/` | `app/category/[slug]/page.tsx` | SSG | Category archive (4 paths) |
| `/about/` | `app/about/page.tsx` | Static | About page |
| `/contact/` | `app/contact/page.tsx` | Static | Contact form |
| `/privacy/` | `app/privacy/page.tsx` | Static | Privacy policy |
| `/disclaimer/` | `app/disclaimer/page.tsx` | Static | Disclaimer |
| `/sitemap.xml` | `app/sitemap.ts` | Static | XML sitemap |
| `/robots.txt` | `app/robots.ts` | Static | Robots directives |
| `404` | `app/not-found.tsx` | Static | Not found page |

### Dynamic route generation

**Blog posts** — `generateStaticParams()` reads all slugs from `getAllSlugs()`:

```typescript
export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}
```

**Categories** — generated from `siteConfig.categories`:

```typescript
export async function generateStaticParams() {
  return siteConfig.categories.map((category) => ({ slug: category.slug }));
}
```

### Layout hierarchy

```
RootLayout (layout.tsx)
├── <head> Analytics, global JSON-LD
├── Header (sticky, search, theme toggle, nav)
├── <main>{children}</main>
└── Footer (newsletter, links, footer ad)
```

---

## 7. Content System

### Philosophy

Content lives in **`content/`** as MDX files. No database, no headless CMS, no API. The filesystem is the source of truth.

### Directory convention

```
content/
└── <category-slug>/
    └── <filename>.mdx    # slug is defined in frontmatter, not filename
```

The folder name should match the `category` frontmatter field but is not enforced programmatically.

### Frontmatter schema

Defined in `src/types/content.ts` as `ArticleFrontmatter`:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | `string` | Yes | Display title |
| `description` | `string` | Yes | Excerpt, meta description fallback |
| `slug` | `string` | Yes | URL slug (`/blog/{slug}/`) |
| `category` | `string` | Yes | Must match a `siteConfig.categories` slug |
| `tags` | `string[]` | Yes | Tag array for search and related posts |
| `publishDate` | `string` | Yes | ISO date (`YYYY-MM-DD`) |
| `updatedDate` | `string` | No | Last modified date |
| `featuredImage` | `string` | Yes | URL or `/public` path |
| `author` | `Author` | Yes | `{ name, avatar?, bio?, url? }` |
| `seoTitle` | `string` | No | Overrides `<title>` and OG title |
| `seoDescription` | `string` | No | Overrides meta description |
| `featured` | `boolean` | No | Home page featured section |
| `faq` | `FAQItem[]` | No | FAQ accordion + FAQPage schema |

### Computed fields (build time)

Added by `lib/content.ts` during parsing:

| Field | Source |
|-------|--------|
| `content` | MDX body (after frontmatter) |
| `filePath` | Absolute path to source file |
| `readingTime` | `reading-time` package (minutes, min 1) |
| `wordCount` | `reading-time` package |

### Content API (`src/lib/content.ts`)

| Function | Returns | Description |
|----------|---------|-------------|
| `getAllArticles()` | `Article[]` | All articles, sorted by `publishDate` desc |
| `getArticleBySlug(slug)` | `Article \| undefined` | Single article lookup |
| `getArticlesByCategory(category)` | `Article[]` | Filter by category |
| `getFeaturedArticles(limit)` | `Article[]` | `featured: true` or fallback to latest |
| `getLatestArticles(limit)` | `Article[]` | Most recent N articles |
| `getPopularCategories(limit)` | `{slug, count}[]` | Categories by article count |
| `getRelatedArticles(...)` | `Article[]` | Scored by category + tag overlap |
| `getAdjacentArticles(slug)` | `{previous, next}` | Chronological prev/next |
| `paginateArticles(...)` | Paginated result | Server-side pagination helper |
| `getAllSlugs()` | `string[]` | For `generateStaticParams` |
| `getSearchDocuments()` | `SearchDocument[]` | Metadata for search index |
| `toArticleListItem(article)` | `ArticleListItem` | Strips `content` and `filePath` |
| `getAllTags()` | `string[]` | Unique sorted tags |

### Related articles algorithm

Scoring in `getRelatedArticles()`:

```
score = 0
if same category: score += 3
score += count of overlapping tags
```

Returns top N articles with `score > 0`, excluding current article.

---

## 8. MDX Rendering Pipeline

### Flow

```mermaid
flowchart LR
    Raw[MDX Source String]
    GM[gray-matter parse]
    FM[Frontmatter]
    Body[MDX Body]
    Extract[extractHeadings regex]
    Compile[compileMDX next-mdx-remote]
    HTML[React Server Component]
    TOC[TOC Sidebar]

    Raw --> GM
    GM --> FM
    GM --> Body
    Body --> Extract --> TOC
    Body --> Compile --> HTML
```

### Plugins

| Stage | Plugin | Effect |
|-------|--------|--------|
| Remark | `remark-gfm` | Tables, task lists, autolinks |
| Rehype | `rehype-slug` | Adds `id` to headings |
| Rehype | `rehype-autolink-headings` | Wraps headings in anchor links |

### Custom MDX components

Registered in `src/lib/mdx.ts`:

| Component | Usage in MDX |
|-----------|--------------|
| `<AffiliateProductBox />` | Product recommendations |
| `<InContentAd />` | In-article ad slot |
| `<FAQSection />` | Inline FAQ block (also rendered from frontmatter on post page) |

### Table of contents

Headings are extracted via regex (`^(#{2,4})\s+(.+)$`) **before** MDX compilation. IDs are slugified to match `rehype-slug` output. TOC displays levels 2–4 in the sidebar.

---

## 9. Component Architecture

### Server vs Client components

| Component | Type | Reason |
|-----------|------|--------|
| `Header`, `Footer` | Server | Static structure |
| `ArticleCard`, `FeaturedArticle` | Server | No interactivity |
| `BlogListing` | **Client** | Filter, search, pagination state |
| `SearchBar` | **Client** | Fuse.js, input state, dropdown |
| `ThemeToggle` | **Client** | `next-themes` hook |
| `NewsletterForm`, `ContactForm` | **Client** | Form state |
| `SocialShare` | **Client** | Clipboard API |
| `Pagination` | Server | Link-based (used in server contexts) |
| `TOC`, `Breadcrumb` | Server | Link navigation |
| `JsonLd` | Server | Structured data injection |
| `Analytics` | Server | Script injection via `next/script` |

### Component inventory

#### Layout
- **`Header`** — Logo, nav, compact search, theme toggle, header ad slot
- **`Footer`** — Site info, legal links, newsletter, footer ad, RSS link

#### Articles
- **`ArticleCard`** — Grid card with image, metadata, reading time
- **`FeaturedArticle`** — Full-bleed hero card with gradient overlay
- **`RelatedPosts`** — 3-column related article grid
- **`ArticleNavigation`** — Previous/next article links

#### Blog
- **`BlogListing`** — Category filter chips, text filter, client pagination

#### Navigation
- **`Breadcrumb`** — Accessible breadcrumb trail
- **`TOC`** — Sticky sidebar table of contents
- **`Pagination`** — Numbered page links with query param support

#### Forms
- **`NewsletterForm`** — Email capture (placeholder submit)
- **`ContactForm`** — Name/email/message (placeholder submit)

#### Search
- **`SearchBar`** — Fuse.js instant search with keyword highlighting

#### SEO
- **`JsonLd`** — Renders `<script type="application/ld+json">`
- **`FAQSection`** — Collapsible FAQ accordion (`<details>`)

#### Monetization
- **`AdPlacement`** — `HeaderAd`, `InContentAd`, `SidebarAd`, `FooterAd`
- **`AffiliateProductBox`** — Product image, pros/cons, CTA button

#### Other
- **`AuthorSection`** — Author avatar, name, bio
- **`CommentPlaceholder`** — Comments system placeholder
- **`SocialShare`** — X, Facebook, LinkedIn, copy link
- **`ThemeToggle`** — Light/dark/system toggle
- **`ThemeProvider`** — `next-themes` wrapper

---

## 10. SEO System

### Metadata API (`src/lib/seo.ts`)

`createPageMetadata()` generates Next.js `Metadata` objects with:

- `<title>` and `<meta name="description">`
- `metadataBase` from `siteConfig.url`
- `alternates.canonical` — absolute canonical URL
- `openGraph` — title, description, url, siteName, locale, type, images
- `twitter` — `summary_large_image` card
- `robots` — index/follow directives

`createArticleMetadata()` wraps `createPageMetadata()` with article-specific fields (`type: "article"`, dates, tags).

### JSON-LD structured data

| Schema Type | Where injected | Source function |
|-------------|----------------|-----------------|
| `Organization` | Root layout | `organizationSchema()` |
| `WebSite` + `SearchAction` | Root layout | `websiteSchema()` |
| `BlogPosting` + `Article` | Article pages | `articleSchema()` |
| `BreadcrumbList` | Article + category pages | `breadcrumbSchema()` |
| `FAQPage` | Articles with `faq` frontmatter | `faqSchema()` |

Injected via `<JsonLd data={...} />` component using `dangerouslySetInnerHTML`.

### Sitemap (`src/app/sitemap.ts`)

Auto-generated at build time. Includes:

| Route type | Priority | Change frequency |
|------------|----------|------------------|
| Home `/` | 1.0 | weekly |
| Static pages | 0.8 | weekly |
| Categories | 0.7 | weekly |
| Articles | 0.9 | monthly |

`lastModified` for articles uses `updatedDate || publishDate`.

### Robots (`src/app/robots.ts`)

```
User-agent: *
Allow: /

Sitemap: {SITE_URL}/sitemap.xml
```

### URL structure

All URLs use **trailing slashes** (`trailingSlash: true`):

```
https://example.com/
https://example.com/blog/
https://example.com/blog/article-slug/
https://example.com/category/health/
```

Canonical URLs are built via `absoluteUrl()` in `src/lib/utils.ts`.

---

## 11. Search System

### Architecture

Search is **fully client-side** using pre-built metadata — no server search API.

```mermaid
flowchart LR
    Build[prebuild script]
  Index[search-index.json]
    Import[SearchBar imports JSON]
    Fuse[Fuse.js fuzzy match]
    UI[Dropdown results]

    Build --> Index --> Import --> Fuse --> UI
```

### Search index format

`src/data/search-index.json` — array of `SearchDocument`:

```typescript
{
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishDate: string;
  featuredImage: string;
}
```

### Fuse.js configuration

```typescript
{
  keys: ["title", "description", "tags", "category"],
  threshold: 0.35,
  includeMatches: true,  // For keyword highlighting
}
```

### Keyword highlighting

`highlightMatch()` in `utils.ts` wraps matched substrings in `<mark>` tags with Tailwind classes. Rendered via `dangerouslySetInnerHTML` in search results.

### Blog listing search

`BlogListing` component maintains a separate Fuse instance over full `ArticleListItem[]` props for inline filtering on the blog page (in addition to the header `SearchBar`).

---

## 12. RSS Feed

Generated at prebuild by `src/lib/rss.ts`.

| Property | Value |
|----------|-------|
| Format | RSS 2.0 with Atom self-link |
| Items | Latest 20 articles |
| Fields per item | title, link, guid, description, pubDate, category |
| Output | `public/feed.xml` |
| Discovery | Linked from footer (`/feed.xml`) |

---

## 13. Styling & Theming

### Tailwind CSS v4

Configured via `src/app/globals.css` with `@import "tailwindcss"` and `@theme inline` for design tokens.

### Design tokens

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `#fafafa` | `#09090b` |
| `--foreground` | `#18181b` | `#fafafa` |
| `--accent` | `#d97706` | `#fbbf24` |

Dark mode uses `@custom-variant dark (&:where(.dark, .dark *))` — class-based via `next-themes`.

### Typography

| Role | Font | Loading |
|------|------|---------|
| Body | Inter (`--font-inter`) | `next/font/google`, `display: swap` |
| Headings | Source Serif 4 (`--font-source-serif`) | `next/font/google`, `display: swap` |

### Prose styles

Article content uses custom `.prose` classes in `globals.css` (not `@tailwindcss/typography` plugin) for headings, links, blockquotes, and images.

### UI patterns

- Rounded cards (`rounded-3xl`)
- Soft shadows (`shadow-sm`, hover `shadow-md`)
- Amber accent color for labels and CTAs
- Magazine-style layouts with generous whitespace
- Sticky header with backdrop blur

---

## 14. Monetization Layer

### Ad placements

Controlled by `siteConfig.ads.enabled` (default: `false`).

| Component | Location | `data-ad-slot` |
|-----------|----------|----------------|
| `HeaderAd` | Below header nav | `header` |
| `InContentAd` | MDX body (manual insert) | `in-content` |
| `SidebarAd` | Article sidebar | `sidebar` |
| `FooterAd` | Above footer copyright | `footer` |

When disabled, components return `null` (zero DOM output).

When enabled, renders dashed-border placeholder boxes ready for ad network scripts.

### Affiliate product box

`<AffiliateProductBox />` MDX component:

| Prop | Type | Description |
|------|------|-------------|
| `title` | string | Product name |
| `image` | string | Product image URL |
| `pros` | string[] | Bullet list |
| `cons` | string[] | Bullet list |
| `ctaLabel` | string | Button text (default: "Check Price") |
| `ctaUrl` | string | Affiliate link (`rel="sponsored"`) |

---

## 15. Analytics Integration

Configured via environment variables, injected in `src/components/analytics/Analytics.tsx`.

| Service | Env variable | Injection method |
|---------|--------------|------------------|
| Google Analytics 4 | `NEXT_PUBLIC_GA_ID` | `gtag.js` via `next/script` |
| Google Search Console | `NEXT_PUBLIC_GSC_VERIFICATION` | `<meta name="google-site-verification">` |
| Microsoft Clarity | `NEXT_PUBLIC_CLARITY_ID` | Clarity tracking script |

All integrations are **no-ops when env vars are empty**.

---

## 16. Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL for SEO, OG, sitemap |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics measurement ID (`G-XXXX`) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | No | Search Console verification content string |
| `NEXT_PUBLIC_CLARITY_ID` | No | Microsoft Clarity project ID |

### Local development

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Production (Cloudflare Pages)

Set in **Settings → Environment variables** for Production and Preview environments.

> **Note:** `NEXT_PUBLIC_*` variables are inlined at build time. Changing them requires a rebuild.

---

## 17. Performance Strategy

### Static generation

Every page is pre-rendered HTML — no server compute, no cold starts, edge-cacheable.

### Image strategy

- `next/image` with `unoptimized: true` (static export requirement)
- `loading="lazy"` on non-priority images
- `priority` on hero/featured images
- Responsive `sizes` attributes

### JavaScript budget

- Server Components for all content rendering
- Client JS limited to: search, theme, forms, blog filters
- `optimizePackageImports` for `fuse.js` and `date-fns`

### Font optimization

`next/font` with `display: swap` prevents FOIT (flash of invisible text).

### Core Web Vitals targets

| Metric | Strategy |
|--------|----------|
| LCP | Priority images, static HTML, no render-blocking scripts |
| INP | Minimal client components, no heavy JS on content pages |
| CLS | Explicit image aspect ratios, font swap |

### Lighthouse 95+ checklist

- [x] Static export (no server latency)
- [x] Font optimization
- [x] Lazy image loading
- [x] Minimal client bundles
- [x] Semantic HTML + accessible nav
- [ ] Replace remote Unsplash images with local optimized WebP (recommended for production)
- [ ] Set real `NEXT_PUBLIC_SITE_URL` before audit

---

## 18. Deployment

### Cloudflare Pages (Git integration)

| Setting | Value |
|---------|-------|
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js version | `20` |

### Wrangler CLI

```bash
npm run build
npx wrangler pages deploy out
```

Configuration in `wrangler.toml`:

```toml
name = "kitcat"
compatibility_date = "2026-01-01"
pages_build_output_dir = "out"
```

### Build output

After `npm run build`, the `out/` directory contains:

```
out/
├── index.html
├── blog/
│   ├── index.html
│   └── [slug]/index.html
├── category/[slug]/index.html
├── sitemap.xml
├── robots.txt
├── feed.xml
└── _next/static/...
```

### What is NOT supported (static export)

| Feature | Status |
|---------|--------|
| API Routes (`app/api/`) | Not available |
| Server Actions | Not available |
| ISR / `revalidate` | Not available |
| `next/image` optimization API | Disabled (`unoptimized: true`) |
| Middleware | Not available |
| Dynamic SSR | Not available |

---

## 19. Extensibility & Niche Migration

### Switching from cats to another niche

1. **Branding** — Edit `src/config/site.ts`:
   - `name`, `tagline`, `description`, `niche`
   - `author`, `social` handles

2. **Categories** — Update `siteConfig.categories` array:
   ```typescript
   categories: [
     { slug: "guides", name: "Guides", description: "..." },
     // ...
   ]
   ```

3. **Content** — Replace `content/` MDX files with new niche articles

4. **Images** — Update `public/images/` assets

5. **Rebuild** — `npm run build` regenerates all routes, sitemap, RSS, search index

### Adding a new category

1. Add entry to `siteConfig.categories`
2. Create `content/<new-category>/` folder
3. Add MDX files with `category: "<new-category>"`
4. Rebuild — category page auto-generated via `generateStaticParams()`

### Adding a new page

1. Create `src/app/<route>/page.tsx`
2. Export `metadata` via `createPageMetadata()`
3. Add route to `src/app/sitemap.ts` static routes array
4. Optionally add nav link in `Header.tsx` and `Footer.tsx`

### Enabling ads

```typescript
// src/config/site.ts
ads: {
  enabled: true,
},
```

Replace placeholder `<aside>` elements with ad network scripts in `AdPlacement.tsx`.

### Connecting forms

Replace placeholder submit handlers in:
- `src/components/forms/NewsletterForm.tsx`
- `src/components/forms/ContactForm.tsx`

Integrate with Formspree, Resend, Mailchimp, or a Cloudflare Worker endpoint.

### Adding comments

Replace `CommentPlaceholder` with Disqus, Giscus, or Utterances embed.

---

## 20. Development Workflow

### Prerequisites

- Node.js **20** (see `.node-version`)
- npm

### Setup

```bash
git clone <repo>
cd kitcat
npm install
cp .env.example .env.local
# Edit .env.local
npm run dev
```

### Adding an article

1. Create `content/<category>/my-article.mdx`
2. Add complete frontmatter (see [Frontmatter schema](#frontmatter-schema))
3. Write MDX content
4. Refresh dev server — article appears at `/blog/my-article-slug/`

### Regenerating search index (dev)

The search index is generated at prebuild. During dev, either:

```bash
npm run generate
```

Or run a full build.

### Quality checks

```bash
npm run lint     # ESLint
npm run build    # TypeScript + static export verification
```

---

## 21. Limitations & Trade-offs

| Trade-off | Rationale |
|-----------|-----------|
| Static export only | Cloudflare Pages compatibility, max performance, zero runtime cost |
| No CMS | Simplicity; suitable for technical authors or Git-based workflows |
| Client-side search | No server needed; index size grows with content but fine for <1000 articles |
| Unoptimized images | Required for static export; use pre-compressed WebP for best scores |
| Placeholder forms | No backend; requires third-party integration |
| No draft/preview mode | All MDX in `content/` is published on build |
| Heading TOC via regex | May miss headings generated dynamically in MDX components |
| `getAllArticles()` reads disk on every call | Acceptable at build time; consider memoization if content grows large |

### Security considerations

- No user input reaches a server (static site)
- `dangerouslySetInnerHTML` used only for JSON-LD and search highlight marks (controlled content)
- Affiliate links use `rel="sponsored noopener noreferrer"`
- Environment variables with `NEXT_PUBLIC_` prefix are exposed to the browser

---

## 22. Appendix

### A. Sample article frontmatter

```yaml
---
title: "Article Title"
description: "Short summary for cards and SEO."
slug: "article-slug"
category: "health"
tags: ["tag-one", "tag-two"]
publishDate: "2026-06-15"
updatedDate: "2026-06-15"
featuredImage: "https://images.unsplash.com/photo-xxx?w=1600"
author:
  name: "Author Name"
  avatar: "/images/authors/editorial-team.svg"
  bio: "Author bio text."
seoTitle: "SEO Title | KitCat Journal"
seoDescription: "SEO meta description."
featured: false
faq:
  - question: "Question?"
    answer: "Answer."
---
```

### B. Sample MDX component usage

```mdx
<InContentAd />

<AffiliateProductBox
  title="Product Name"
  image="/images/product.jpg"
  pros={["Pro one", "Pro two"]}
  cons={["Con one"]}
  ctaLabel="Buy Now"
  ctaUrl="https://example.com/affiliate"
/>
```

### C. Build output route count (current)

| Type | Count |
|------|-------|
| Static pages | 9 |
| Blog posts (SSG) | 8 |
| Category pages (SSG) | 4 |
| System (sitemap, robots, 404) | 2 |
| **Total** | **23** |

### D. Key dependencies license summary

All dependencies are open-source MIT/Apache/BSD licensed. Review `package-lock.json` for full dependency tree.

### E. Related documents

| Document | Purpose |
|----------|---------|
| `README.md` | Quick start, installation, deployment summary |
| `.env.example` | Environment variable template |
| `AGENTS.md` | Next.js 16 agent rules for AI tooling |

---

## 23. Admin Panel & Database (v0.2)

### Overview

The admin panel provides production blog management backed by **Cloudflare D1** (with a **local JSON fallback** at `.data/kitcat.json` for development).

### Architecture

```mermaid
flowchart LR
    AdminUI["/admin/*"] --> API["/api/admin/*"]
    API --> Auth["JWT session"]
    API --> D1[(D1 / local JSON)]
    API --> R2[(R2 / public/uploads)]
    PublicSite["Public pages"] --> D1
    API --> Revalidate["revalidatePath + static assets"]
```

### Database schema

See `migrations/0001_init.sql`:

- `posts` — all article fields (MDX body, metadata, draft/publish status)
- `admin_users` — email + bcrypt password hash

### Data layer

| File | Role |
|------|------|
| `src/lib/db/posts.ts` | D1 queries + local JSON fallback |
| `src/lib/db/mappers.ts` | Row ↔ Article mapping |
| `src/lib/content.ts` | Public content API (async, DB-backed) |

`getD1()` probes D1 for a valid `posts` table; falls back to local JSON when unavailable (e.g. local `next build`).

### Auth

| Component | Path |
|-----------|------|
| Login API | `POST /api/auth/login/` |
| Logout API | `POST /api/auth/logout/` |
| Session check | `GET /api/auth/me/` |
| Middleware | `middleware.ts` protects `/admin/*` except login |
| Session | HTTP-only cookie, JWT via `jose` |

### Admin API

| Endpoint | Methods |
|----------|---------|
| `/api/admin/posts` | GET (all), POST (create) |
| `/api/admin/posts/[id]` | GET, PUT, DELETE |
| `/api/admin/upload` | POST (multipart image) |

On publish/update/delete: `revalidatePublishedContent()` invalidates pages and regenerates search index + RSS.

### Admin UI routes

| Route | Component |
|-------|-----------|
| `/admin/login/` | `AdminLoginClient` |
| `/admin/posts/` | `PostList` |
| `/admin/posts/new/` | `PostForm` + MDXEditor |
| `/admin/posts/[id]/edit/` | `PostForm` |
| `/admin/posts/[id]/preview/` | Blog layout preview |

### Setup scripts

| Script | Purpose |
|--------|---------|
| `npm run db:migrate` | Import `content/*.mdx` into database |
| `npm run db:seed` | Create first admin from env vars |
| `npm run db:setup` | migrate + seed + generate assets |

### Deployment change

Static export (`output: "export"`) was removed. Deploy with:

```bash
npm run build:cloudflare
npm run deploy
```

Apply D1 migrations before first production deploy:

```bash
npx wrangler d1 migrations apply kitcat-db --remote
```

### New environment variables

| Variable | Purpose |
|----------|---------|
| `ADMIN_EMAIL` | Seed script admin email |
| `ADMIN_PASSWORD` | Seed script admin password |
| `SESSION_SECRET` | JWT signing key |
| `R2_PUBLIC_URL` | Public URL prefix for R2 uploads |
| `USE_LOCAL_DB` | Force local JSON (skip D1) |

---

*End of technical documentation.*
