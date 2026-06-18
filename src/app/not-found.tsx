import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        Page not found
      </h1>
      <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-300">
        The page you are looking for may have moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white dark:bg-amber-500 dark:text-zinc-950"
      >
        Back to home
      </Link>
    </div>
  );
}
