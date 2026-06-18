import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { ConditionalSiteChrome } from "@/components/layout/ConditionalSiteChrome";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { createPageMetadata, organizationSchema, websiteSchema } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = createPageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Analytics />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body
        className={`${inter.variable} ${sourceSerif.variable} min-h-full bg-background text-foreground antialiased`}
      >
        <ThemeProvider>
          <ConditionalSiteChrome>{children}</ConditionalSiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}
