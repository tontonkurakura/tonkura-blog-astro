#!/usr/bin/env node
/**
 * Syncs the Reading-First Neurology Atlas monograph reader from ../neurology-notes/app
 * into public/handbook/ so it is served directly at /handbook/ on tonkura-blog-astro.
 *
 * Single source of truth: edit notes and reader code in ../neurology-notes,
 * never edit public/handbook/ directly.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BLOG_ROOT = path.resolve(__dirname, "..");
const SOURCE_APP = path.resolve(
  BLOG_ROOT,
  process.env.NEUROLOGY_NOTES_APP || "../neurology-notes/app"
);
const TARGET_DIR = path.join(BLOG_ROOT, "public", "handbook");

if (!fs.existsSync(path.join(SOURCE_APP, "package.json"))) {
  console.error(
    `Error: neurology-notes/app not found at ${SOURCE_APP}.\n` +
      `Set NEUROLOGY_NOTES_APP=/path/to/neurology-notes/app if located elsewhere.`
  );
  process.exit(1);
}

console.log(`Building Neurology Atlas reader in ${SOURCE_APP} (VITE_BASE=/handbook/)...`);
execFileSync("npm", ["run", "build"], {
  cwd: SOURCE_APP,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_BASE: "/handbook/",
  },
});

const distDir = path.join(SOURCE_APP, "dist");
if (!fs.existsSync(path.join(distDir, "index.html"))) {
  console.error(`Error: expected build output at ${distDir}/index.html`);
  process.exit(1);
}

fs.rmSync(TARGET_DIR, { recursive: true, force: true });
fs.mkdirSync(TARGET_DIR, { recursive: true });
fs.cpSync(distDir, TARGET_DIR, { recursive: true });

console.log(`Synced Neurology Atlas reader -> ${path.relative(BLOG_ROOT, TARGET_DIR)}/`);
