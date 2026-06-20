// Legacy IndexedDB store — kept ONLY for one-time import into the Cloud
// after a user signs in for the first time. Not used by the running app.
import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { MediaItem } from "./db";

interface CTSchema extends DBSchema {
  items: {
    key: string;
    value: MediaItem;
    indexes: { "by-category": string; "by-addedAt": number };
  };
}

const IMPORTED_FLAG = "cinetrack-pro:imported-into-cloud";

let dbPromise: Promise<IDBPDatabase<CTSchema>> | null = null;

function getDB() {
  if (typeof window === "undefined") return null;
  if (!dbPromise) {
    dbPromise = openDB<CTSchema>("cinetrack-pro", 1, {
      upgrade(db) {
        const s = db.createObjectStore("items", { keyPath: "id" });
        s.createIndex("by-category", "category");
        s.createIndex("by-addedAt", "addedAt");
      },
    });
  }
  return dbPromise;
}

export async function readLocalItems(): Promise<MediaItem[]> {
  try {
    const db = await getDB();
    if (!db) return [];
    return await db.getAll("items");
  } catch {
    return [];
  }
}

export function hasImportedFlag(userId: string) {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(`${IMPORTED_FLAG}:${userId}`) === "1";
}

export function setImportedFlag(userId: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(`${IMPORTED_FLAG}:${userId}`, "1");
}
