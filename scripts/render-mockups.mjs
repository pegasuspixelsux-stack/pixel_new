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

// Merkado B2B scenes are transparent outside the devices: the page's frames (bg-surface) show behind them.
// MERKADO_VERSION goes into the output filename (hero-v2.webp, ...). Bump it when the look changes, so browsers and
// CDNs cannot keep serving an old image under the same URL, then update the paths in app/(site)/merkado-b2b/page.tsx.
const MERKADO_VERSION = "v2";
const merkado = (name, width, height) => ({ group: "merkado-b2b", name, file: `${name}-${MERKADO_VERSION}`, dir: "merkado-b2b", out: "merkado-b2b", width, height, transparent: true });
// Merkado (restaurants) page: scenes live next to the B2B ones (shared screens.js and photos), output to public/merkado.
const retail = (name, width, height) => ({ group: "merkado-retail", name, file: `${name}-v1`, dir: "merkado-b2b", out: "merkado", width, height, transparent: true });
// Dealio (car dealers) page: same shared screens.js and photos, output to public/dealio.
const dealio = (name, width, height) => ({ group: "dealio-page", name, file: `${name}-v1`, dir: "merkado-b2b", out: "dealio", width, height, transparent: true });
// Oikos (real estate) page: shared screens.js and photos, output to public/oikos.
const oikos = (name, width, height) => ({ group: "oikos-page", name, file: `${name}-v1`, dir: "merkado-b2b", out: "oikos", width, height, transparent: true });
// Nostos (coastal rentals) page: shared screens.js and photos, output to public/nostos.
const nostos = (name, width, height) => ({ group: "nostos-page", name, file: `${name}-v1`, dir: "merkado-b2b", out: "nostos", width, height, transparent: true });
const plataformas = (name) => ({ group: "plataformas", name, dir: "", out: "plataformas", width: 560, height: 420, transparent: false });

const scenes = [
  plataformas("fresco"),
  plataformas("merkadob2b"), // home card for Merkado B2B (the Fresco scene with the Merkado B2B name)
  plataformas("dealio"),
  plataformas("dealio-v2"), // home card v2: coded dealer catalog with car photos
  plataformas("oikos"),
  merkado("hero", 560, 560),
  merkado("pillar-catalogo", 240, 478),
  merkado("pillar-habitual", 240, 478),
  merkado("pillar-panel", 560, 300),
  merkado("feature-cliente", 560, 420),
  merkado("feature-comercio", 560, 420),
  merkado("sim-cliente-pair", 480, 480),
  merkado("sim-validacion", 640, 400),
  merkado("sim-confirmacion", 640, 400),
  merkado("example-carnes", 240, 478),
  merkado("example-huerta", 240, 478),
  merkado("example-agua", 240, 478),
  retail("merkado-hero", 560, 560),
  retail("merkado-burger", 240, 478),
  retail("merkado-pizza", 240, 478),
  retail("merkado-pastas", 240, 478),
  dealio("dealio-hero", 560, 560),
  dealio("dealio-suv", 240, 478),
  dealio("dealio-sedan", 240, 478),
  dealio("dealio-pickup", 240, 478),
  oikos("oikos-hero", 560, 560),
  oikos("oikos-apto", 240, 478),
  oikos("oikos-casa", 240, 478),
  oikos("oikos-desarrollo", 240, 478),
  nostos("nostos-hero", 560, 560),
  nostos("nostos-pde", 240, 478),
  nostos("nostos-canelones", 240, 478),
  nostos("nostos-rocha", 240, 478),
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
  const outName = scene.file ?? scene.name;
  const out = path.join(outDir, `${outName}.webp`);
  const info = await sharp(png).webp({ quality: 86, alphaQuality: 90 }).toFile(out);
  console.log(`${scene.name}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB -> public/${scene.out}/${outName}.webp`);
  await page.close();
}
await browser.close();
