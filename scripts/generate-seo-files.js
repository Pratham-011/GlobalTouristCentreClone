/* Writes the redirects (vercel.json, public/.htaccess) and the sitemaps from
   the page folders and the data files. Runs before every build. */
const fs = require("fs");
const path = require("path");
const ts = require("typescript");
const { ALL_LANGUAGES, ENGLISH, TRANSLATED, FOLDERS } = require("./redirects");

const ROOT = path.join(__dirname, "..");
const SITE = "https://globaltouristcentre.com";
const LANGUAGES = ["fr", "it", "de", "ru"];

/** Change a date only when the content of those pages changes. */
const LAST_CHANGED = "2026-12-29";
const LAST_CHANGED_BY_PATH = {
  "/legal/privacy-policy/": "2026-10-18",
  "/legal/terms-and-conditions/": "2026-10-18",
};

/** Forms and unlisted pages that must stay out of search. */
const NOT_INDEXED = ["/thank-you/", "/enroll/"];
/** Shown in every language, but the text is English only. */
const ENGLISH_ONLY = ["/blog/a-day-in-south-goa/"];

/** Loads a TypeScript data file. Its own imports are not needed here. */
function loadData(file) {
  const source = fs.readFileSync(path.join(ROOT, file), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const loaded = { exports: {} };
  new Function("module", "exports", "require", outputText)(loaded, loaded.exports, () => ({}));
  return loaded.exports;
}

function write(file, text) {
  const target = path.join(ROOT, file);
  if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === text) return;
  fs.writeFileSync(target, text);
  console.log(`Updated ${file}`);
}

/* ---------------- Redirects ---------------- */

function writeVercelRedirects() {
  const file = "vercel.json";
  const config = JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
  const locale = `/:locale(${LANGUAGES.join("|")})`;
  const rules = [];
  const add = (source, destination) => {
    // With and without the final slash, so there is only one redirect
    for (const from of [source.replace(/\/$/, ""), source]) {
      rules.push({ source: from, destination, permanent: true });
    }
  };

  for (const [from, to] of Object.entries({ ...ALL_LANGUAGES, ...ENGLISH })) add(from, to);
  for (const [from, to] of Object.entries({ ...ALL_LANGUAGES, ...TRANSLATED })) {
    add(`${locale}${from}`, `/:locale${to}`);
  }
  for (const [from, to] of Object.entries(FOLDERS)) {
    rules.push({ source: `${from}:path*`, destination: to, permanent: true });
    rules.push({ source: `${locale}${from}:path*`, destination: `/:locale${to}`, permanent: true });
  }
  // English pages have no /en/ in the URL
  add("/en/", "/");
  rules.push({ source: "/en/:path+", destination: "/:path+/", permanent: true });

  config.redirects = rules;
  write(file, `${JSON.stringify(config, null, 2)}\n`);
}

function writeHtaccess() {
  const languages = `(${LANGUAGES.join("|")})`;
  const clean = (url) => url.replace(/^\/|\/$/g, "").replace(/\./g, "\\.");
  const target = (url) => `https://%{HTTP_HOST}${url}`;
  const rules = [];

  for (const [from, to] of Object.entries({ ...ALL_LANGUAGES, ...ENGLISH })) {
    rules.push(`RewriteRule ^${clean(from)}/?$ ${target(to)} [R=301,L]`);
  }
  for (const [from, to] of Object.entries({ ...ALL_LANGUAGES, ...TRANSLATED })) {
    rules.push(`RewriteRule ^${languages}/${clean(from)}/?$ ${target(`/$1${to}`)} [R=301,L]`);
  }
  for (const [from, to] of Object.entries(FOLDERS)) {
    rules.push(`RewriteRule ^${clean(from)}(/.*)?$ ${target(to)} [R=301,L]`);
    rules.push(`RewriteRule ^${languages}/${clean(from)}(/.*)?$ ${target(`/$1${to}`)} [R=301,L]`);
  }
  rules.push(`RewriteRule ^en/?$ ${target("/")} [R=301,L]`);
  rules.push(`RewriteRule ^en/(.+?)/?$ ${target("/$1/")} [R=301,L]`);

  write(
    "public/.htaccess",
    `# Written by scripts/generate-seo-files.js. Edit scripts/redirects.js instead.
ErrorDocument 404 /custom-404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  ${rules.join("\n  ")}

  # Every page URL ends with a slash
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteRule ^(.+[^/])$ https://%{HTTP_HOST}/$1/ [R=301,L]

  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
</IfModule>
`
  );
}

/* ---------------- Sitemaps ---------------- */

/** Page folders of one language, e.g. "/destinations/[category]/". */
function findRoutes(folder, route = "/") {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === "page.tsx") return [route];
    if (!entry.isDirectory()) return [];
    const isGroup = entry.name.startsWith("(");
    return findRoutes(path.join(folder, entry.name), isGroup ? route : `${route}${entry.name}/`);
  });
}

function getPages(folder, isEnglish) {
  const { TOUR_CATEGORIES } = loadData("lib/data/tour-slugs.ts");
  const { DESTINATION_TOURS, luxuryPageContent } = loadData("lib/data/luxury-page-content.ts");
  const { legalPages } = loadData("lib/legalPages.ts");
  const { CRUISES } = loadData("lib/data/cruises.ts");

  const expand = {
    "/destinations/[category]/": () =>
      Object.keys(TOUR_CATEGORIES).map((category) => `/destinations/${category}/`),
    "/destinations/[category]/[tour]/": () =>
      Object.entries(TOUR_CATEGORIES).flatMap(([category, tours]) =>
        tours.map((tour) => `/destinations/${category}/${tour}/`)
      ),
    "/luxury-trips/[destinationSlug]/": () =>
      [...new Set([...Object.keys(luxuryPageContent), "maharaja-train-tour-package"])].map(
        (slug) => `/luxury-trips/${slug}/`
      ),
    "/luxury-trips/[destinationSlug]/[tourSlug]/": () =>
      Object.entries(DESTINATION_TOURS).flatMap(([destination, tours]) =>
        tours.map((tour) => `/luxury-trips/${destination}/${tour}/`)
      ),
    "/legal/[slug]/": () => Object.keys(legalPages).map((slug) => `/legal/${slug}/`),
    "/cruises/[category]/": () => ["/cruises/domestic/", "/cruises/international/"],
    "/cruises/[category]/[slug]/": () =>
      CRUISES.map((cruise) => `/cruises/${cruise.category}/${cruise.slug}/`),
  };

  const pages = findRoutes(path.join(ROOT, folder)).flatMap((route) => {
    if (!route.includes("[")) return [route];
    if (!expand[route]) throw new Error(`Add ${route} to scripts/generate-seo-files.js`);
    return expand[route]();
  });

  const skip = isEnglish ? Object.keys(ENGLISH) : ENGLISH_ONLY;
  return [...new Set(pages)]
    .filter((page) => !skip.includes(page) && !NOT_INDEXED.some((start) => page.startsWith(start)))
    .sort();
}

function writeSitemap(file, prefix, pages) {
  const urls = pages.map((page) => {
    const date = LAST_CHANGED_BY_PATH[page] ?? LAST_CHANGED;
    return `  <url><loc>${SITE}${prefix}${page}</loc><lastmod>${date}</lastmod></url>`;
  });
  write(
    file,
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
  );
}

writeVercelRedirects();
writeHtaccess();
writeSitemap("public/sitemap.xml", "", getPages("app/(default)", true));
for (const language of LANGUAGES) {
  writeSitemap(`public/${language}/sitemap.xml`, `/${language}`, getPages("app/[locale]", false));
}
