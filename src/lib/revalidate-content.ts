import { revalidatePath } from "next/cache";
import { siteConfig } from "@/config/site";
import { regenerateStaticAssets } from "@/lib/static-assets";

export async function revalidatePublishedContent(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog/");
  revalidatePath("/sitemap.xml");

  if (slug) {
    revalidatePath(`/blog/${slug}/`);
  }

  for (const category of siteConfig.categories) {
    revalidatePath(`/category/${category.slug}/`);
  }

  await regenerateStaticAssets();
}
