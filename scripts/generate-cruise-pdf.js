/**
 * Builds the Japan cruise PDFs from lib/data/cruises.ts.
 * Run after editing the cruise data: node scripts/generate-cruise-pdf.js
 * Needs Microsoft Edge (used through Playwright).
 */
const fs = require("fs");
const path = require("path");
const ts = require("typescript");
const { chromium } = require("@playwright/test");

const root = path.join(__dirname, "..");

function loadCruises() {
  const source = fs.readFileSync(path.join(root, "lib/data/cruises.ts"), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  });
  const mod = { exports: {} };
  new Function("module", "exports", outputText)(mod, mod.exports);
  // One PDF per part, with the text that both parts share.
  return mod.exports.CRUISES.flatMap((cruise) =>
    (cruise.parts ?? []).map((part) => ({ ...cruise, ...part }))
  );
}

const esc = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const image = (file) =>
  `data:image/webp;base64,${fs.readFileSync(path.join(root, "public", file)).toString("base64")}`;
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

function render(cruise) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(cruise.title)}</title><style>
  body{font:9.6pt/1.4 "Segoe UI",Arial,sans-serif;color:#1e293b;margin:0}
  header{display:flex;align-items:center;gap:12px;margin-bottom:14px}
  header img{width:52px;height:52px;border-radius:50%}
  header strong{font-size:14pt;color:#008081;display:block}
  .hero{height:150px;border-radius:10px;background:url(${image(cruise.heroImage)}) center/cover}
  h1{font:700 23pt Georgia,serif;margin:16px 0 4px}
  h2{font:700 15pt Georgia,serif;color:#008081;margin:14px 0 6px;break-after:avoid}
  .facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
  .facts div{background:#f1f5f9;border-radius:8px;padding:8px 12px}
  .facts b{display:block}
  table{width:100%;border-collapse:collapse}
  td{border-bottom:1px solid #e2e8f0;padding:5px 8px;vertical-align:top}
  td:first-child{width:23%;font-weight:600;color:#008081}
  tr,li{break-inside:avoid}
  ul{margin:0;padding-left:18px} li{margin-bottom:2px}
  .contact{margin-top:14px;background:#008081;color:#fff;border-radius:10px;padding:12px 16px;break-inside:avoid}
  </style></head><body>
  <header><img src="${image("/assets/logo.webp")}" alt=""><div><strong>Global Tourist Centre</strong>Benaulim, South Goa, India</div></header>
  <div class="hero"></div>
  <h1>${esc(cruise.title)}</h1><div>${esc(cruise.subtitle)}</div>
  <div class="facts">${cruise.quickInfo.map((q) => `<div><b>${esc(q.title)}</b>${esc(q.description)}</div>`).join("")}</div>
  <h2>Itinerary</h2><table>${cruise.itinerary
    .map((d) => `<tr><td>${esc(d.time)}</td><td><b>${esc(d.title)}</b><br>${esc(d.description)}</td></tr>`)
    .join("")}</table>
  <h2>What's Included</h2>${list(cruise.inclusions.map((i) => `${i.title}: ${i.description}`))}
  <h2>What's Not Included</h2>${list(cruise.exclusions)}
  <h2>Good to Know</h2>${list(cruise.notes)}
  <div class="contact"><b>Ask for today's fares</b><br>Call or WhatsApp +91 90679 72295 · info@globaltouristcentre.com · globaltouristcentre.com</div>
  </body></html>`;
}

(async () => {
  const cruises = loadCruises();
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    for (const cruise of cruises) {
      const page = await browser.newPage();
      await page.setContent(render(cruise), { waitUntil: "load" });
      const out = path.join(root, "public", cruise.pdf.href);
      await page.pdf({
        path: out,
        format: "A4",
        printBackground: true,
        margin: { top: "14mm", bottom: "14mm", left: "14mm", right: "14mm" },
      });
      console.log(`Saved ${out}`);
    }
  } finally {
    await browser.close();
  }
})();
