import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type AdVariant = "header" | "in-content" | "sidebar" | "footer";

const labels: Record<AdVariant, string> = {
  header: "Header Ad",
  "in-content": "In-Content Ad",
  sidebar: "Sidebar Ad",
  footer: "Footer Ad",
};

interface AdPlacementProps {
  variant: AdVariant;
  className?: string;
}

function AdPlacement({ variant, className }: AdPlacementProps) {
  if (!siteConfig.ads.enabled) {
    return null;
  }

  return (
    <aside
      aria-label={labels[variant]}
      className={cn(
        "flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-400",
        className,
      )}
      data-ad-slot={variant}
    >
      {labels[variant]} placeholder
    </aside>
  );
}

export function HeaderAd(props: Omit<AdPlacementProps, "variant">) {
  return <AdPlacement variant="header" {...props} />;
}

export function InContentAd(props: Omit<AdPlacementProps, "variant">) {
  return <AdPlacement variant="in-content" {...props} />;
}

export function SidebarAd(props: Omit<AdPlacementProps, "variant">) {
  return <AdPlacement variant="sidebar" {...props} />;
}

export function FooterAd(props: Omit<AdPlacementProps, "variant">) {
  return <AdPlacement variant="footer" {...props} />;
}
