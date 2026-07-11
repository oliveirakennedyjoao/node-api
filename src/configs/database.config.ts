import path from "path";
import { open, Database } from "sqlite";
import sqlite3 from "sqlite3";

let db: Database | null = null;

export async function getDB() {
  if (!db) {
    db = await open({
      filename: path.join(__dirname, "..", "..", "database.db"),
      driver: sqlite3.Database,
    });

    await db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT
    )`);
  }
  return db;
}
