/**
 * Génère les images du site (partage social 1200×630, icônes) à partir de HTML,
 * avec Chromium (Playwright). Usage : npm run og  — puis commiter public/*.png.
 * Playwright n'est pas une dépendance du projet : il doit être disponible sur la machine.
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
const favicon = await readFile(`${root}public/favicon.svg`, "utf8");
const fontCss = (pkg, file) => `${root}node_modules/@fontsource-variable/${pkg}/files/${file}`;

const fonts = `
@font-face { font-family: "Bricolage"; src: url("file://${fontCss("bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Inter"; src: url("file://${fontCss("inter", "inter-latin-wght-normal.woff2")}") format("woff2"); font-weight: 100 900; }
`;

const og = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; font-family: Inter; background: #fbf8f3; color: #17140f; position: relative; overflow: hidden; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(23,20,15,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,20,15,.05) 1px, transparent 1px); background-size: 40px 40px; }
.glow { position: absolute; right: -120px; top: -160px; width: 620px; height: 620px; border-radius: 50%; background: radial-gradient(circle, #ffe4d1 0%, rgba(255,228,209,0) 70%); }
.wrap { position: relative; padding: 70px 80px; height: 100%; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 16px; font-family: Bricolage; font-weight: 700; font-size: 34px; }
.brand svg { width: 58px; height: 58px; }
.brand b { color: #b8420c; }
h1 { font-family: Bricolage; font-weight: 800; font-size: 66px; line-height: 1.04; letter-spacing: -1.6px; margin-top: 46px; max-width: 760px; }
h1 span { color: #b8420c; }
p { margin-top: 22px; font-size: 28px; color: #3d362c; max-width: 760px; }
.foot { margin-top: auto; display: flex; gap: 14px; }
.chip { padding: 12px 22px; border-radius: 999px; background: #fff; border: 1px solid #e3d8c7; font-size: 22px; font-weight: 600; color: #3d362c; }
.chip.g { background: #08663d; color: #fff; border-color: #08663d; }
.pin { position: absolute; right: 120px; top: 190px; width: 190px; filter: drop-shadow(0 24px 30px rgba(184,66,12,.35)); }
</style></head><body><div class="grid"></div><div class="glow"></div>
<svg class="pin" viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.6 0 20.3 12 32 12 32s12-11.7 12-20.4C24 5.2 18.6 0 12 0Z" fill="#B8420C"/><rect x="7.9" y="11.6" width="2.3" height="3.8" rx=".8" fill="#fff"/><rect x="10.85" y="9.7" width="2.3" height="5.7" rx=".8" fill="#fff"/><rect x="13.8" y="7.8" width="2.3" height="7.6" rx=".8" fill="#fff"/></svg>
<div class="wrap">
  <div class="brand">${favicon}<span>Boost<b>My</b>Commerce</span></div>
  <h1>Votre commerce, <span>bien visible</span> sur Google Maps.</h1>
  <p>Création et suivi de fiches Google pour les commerces du Niger.</p>
  <div class="foot"><span class="chip g">Audit gratuit en 48 h</span><span class="chip">Prix en FCFA</span><span class="chip">Niamey · tout le Niger</span></div>
</div></body></html>`;

const icon = (size, radius) => `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;overflow:hidden}svg{width:${size}px;height:${size}px;display:block}</style></head><body>${favicon.replace('rx="11"', `rx="${radius}"`)}</body></html>`;

const tmp = await mkdtemp(join(tmpdir(), "bmc-og-"));
const browser = await chromium.launch();
async function shot(html, width, height, path) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  // Page servie depuis un fichier local : sinon Chromium refuse de charger les polices en file://.
  const file = join(tmp, "page.html");
  await writeFile(file, html);
  await page.goto(`file://${file}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/${path}`, omitBackground: true });
  await page.close();
  console.log("écrit :", path);
}
await shot(og, 1200, 630, "og.png");
await shot(icon(180, 0), 180, 180, "apple-touch-icon.png");
await shot(icon(512, 0), 512, 512, "icon-512.png");
await shot(icon(32, 9), 32, 32, "favicon-32.png");
await browser.close();
await rm(tmp, { recursive: true, force: true });
