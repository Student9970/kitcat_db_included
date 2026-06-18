import Image from "next/image";
import type { Author } from "@/types/content";

interface AuthorSectionProps {
  author: Author;
}

export function AuthorSection({ author }: AuthorSectionProps) {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        Written by
      </p>
      <div className="mt-4 flex items-start gap-4">
        {author.avatar ? (
          <div className="relative h-16 w-16 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <Image src={author.avatar} alt={author.name} fill className="object-cover" />
          </div>
        ) : null}
        <div>
          <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{author.name}</h3>
          {author.bio ? (
            <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">{author.bio}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
