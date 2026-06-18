import type { FAQItem } from "@/types/content";

interface FAQSectionProps {
  items?: FAQItem[];
  title?: string;
}

export function FAQSection({
  items = [],
  title = "Frequently Asked Questions",
}: FAQSectionProps) {
  if (!items.length) return null;

  return (
    <section className="my-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <details
            key={item.question}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <summary className="cursor-pointer text-base font-medium text-zinc-900 dark:text-zinc-100">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
