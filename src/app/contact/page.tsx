import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contact the ${siteConfig.name} team for editorial inquiries, partnerships, or feedback.`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
          Contact
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          Get in touch
        </h1>
        <p className="mt-5 text-base leading-8 text-zinc-600 dark:text-zinc-300">
          Have a story tip, partnership idea, or correction? Send us a message and we will get
          back to you as soon as possible.
        </p>
        <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Email: {siteConfig.author.email}
        </p>
      </div>
      <ContactForm />
    </div>
  );
}
