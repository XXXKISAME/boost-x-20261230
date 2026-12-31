// Entry (validated).
// Entry (validated).
// Validate the 1-4 quoted-post URLs in POSTS.json, then copy it to output.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const data = JSON.parse(readFileSync(source, "utf8")) as { posts?: unknown };
if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  console.error("POSTS.json must list 1 to 4 posts");
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of data.posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`bad post url: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(data.posts).size !== data.posts.length) {
  console.error("duplicate post url");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`Validated ${data.posts.length} posts`);
