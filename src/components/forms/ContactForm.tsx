"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200">
        Thanks for reaching out. This demo form is a placeholder — connect it to your email service or form backend before launch.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-amber-500/30 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-amber-500/30 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none ring-amber-500/30 focus:ring-4 dark:border-zinc-800 dark:bg-zinc-950"
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
      >
        Send message
      </button>
    </form>
  );
}
