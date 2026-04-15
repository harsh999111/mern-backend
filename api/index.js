import { connectDB } from "../src/config/db.js";
import { createApp } from "../src/app.js";

const app = createApp();

let dbPromise;
async function ensureDb() {
  if (!dbPromise) dbPromise = connectDB();
  return dbPromise;
}

export default async function handler(req, res) {
  try {
    await ensureDb();
    return app(req, res);
  } catch (err) {
    // Avoid leaking details; still log for Vercel runtime logs.
    console.error(err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}

