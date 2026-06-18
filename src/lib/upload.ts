import fs from "fs";
import path from "path";
import { nanoid } from "nanoid";
import { getR2 } from "@/lib/db/posts";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function uploadImage(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const key = `uploads/${nanoid()}.${ext}`;
  const contentType = file.type || "image/jpeg";

  const r2 = await getR2();
  if (r2) {
    await r2.put(key, buffer, {
      httpMetadata: { contentType },
    });

    const publicUrl = process.env.R2_PUBLIC_URL;
    if (publicUrl) {
      return `${publicUrl.replace(/\/$/, "")}/${key}`;
    }

    return `/${key}`;
  }

  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  const filename = `${nanoid()}.${ext}`;
  const filepath = path.join(UPLOADS_DIR, filename);
  fs.writeFileSync(filepath, buffer);
  return `/uploads/${filename}`;
}
