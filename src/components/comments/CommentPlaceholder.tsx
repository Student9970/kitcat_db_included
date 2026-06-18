export function CommentPlaceholder() {
  return (
    <section className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        Comments
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-zinc-950 dark:text-white">
        Discussion coming soon
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
        This placeholder is ready for Disqus, Giscus, or a custom comment system. Drop in your provider when you are ready to launch community features.
      </p>
    </section>
  );
}
