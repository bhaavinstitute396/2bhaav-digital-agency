# Search Console, Bing Webmaster & Social Preview Setup Guide — Bhaav Digital Agency

Follow these steps once your final custom domain is connected to production hosting.

---

## 1. Apply Your Final Custom Domain (Automated)
1. Open `domain-config.json` and set:
   - `"productionDomain"`: `"https://yourdomain.com"` (no trailing slash)
2. Run:
   ```bash
   node scripts/apply-domain.mjs
   ```
   This updates all 7 pages with `<link rel="canonical">`, `<meta property="og:url">`, absolute `https://` `og:image` / `twitter:image` (`1200x630` JPEG), generates production `sitemap.xml` (7 canonical indexable pages only), activates `Sitemap:` in `robots.txt`, and converts `llms.txt` page links to production URLs.

---

## 2. Google Search Console Verification & Submission (Account Access Required)
Currently: **Not verified** (`google-site-verification` meta tag and `google*.html` verification file are intentionally absent until your token is issued).

Choose one of two supported methods:
- **Option A — DNS TXT Verification (Recommended for Domain Property):**
  1. Sign in to [Google Search Console](https://search.google.com/search-console) with the agency Google account.
  2. Click **Add property** -> choose **Domain** -> enter your confirmed custom domain.
  3. Copy the Google DNS TXT record (`google-site-verification=...`) and add it in your domain registrar DNS panel.
  4. Click **Verify** inside Search Console after DNS propagation.
- **Option B — HTML Tag Verification (Automated via `apply-domain.mjs`):**
  1. Add a **URL prefix** property (`https://yourdomain.com/`) and select **HTML tag**.
  2. Copy only the token string from `content="..."`.
  3. Put that token in `"googleSiteVerification"` inside `domain-config.json` and run `node scripts/apply-domain.mjs`.
  4. Commit & deploy, then click **Verify** in Google Search Console.
- **Submit Sitemap:** Once verified, open **Indexing -> Sitemaps**, enter `sitemap.xml`, and click **Submit**.

---

## 3. Bing Webmaster Tools Verification & Submission (Account Access Required)
Currently: **Not verified** (`msvalidate.01` meta tag and `BingSiteAuth.xml` are intentionally absent until your code is issued).

- **Option A — Import from Verified Google Search Console (Fastest):**
  1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters) using the agency Microsoft account.
  2. Choose **Import from Google Search Console** once Google verification is complete.
- **Option B — HTML Meta Tag (`msvalidate.01`) or `BingSiteAuth.xml`:**
  1. Add your site URL in Bing Webmaster Tools and copy the `msvalidate.01` content code (or download `BingSiteAuth.xml` to the project root).
  2. Paste the code into `"bingMsValidate"` inside `domain-config.json` and run `node scripts/apply-domain.mjs` (or commit `BingSiteAuth.xml` to root).
  3. Deploy and click **Verify** in Bing Webmaster Tools, then submit `https://yourdomain.com/sitemap.xml` under **Sitemaps**.

---

## 4. Open Graph & Social Preview Verification (Post-Domain)
After deploying the custom domain over HTTPS, validate all 7 URLs using:
- **Facebook / Meta Sharing Debugger:** Test `og:title`, `og:description`, and `1200x630` JPEG `og:image` (`images/og/og-*.jpg`) rendering.
- **LinkedIn Post Inspector:** Paste a page URL and confirm clean card thumbnail, title, and description.
- **WhatsApp Preview Check:** Send any page URL in a test WhatsApp chat to verify crisp `1200x630` thumbnail preview.
