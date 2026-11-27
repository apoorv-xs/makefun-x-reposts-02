import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 15) {
  throw new Error("POSTS.json must contain 1 to 15 post URLs");
}

const cleanPosts = parsed.posts.map((u) => {
  if (typeof u !== "string" || !u.startsWith("https://x.com/")) {
    throw new Error(`Invalid X post URL: ${String(u)}`);
  }
  return u.trim();
});

mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "POSTS.json"),
  `${JSON.stringify({ posts: cleanPosts }, null, 2)}\n`,
  "utf8",
);
