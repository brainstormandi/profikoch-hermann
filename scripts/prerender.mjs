import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function stripInitialHiddenMotionStyles(html) {
  return html
    .replace(/\sstyle="opacity:\s*0;?\s*(?:transform:[^"]*)?"/g, '')
    .replace(/\sstyle="opacity:\s*0[^"]*"/g, '');
}

function injectMeta(template, route, appHtml) {
  const safeTitle = escapeHtml(route.title);
  const safeDescAttr = escapeAttr(route.description);
  const safeTitleAttr = escapeAttr(route.title);
  const safeKeywordsAttr = escapeAttr(route.keywords);
  const safeCanonical = escapeAttr(route.canonical);
  const jsonLd = JSON.stringify(route.schema, null, 2);

  const visibleAppHtml = stripInitialHiddenMotionStyles(appHtml);
  let html = template.replace('<div id="root"></div>', `<div id="root">${visibleAppHtml}</div>`);

  if (route.path !== '/') {
    html = html.replace(/\s*<link rel="preload" as="image" href="\/hero\/frame-01\.webp"[^>]*\/?>/, '');
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${safeKeywordsAttr}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="de-AT" href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="de-AT" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<link rel="alternate" hreflang="x-default" href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="x-default" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  html = html.replace(
    /<meta name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json">\n${jsonLd}\n  </script>`
  );

  return html;
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render, ROUTE_SEO_LIST } = await import(serverEntryUrl);

  for (const route of ROUTE_SEO_LIST) {
    const appHtml = render(route.path);
    const fullHtml = injectMeta(template, route, appHtml);
    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\//, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, fullHtml, 'utf-8');
    console.log(`Pre-rendered ${route.path} -> ${path.relative(rootDir, outPath)}`);
  }

  await fs.rm(ssrDir, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
