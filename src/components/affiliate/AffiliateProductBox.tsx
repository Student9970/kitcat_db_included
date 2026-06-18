import Image from "next/image";
import { cn } from "@/lib/utils";

interface AffiliateProductBoxProps {
  title: string;
  image: string;
  pros: string[];
  cons: string[];
  ctaLabel?: string;
  ctaUrl?: string;
  className?: string;
}

export function AffiliateProductBox({
  title,
  image,
  pros = [],
  cons = [],
  ctaLabel = "Check Price",
  ctaUrl = "#",
  className,
}: AffiliateProductBoxProps) {
  return (
    <div
      className={cn(
        "my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        className,
      )}
    >
      <div className="grid gap-6 p-6 md:grid-cols-[180px_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            Editor&apos;s Pick
          </p>
          <h3 className="mt-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                Pros
              </p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
                {(Array.isArray(pros) ? pros : []).map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                Cons
              </p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
                {(Array.isArray(cons) ? cons : []).map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
          <a
            href={ctaUrl}
            rel="sponsored noopener noreferrer"
            target="_blank"
            className="mt-5 inline-flex rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
