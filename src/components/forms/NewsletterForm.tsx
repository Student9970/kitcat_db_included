"use client";

import { FormEvent, useState } from "react";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  variant?: "hero" | "footer";
  className?: string;
}

export function NewsletterForm({
  variant = "hero",
  className,
}: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className={cn(
        "rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950",
        variant === "hero" && "bg-gradient-to-br from-amber-50 to-white dark:from-zinc-900 dark:to-zinc-950",
        className,
      )}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
        Newsletter
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        Get smarter about cat care
      </h2>
      <p className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
        Weekly tips on nutrition, behavior, and health — no spam, unsubscribe anytime.
      </p>

      {submitted ? (
        <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
          Thanks for subscribing. This demo form is a placeholder — wire it to your email provider when ready.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-full border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-amber-500/30 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <button
            type="submit"
            className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}
