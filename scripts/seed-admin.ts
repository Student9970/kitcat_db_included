import { nanoid } from "nanoid";
import { hashPassword } from "../src/lib/auth/password";
import { countAdminUsers, createAdminUser } from "../src/lib/db/posts";

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables.");
    process.exit(1);
  }

  const existing = await countAdminUsers();
  if (existing > 0) {
    console.log("Admin user already exists. Skipping seed.");
    return;
  }

  const passwordHash = await hashPassword(password);
  await createAdminUser(nanoid(), email, passwordHash);
  console.log(`Seeded admin user: ${email}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
