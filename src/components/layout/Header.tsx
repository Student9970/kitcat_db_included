import Link from "next/link";
import { siteConfig } from "@/config/site";
import { HeaderAd } from "@/components/ads/AdPlacement";
import { SearchBar } from "@/components/search/SearchBar";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-fit flex-col">
          <span className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
            {siteConfig.name}
          </span>
          <span className="hidden text-xs text-zinc-500 group-hover:text-zinc-700 dark:text-zinc-400 dark:group-hover:text-zinc-300 sm:block">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300 lg:flex"
        >
          <Link href="/blog/" className="transition hover:text-zinc-950 dark:hover:text-white">
            Articles
          </Link>
          {siteConfig.categories.slice(0, 4).map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}/`}
              className="transition hover:text-zinc-950 dark:hover:text-white"
            >
              {category.name}
            </Link>
          ))}
          <Link href="/about/" className="transition hover:text-zinc-950 dark:hover:text-white">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <SearchBar compact />
          <ThemeToggle />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
        <HeaderAd />
      </div>
    </header>
  );
}
