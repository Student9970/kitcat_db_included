import { regenerateStaticAssets } from "../src/lib/static-assets";

async function main() {
  await regenerateStaticAssets();
  console.log("Generated search index and RSS feed.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
