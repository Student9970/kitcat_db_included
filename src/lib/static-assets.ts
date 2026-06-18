import fs from "fs";
import path from "path";
import { getSearchDocuments } from "@/lib/content";
import { generateRssFeed } from "@/lib/rss";

const dataDir = path.join(process.cwd(), "src", "data");
const publicDir = path.join(process.cwd(), "public");

export async function regenerateStaticAssets() {
  const searchDocuments = await getSearchDocuments();

  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(
    path.join(dataDir, "search-index.json"),
    JSON.stringify(searchDocuments, null, 2),
  );

  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, "feed.xml"), await generateRssFeed());
}
