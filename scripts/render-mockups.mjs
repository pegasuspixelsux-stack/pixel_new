// Renders the code-built mockups (HTML scenes in scripts/mockups) to WebP in /public, captured at 3x.
//   Plataformas cards: scripts/mockups/<name>.html, 560x420 (the cards' 4:3 holder) -> public/plataformas/<name>.webp
//   Merkado B2B page:  scripts/mockups/merkado-b2b/<name>.html, size per scene -> public/merkado-b2b/<name>.webp
// Usage: npm run mockups                      (all)
//        npm run mockups -- fresco            (one or more scenes by name)
//        npm run mockups -- merkado-b2b       (a whole group)
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// transparent: no scene background (the image sits on a white card with object-contain).
const merkado = (name, width, height, transparent = false) => ({ group: "merkado-b2b", name, dir: "merkado-b2b", out: "merkado-b2b", width, height, transparent });
const plataformas = (name) => ({ group: "plataformas", name, dir: "", out: "plataformas", width: 560, height: 420, transparent: false });

const scenes = [
  plataformas("fresco"),
  plataformas("dealio"),
  plataformas("oikos"),
  merkado("hero", 560, 560),
  merkado("pillar-catalogo", 260, 500, true),
  merkado("pillar-habitual", 260, 500, true),
  merkado("pillar-panel", 560, 300, true),
  merkado("feature-cliente", 560, 420),
  merkado("feature-comercio", 560, 420),
  merkado("sim-cliente", 360, 640),
  merkado("sim-validacion", 640, 400),
  merkado("sim-confirmacion", 640, 400),
];

const args = process.argv.slice(2);
const picked = args.length ? scenes.filter((s) => args.includes(s.name) || args.includes(s.group)) : scenes;
if (!picked.length) throw new Error(`No scene matches: ${args.join(", ")}`);

const browser = await chromium.launch();
for (const scene of picked) {
  const page = await browser.newPage({ viewport: { width: scene.width, height: scene.height }, deviceScaleFactor: 3 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const file = pathToFileURL(path.join(root, "scripts", "mockups", scene.dir, `${scene.name}.html`)).href;
  await page.goto(file, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  if (errors.length) throw new Error(`${scene.name}: ${errors.join("; ")}`);
  const png = await page.screenshot({ type: "png", omitBackground: scene.transparent });
  const outDir = path.join(root, "public", scene.out);
  await mkdir(outDir, { recursive: true });
  const out = path.join(outDir, `${scene.name}.webp`);
  const info = await sharp(png).webp({ quality: 86, alphaQuality: 90 }).toFile(out);
  console.log(`${scene.name}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB -> public/${scene.out}/${scene.name}.webp`);
  await page.close();
}
await browser.close();
