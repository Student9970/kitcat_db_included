import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = createPageMetadata({
  title: "About",
  description: `Learn about ${siteConfig.name}, our editorial mission, and how we create trustworthy niche content.`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        About
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        About {siteConfig.name}
      </h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-zinc-600 dark:text-zinc-300">
        <p>
          {siteConfig.name} is a modern niche publishing project built for readers who want
          practical, well-researched guidance without the fluff. We started with cat care, but
          the platform is designed to support any future niche by simply adding new MDX content
          folders and category definitions.
        </p>
        <h2 className="font-serif text-2xl font-semibold text-zinc-950 dark:text-white">
          Our mission
        </h2>
        <p>
          We believe pet owners deserve journalism-quality content: clear structure, transparent
          sourcing, fast pages, and SEO that helps people find answers when they need them most.
        </p>
        <p>
          Every article is written to be evergreen, scannable, and actionable — with room for
          FAQs, affiliate recommendations, and monetization components when you are ready to
          launch.
        </p>
      </div>
    </div>
  );
}
