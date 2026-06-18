import bcrypt from "bcryptjs";
import { getAdminByEmail } from "@/lib/db/posts";

export async function verifyAdminCredentials(email: string, password: string) {
  const user = await getAdminByEmail(email);
  if (!user) return null;

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return null;

  return user;
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}
