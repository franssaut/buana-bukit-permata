import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ROUTE_META, OG_IMAGE_URL, buildJsonLd } from '../src/data/seoConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrEntryPath = path.join(rootDir, 'dist-ssr', 'entry-server.js');

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);

function escAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHead(routePath) {
  const meta = ROUTE_META[routePath];
  const lines = [];

  lines.push(`<title>${escAttr(meta.title)}</title>`);
  lines.push(`<meta name="title" content="${escAttr(meta.title)}" />`);
  lines.push(`<meta name="description" content="${escAttr(meta.description)}" />`);
  if (meta.keywords) {
    lines.push(`<meta name="keywords" content="${escAttr(meta.keywords)}" />`);
  }
  lines.push(`<meta name="author" content="Frans Rumah Batam" />`);

  if (meta.noindex) {
    lines.push(`<meta name="robots" content="noindex, follow" />`);
  } else {
    lines.push(`<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`);
    lines.push(`<meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`);
    lines.push(`<meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />`);
  }

  if (meta.canonical) {
    lines.push(`<link rel="canonical" href="${escAttr(meta.canonical)}" />`);
  }

  if (meta.preloadImage) {
    lines.push(`<link rel="preload" as="image" type="image/webp" href="${escAttr(meta.preloadImage)}" fetchpriority="high" />`);
  }

  // Open Graph
  lines.push(`<meta property="og:type" content="website" />`);
  if (meta.canonical) {
    lines.push(`<meta property="og:url" content="${escAttr(meta.canonical)}" />`);
  }
  lines.push(`<meta property="og:site_name" content="Buana Bukit Permata Batam" />`);
  lines.push(`<meta property="og:locale" content="id_ID" />`);
  lines.push(`<meta property="og:title" content="${escAttr(meta.ogTitle || meta.title)}" />`);
  lines.push(`<meta property="og:description" content="${escAttr(meta.ogDescription || meta.description)}" />`);
  lines.push(`<meta property="og:image" content="${escAttr(OG_IMAGE_URL)}" />`);
  lines.push(`<meta property="og:image:secure_url" content="${escAttr(OG_IMAGE_URL)}" />`);
  lines.push(`<meta property="og:image:width" content="1200" />`);
  lines.push(`<meta property="og:image:height" content="630" />`);
  lines.push(`<meta property="og:image:alt" content="Fasad depan rumah Buana Bukit Permata Tipe 36+(45)/72 Tembesi Batam" />`);

  // Twitter
  lines.push(`<meta name="twitter:card" content="summary_large_image" />`);
  if (meta.canonical) {
    lines.push(`<meta name="twitter:url" content="${escAttr(meta.canonical)}" />`);
  }
  lines.push(`<meta name="twitter:title" content="${escAttr(meta.ogTitle || meta.title)}" />`);
  lines.push(`<meta name="twitter:description" content="${escAttr(meta.ogDescription || meta.description)}" />`);
  lines.push(`<meta name="twitter:image" content="${escAttr(OG_IMAGE_URL)}" />`);

  // JSON-LD
  const jsonLd = buildJsonLd(routePath);
  if (jsonLd) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`);
  }

  return lines.join('\n    ');
}

const routes = [
  { routePath: '/', outFile: path.join(distDir, 'index.html') },
  { routePath: '/tipe-36-72/', outFile: path.join(distDir, 'tipe-36-72', 'index.html') },
  { routePath: '/simulasi-cash-bertahap/', outFile: path.join(distDir, 'simulasi-cash-bertahap', 'index.html') },
  { routePath: '/lokasi-tembesi-simpang-barelang/', outFile: path.join(distDir, 'lokasi-tembesi-simpang-barelang', 'index.html') },
  { routePath: '/404', outFile: path.join(distDir, '404.html') },
];

for (const { routePath, outFile } of routes) {
  const appHtml = render(routePath);
  const headHtml = buildHead(routePath);
  const finalHtml = template
    .replace('<!--app-head-->', headHtml)
    .replace('<!--app-html-->', appHtml);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, finalHtml, 'utf-8');
  console.log(`Prerendered ${routePath} -> ${path.relative(rootDir, outFile)} (${(Buffer.byteLength(finalHtml) / 1024).toFixed(1)} KB)`);
}

// Clean up temporary SSR build output
fs.rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
console.log('Done prerendering all routes.');
