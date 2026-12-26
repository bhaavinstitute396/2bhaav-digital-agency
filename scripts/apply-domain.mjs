#!/usr/bin/env node
/**
 * Applies the confirmed production domain and optional Google Search Console /
 * Bing Webmaster verification tokens from domain-config.json (or CLI flags)
 * across all 7 pages, sitemap.xml, robots.txt, and llms.txt.
 *
 * Usage:
 *   node scripts/apply-domain.mjs --domain https://example.com
 *   node scripts/apply-domain.mjs   (reads domain-config.json)
 */
import fs from 'node:fs';

const cfgPath = 'domain-config.json';
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));

const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--domain' && args[i + 1]) cfg.productionDomain = args[++i];
  if (args[i] === '--gsc' && args[i + 1]) cfg.googleSiteVerification = args[++i];
  if (args[i] === '--bing' && args[i + 1]) cfg.bingMsValidate = args[++i];
}

const rawDomain = (cfg.productionDomain || '').trim().replace(/\/+$/, '');
if (!rawDomain || !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(rawDomain)) {
  console.error('ERROR: Set a valid https:// production domain in domain-config.json or pass --domain https://yourdomain.com');
  process.exit(1);
}
if (/localhost|127\.0\.0\.1|\.vercel\.app|example\.com/i.test(rawDomain)) {
  console.error('ERROR: Refusing to publish localhost, preview (.vercel.app), or example.com into production SEO files.');
  process.exit(1);
}

for (const page of cfg.canonicalPages) {
  let html = fs.readFileSync(page.path, 'utf8');
  const absPage = `${rawDomain}/${page.path}`;
  const absOgImg = `${rawDomain}/${page.ogImage}`;

  // Canonical link
  if (/<link[^>]*rel=["']canonical["'][^>]*>/i.test(html)) {
    html = html.replace(/<link[^>]*rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${absPage}">`);
  } else {
    html = html.replace(/(<meta name="robots"[^>]*>)/i, `$1\n  <link rel="canonical" href="${absPage}">`);
  }

  // og:url
  if (/<meta[^>]*property=["']og:url["'][^>]*>/i.test(html)) {
    html = html.replace(/<meta[^>]*property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${absPage}">`);
  } else {
    html = html.replace(/(<meta property="og:type"[^>]*>)/i, `$1\n  <meta property="og:url" content="${absPage}">`);
  }

  // Absolute og:image & twitter:image
  html = html
    .replace(/<meta property="og:image" content="[^"]*">/i, `<meta property="og:image" content="${absOgImg}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/i, `<meta name="twitter:image" content="${absOgImg}">`);

  // Optional GSC verification meta (never overwrite an existing different tag)
  if (cfg.googleSiteVerification && !/name=["']google-site-verification["']/i.test(html)) {
    html = html.replace(
      /(<meta name="robots"[^>]*>)/i,
      `$1\n  <meta name="google-site-verification" content="${cfg.googleSiteVerification.trim()}">`,
    );
  }

  // Optional Bing msvalidate.01 meta
  if (cfg.bingMsValidate && !/name=["']msvalidate\.01["']/i.test(html)) {
    html = html.replace(
      /(<meta name="robots"[^>]*>)/i,
      `$1\n  <meta name="msvalidate.01" content="${cfg.bingMsValidate.trim()}">`,
    );
  }

  fs.writeFileSync(page.path, html, 'utf8');
  console.log(`Updated production metadata: ${page.path}`);
}

// Generate production sitemap.xml (7 canonical indexable pages only)
const urlEntries = cfg.canonicalPages
  .map(
    (p) => `  <url>
    <loc>${rawDomain}/${p.path}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
fs.writeFileSync('sitemap.xml', sitemapXml, 'utf8');
console.log('Generated production sitemap.xml');

// Update robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${rawDomain}/sitemap.xml
`;
fs.writeFileSync('robots.txt', robotsTxt, 'utf8');
console.log('Updated production robots.txt');

// Update llms.txt relative links to production URLs
let llms = fs.readFileSync('llms.txt', 'utf8');
for (const page of cfg.canonicalPages) {
  llms = llms.replaceAll(`(${page.path})`, `(${rawDomain}/${page.path})`);
}
llms = llms
  .replace('(legal/privacy-policy.html)', `(${rawDomain}/legal/privacy-policy.html)`)
  .replace('(legal/terms.html)', `(${rawDomain}/legal/terms.html)`);
fs.writeFileSync('llms.txt', llms, 'utf8');
console.log('Updated production llms.txt');
