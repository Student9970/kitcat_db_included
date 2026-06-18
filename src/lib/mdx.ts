import { compileMDX } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { ReactElement } from "react";
import type { ArticleHeading } from "@/types/content";
import { AffiliateProductBox } from "@/components/affiliate/AffiliateProductBox";
import { InContentAd } from "@/components/ads/AdPlacement";
import { FAQSection } from "@/components/seo/FAQSection";

const mdxComponents = {
  AffiliateProductBox,
  InContentAd,
  FAQSection,
};

function extractHeadings(content: string): ArticleHeading[] {
  const headingRegex = /^(#{2,4})\s+(.+)$/gm;
  const headings: ArticleHeading[] = [];
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].replace(/\*\*|__|`/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    headings.push({ id, text, level });
  }

  return headings;
}

export async function renderMDX(source: string) {
  const headings = extractHeadings(source);

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          [
            rehypeAutolinkHeadings,
            {
              behavior: "wrap",
              properties: {
                className: ["anchor-link"],
              },
            },
          ],
        ],
      },
    },
  });

  return {
    content: content as ReactElement,
    headings,
  };
}
