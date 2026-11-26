// Renders the Plataformas card mockups (scripts/mockups/*.html) to public/plataformas/*.webp.
// Each scene is 560x420 CSS px (the cards' 4:3 holder) captured at 3x = 1680x1260 px.
// Usage: npm run mockups            (all)
//        npm run mockups -- fresco  (one or more by name)
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const scenes = ["fresco", "dealio", "oikos"];
const picked = process.argv.slice(2).filter((n) => scenes.includes(n));
const outDir = path.join(root, "public", "plataformas");

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 560, height: 420 }, deviceScaleFactor: 3 });

for (const name of picked.length ? picked : scenes) {
  const file = pathToFileURL(path.join(root, "scripts", "mockups", `${name}.html`)).href;
  await page.goto(file, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: "png" });
  const out = path.join(outDir, `${name}.webp`);
  const info = await sharp(png).webp({ quality: 86 }).toFile(out);
  console.log(`${name}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB -> public/plataformas/${name}.webp`);
}

await browser.close();
