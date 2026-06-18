import fs from "fs";
import path from "path";
import type { LocalDatabase } from "./types";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "kitcat.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readLocalDatabase(): LocalDatabase {
  ensureDataDir();

  if (!fs.existsSync(DB_FILE)) {
    const empty: LocalDatabase = { posts: [], admin_users: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(empty, null, 2));
    return empty;
  }

  return JSON.parse(fs.readFileSync(DB_FILE, "utf8")) as LocalDatabase;
}

export function writeLocalDatabase(data: LocalDatabase) {
  ensureDataDir();
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

export function getLocalDatabasePath() {
  return DB_FILE;
}
