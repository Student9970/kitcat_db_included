import { getAllArticles } from "@/lib/content";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

export async function generateRssFeed(): Promise<string> {
  const articles = (await getAllArticles()).slice(0, 20);
  const buildDate = new Date().toUTCString();

  const items = articles
    .map(
      (article) => `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${absoluteUrl(`/blog/${article.slug}/`)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/blog/${article.slug}/`)}</guid>
      <description><![CDATA[${article.description}]]></description>
      <pubDate>${new Date(article.publishDate).toUTCString()}</pubDate>
      <category><![CDATA[${article.category}]]></category>
    </item>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.name}</title>
    <link>${siteConfig.url}</link>
    <description>${siteConfig.description}</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${absoluteUrl("/feed.xml")}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
}
