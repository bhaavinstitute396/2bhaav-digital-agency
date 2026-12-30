#!/usr/bin/env node
/**
 * Applies the confirmed production domain and optional Google Search Console /
 * Bing Webmaster verification tokens from domain-config.json (or CLI flags)
 * across all core pages, dedicated service pillars, blog routes, sitemap.xml,
 * robots.txt, and llms.txt.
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

function toCanonicalRel(filePath) {
  if (filePath.endsWith('/index.html')) {
    return filePath.slice(0, -'index.html'.length);
  }
  return filePath;
}

for (const page of cfg.canonicalPages) {
  let html = fs.readFileSync(page.path, 'utf8');
  const relUrl = toCanonicalRel(page.path);
  const absPage = `${rawDomain}/${relUrl}`;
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
  console.log(`Updated production metadata: ${page.path} -> ${absPage}`);
}

// Generate production sitemap.xml (indexable routes only; omits deprecated changefreq/priority)
const urlEntries = cfg.canonicalPages
  .map(
    (p) => `  <url>
    <loc>${rawDomain}/${toCanonicalRel(p.path)}</loc>
    <lastmod>${p.lastmod}</lastmod>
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

// Ensure legal utility pages also get canonical URLs when production domain is finalized
for (const legalRel of ['legal/privacy-policy.html', 'legal/terms.html']) {
  let lHtml = fs.readFileSync(legalRel, 'utf8');
  const absLegal = `${rawDomain}/${legalRel}`;
  const absHomeOg = `${rawDomain}/01._home_bhaav_digital_agency/images/og/og-home.jpg`;
  if (/<link[^>]*rel=["']canonical["'][^>]*>/i.test(lHtml)) {
    lHtml = lHtml.replace(/<link[^>]*rel=["']canonical["'][^>]*>/i, `<link rel="canonical" href="${absLegal}">`);
  } else {
    lHtml = lHtml.replace(/(<meta name="robots"[^>]*>)/i, `$1\n  <link rel="canonical" href="${absLegal}">`);
  }
  lHtml = lHtml
    .replace(/<meta property="og:image" content="[^"]*">/i, `<meta property="og:image" content="${absHomeOg}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/i, `<meta name="twitter:image" content="${absHomeOg}">`);
  fs.writeFileSync(legalRel, lHtml, 'utf8');
  console.log(`Updated production metadata: ${legalRel}`);
}

// Update robots.txt preserving explicit AI search groups & Content-Signal
const robotsTxt = `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /

User-agent: Googlebot
User-agent: Applebot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
Content-Signal: search=yes, ai-input=yes
Allow: /

Sitemap: ${rawDomain}/sitemap.xml
`;
fs.writeFileSync('robots.txt', robotsTxt, 'utf8');
console.log('Updated production robots.txt');

// Update llms.txt relative links to production URLs
let llms = fs.readFileSync('llms.txt', 'utf8');
for (const page of cfg.canonicalPages) {
  const rel = toCanonicalRel(page.path);
  llms = llms.replaceAll(`(${rel})`, `(${rawDomain}/${rel})`);
}
llms = llms
  .replace('(legal/privacy-policy.html)', `(${rawDomain}/legal/privacy-policy.html)`)
  .replace('(legal/terms.html)', `(${rawDomain}/legal/terms.html)`);
fs.writeFileSync('llms.txt', llms, 'utf8');
console.log('Updated production llms.txt');
