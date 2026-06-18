import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
        Privacy Policy
      </h1>
      <div className="prose mt-8 dark:prose-invert">
        <p>
          {siteConfig.name} respects your privacy. This placeholder policy should be reviewed by
          legal counsel before launch.
        </p>
        <h2>Information we collect</h2>
        <p>
          We may collect analytics data, newsletter signups, and contact form submissions when
          those features are connected to live services.
        </p>
        <h2>Cookies and analytics</h2>
        <p>
          Optional integrations such as Google Analytics and Microsoft Clarity are disabled until
          environment variables are configured.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy can be sent to {siteConfig.author.email}.
        </p>
      </div>
    </div>
  );
}
