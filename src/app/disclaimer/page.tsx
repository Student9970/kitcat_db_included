import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Disclaimer",
  description: `Disclaimer for ${siteConfig.name}.`,
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        Disclaimer
      </h1>
      <div className="prose mt-8 dark:prose-invert">
        <p>
          The content on {siteConfig.name} is for informational purposes only and does not
          replace professional veterinary advice, diagnosis, or treatment.
        </p>
        <p>
          Always consult a qualified veterinarian regarding your cat&apos;s health, nutrition, or
          behavior concerns.
        </p>
        <p>
          Some articles may include affiliate links. If you purchase through those links, we may
          earn a commission at no extra cost to you.
        </p>
      </div>
    </div>
  );
}
