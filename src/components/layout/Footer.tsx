import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FooterAd } from "@/components/ads/AdPlacement";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-lg font-semibold text-zinc-950 dark:text-white">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-zinc-600 dark:text-zinc-300">
              <Link href="/about/" className="hover:text-zinc-950 dark:hover:text-white">
                About
              </Link>
              <Link href="/contact/" className="hover:text-zinc-950 dark:hover:text-white">
                Contact
              </Link>
              <Link href="/privacy/" className="hover:text-zinc-950 dark:hover:text-white">
                Privacy
              </Link>
              <Link href="/disclaimer/" className="hover:text-zinc-950 dark:hover:text-white">
                Disclaimer
              </Link>
              <Link href="/feed.xml" className="hover:text-zinc-950 dark:hover:text-white">
                RSS
              </Link>
            </div>
          </div>
          <NewsletterForm variant="footer" />
        </div>
        <div className="mt-10">
          <FooterAd />
        </div>
        <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
