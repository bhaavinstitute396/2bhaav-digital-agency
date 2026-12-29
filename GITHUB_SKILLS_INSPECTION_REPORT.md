# GitHub Skills Inspection & Antigravity Compatibility Report

**Project:** Bhaav Digital Agency (`C:\Users\user\Desktop\bhaav agency website\stitch_bhaav_digital_agency_website`)  
**Phase:** Inspection-Only (No new skills installed; no website HTML/CSS/JS modified; nothing committed or pushed)  
**Target Stack:** Static HTML (`01`–`07` + `legal/` + root `index.html`/`404.html`), precompiled Tailwind CSS (`bhaav-tailwind.css`), vanilla JS & ES modules (`LiquidNavbarMount.js`, `bhaav-motion.js`, `SmartIndustryDiscovery.js`, `SilkRibbonSection.js`, `glass-folder-cards.js`, `FuzzyGazeFooterBg.js`, etc.)

---

## 1. Executive Summary

Five candidate GitHub skills/toolkits were cloned into a temporary directory, inspected across `SKILL.md`, `references/`, `LICENSE`, manifests, installers, and Python/shell scripts, and evaluated against Antigravity's customization system and the Bhaav Digital Agency static website stack:

| ID | Source | License | Compatibility | Security | Recommendation |
|---|---|---|---|---|---|
| **A** | `coreyhaines31/marketingskills` → `skills/seo-audit` (v2.3.1) | MIT (`2025 Corey Haines`) | **Adaptable** (near-native Markdown) | **Low** | **Optional / Selective** — Strong diagnostic guides (`rankings-push.md`, `title-tags.md`, `ai-writing-detection.md`), but high functional overlap & exact name collision with already-installed `claude-seo` `seo-audit`. If installed, namespace as `marketing-seo-audit` and adapt `web_fetch`/browser notes. |
| **B** | `AgriciDaniel/claude-seo` → `skills/seo-technical` (v3.0.1) | MIT (`2026 agricidaniel`) | **Adaptable** *(Already adapted & installed)* | **Low** | **Do NOT re-install** — Already adapted (`runtime.py` Windows PowerShell runner + `%LOCALAPPDATA%\claude-seo\.venv`) and verified active at `C:\Users\user\.gemini\config\plugins\claude-seo\skills\seo-technical\`. |
| **C** | `coreyhaines31/marketingskills` → `skills/schema` (v2.0.5) | MIT (`2025 Corey Haines`) | **Adaptable** (near-native Markdown) | **Low** | **Skip or Merge References Only** — High overlap with already-installed `claude-seo` `seo-schema` (which also bundles Python JSON-LD validators/generators). `schema-examples.md` contains `FAQPage` and `HowTo` templates that conflict with `claude-seo`'s stricter anti-`HowTo` rule unless filtered. |
| **D** | `coreyhaines31/marketingskills` → `skills/copywriting` (v2.4.1) | MIT (`2025 Corey Haines`) | **Adaptable** (near-native Markdown) | **Low** | **HIGHLY RECOMMENDED (Install)** — Zero functional overlap with `claude-seo`. Covers conversion messaging, headline synthesis, evidence-gated claims, CTA honesty on static HTML, and an extensive "No AI Tells" editorial check (`ai-tells.md`). |
| **E** | `Ghanyte/geo-seo-audit` (2026 fork) | MIT (`2026 Abdelghani Ennadif`) | **Adaptable (Skill Docs Only) / Toolkit Not Recommended As-Is** | **Medium** | **Do NOT install full toolkit/installers** — `install-win.ps1` breaks on PowerShell 5.1 (`??`), uses global `pip install --user`, Python modules lack SSRF guards on `requests.get`, scrapes Startpage/Brave HTML with desktop UAs, and overlaps heavily with `claude-seo` `seo-geo`/`seo-agentic`. Optionally extract **only** its pure Markdown methodology (`BLUF`, `Mount AI` anti-patterns, `29 AI bots` taxonomy, `Enhanced Entity Pages` concept) as a lightweight standalone Antigravity skill `geo-methodology`. |

---

## 2. Individual Inspection Results (All 5 Sources)

### Source A: `coreyhaines31/marketingskills/skills/seo-audit`

- **Verified Contents:** `SKILL.md` (v2.3.1), `evals/evals.json`, and 9 reference files (`ai-writing-detection.md`, `international-seo.md`, `local-seo-pages-and-measurement.md`, `local-seo-profile-and-citations.md`, `local-seo.md`, `on-page-and-content.md`, `rankings-push.md`, `technical-seo.md`, `title-tags.md`). Repo root has `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json`, and `LICENSE` (MIT).
- **Original Target Platform:** Multi-agent specification (`agentskills.io`, Claude Code, Codex, Cursor, Windsurf). Pure Markdown knowledge & workflow pack with **no executable scripts or hooks**.
- **Compatibility:** **Adaptable.**
  - Works natively in Antigravity once copied into a skill folder, **with minor text adaptations**:
    - References `web_fetch`, `curl`, and "Browser tool" — in Antigravity these map to `browser` subagent, `read_file` on local static HTML, `search_web`, or `claude-seo`'s SSRF-safe `fetch_page.py` / `render_page.py`.
    - Checks `.agents/product-marketing.md` / `.claude/product-marketing.md` (optional context file).
    - Cross-references optional sibling skills (`ai-seo`, `programmatic-seo`, `site-architecture`, `schema`, `cro`, `analytics`, `link-building`) and external tools (`Firecrawl`, `SEOmator`, `Ahrefs`, `Semrush`, `Magister`).
- **Security:** **Low.** No scripts, no credentials access, no telemetry. Explicitly warns that fetched pages are untrusted data (anti-prompt-injection).
- **SEO Currency & Accuracy:** Current for 2026 — uses **INP** (`<= 200ms`, not FID), warns against `web_fetch` stripping `<script type="application/ld+json">`, documents back-button hijacking enforcement (June 2026) and Google Favorites (Dec 2026), and recommends local Lighthouse CLI fallback when PSI is unavailable.
- **Fit for Bhaav Static Site Stack:** Very good for reviewing static HTML pages (`01`–`07`) by inspecting rendered DOM via `browser` subagent or reading the `.html` files directly, checking title-tag rewrites, and executing positions 8–20 pushes (`rankings-push.md`).
- **Dependencies & Complexity:** Zero Python/Node dependencies. Low complexity (1–2 minutes to adapt and copy).
- **Overlap:** High overlap + **exact skill-name collision** (`seo-audit`) with already-installed `AgriciDaniel/claude-seo` (`seo-audit`).
- **Recommended Method:** Only install if desired for `rankings-push.md`, `title-tags.md`, and `ai-writing-detection.md`; **must rename folder & `name:` frontmatter to `marketing-seo-audit`** to prevent shadowing `claude-seo`'s `seo-audit`.

---

### Source B: `AgriciDaniel/claude-seo/skills/seo-technical`

- **Verified Contents (Upstream vs. Installed):** `SKILL.md` (v3.0.1), `LICENSE.txt` (MIT), `references/stack-cve-exposure.md`. Calls shared scripts (`sitemap_discovery.py`, `transport_check.py`, `page_checks.py`, `render_page.py`, `agent_ux_check.py`, `agentic_check.py`, `pagespeed_check.py`, `crux_history.py`, `gsc_inspect.py`) via `runtime.py`.
- **Original Target Platform:** Claude Code (`~/.claude/skills/` + `${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo` bash wrapper + `hooks/hooks.json`).
- **Current Machine Status:** **Already adapted and installed** at `C:\Users\user\.gemini\config\plugins\claude-seo\skills\seo-technical\`!
  - `${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo` was adapted to `python "C:/Users/user/.gemini/config/plugins/claude-seo/scripts/runtime.py"` so PowerShell 5.1 executes scripts natively.
  - Isolated Python 3.12 `.venv` is already initialized at `C:\Users\user\AppData\Local\claude-seo\.venv` (`runtime.py doctor --json` → `"ready": true`, `"browser_ready": false`).
  - Live `seo-technical` subagent activation and `page_checks.py` execution against Bhaav's homepage HTML were verified.
- **Compatibility:** **Adaptable (Already Adapted).** Native upstream `install.ps1` does not install into Antigravity paths and relies on bash wrappers.
- **Security:** **Low.** Protected by `scripts/url_safety.py` (strict SSRF + DNS-rebinding pinning, private/loopback IP blocking unless `CLAUDE_SEO_LOCAL_TARGETS` is explicitly set). *Note for Bhaav local testing:* Auditing `http://localhost:4173` directly with `fetch_page.py` requires `CLAUDE_SEO_LOCAL_TARGETS="localhost:4173"` or auditing saved HTML via `page_checks.py --file ...`.
- **Fit for Bhaav Static Site Stack:** Ideal. Since Bhaav uses static HTML + precompiled Tailwind + ES modules, `seo-technical` explicitly recommends SSG/SSR HTML parity (keeping `<title>`, canonical, meta robots, and JSON-LD in initial HTML rather than client JS — which aligns directly with Bhaav's HTML pages).
- **Limitations:** Playwright Chromium binary is not yet installed (`browser_ready: false`); `hooks/hooks.json` is omitted (Claude-only tool matchers); optional Google/DataForSEO credentials are not configured.
- **Recommended Method:** **Keep existing adapted plugin install as-is.** Do not overwrite it with raw upstream `claude-seo`.

---

### Source C: `coreyhaines31/marketingskills/skills/schema`

- **Verified Contents:** `SKILL.md` (v2.0.5), `references/schema-examples.md`, `evals/evals.json`. Pure Markdown reference & JSON-LD examples.
- **Original Target Platform:** Generic Agent Skills (`agentskills.io`, Claude Code, Codex, Cursor).
- **Compatibility:** **Adaptable (Near-Native).**
- **Security:** **Low.** Pure Markdown, zero executable scripts.
- **SEO Currency & Conflicts:**
  - Correctly documents **FAQPage** rich results retirement (May 2026), **HowTo** retirement (Sept 2023), and **WebSite SearchAction** sitelinks search box retirement (Nov 2024).
  - **Conflict/Edge Note:** `SKILL.md` still shows `FAQPage` and `HowTo` in its "Common Schema Types" table and `references/schema-examples.md` still contains full `FAQPage` and `HowTo` JSON-LD snippets (with disclaimers above them), whereas `claude-seo/seo-schema` takes a strict rule: never recommend `HowTo`, and never recommend new `FAQPage` for Google SERP benefit.
- **Fit for Bhaav Static Site Stack:** Explicit "Static Sites" implementation guidance fits Bhaav's static `<script type="application/ld+json">` blocks directly.
- **Dependencies & Complexity:** Zero runtime dependencies; trivial copy + rename if installed.
- **Overlap:** High overlap + **potential confusion** with `claude-seo/seo-schema` (which already ships deterministic `parse_html.py`, `schema_generate.py`, `deprecated-types-2024-2026.md`, and `schema/templates.json`).
- **Recommended Method:** **Skip full install** (rely on `claude-seo/seo-schema`), OR if you want the extra `@graph` examples, install only under `marketing-schema` after stripping the `HowTo` template.

---

### Source D: `coreyhaines31/marketingskills/skills/copywriting`

- **Verified Contents:** `SKILL.md` (v2.4.1), `references/ai-tells.md`, `references/copy-frameworks.md`, `references/natural-transitions.md`, `evals/evals.json`. Pure Markdown + clean MIT attribution (`Copyright (c) 2025 Corey Haines`, plus credited MIT inspiration from Profound's `improved-copywriting`).
- **Original Target Platform:** Generic Agent Skills (`agentskills.io`, Claude Code, Codex, Cursor).
- **Compatibility:** **Adaptable (Near-Native).** Zero scripts, zero Claude-only hooks or `${CLAUDE_PLUGIN_ROOT}` variables.
  - Only references optional `.agents/product-marketing.md` context and a sibling `copy-editing` skill (gracefully degrades without them).
- **Security:** **Low.** Pure text skill; explicitly prohibits fabricated stats, fake testimonials, unsupported claims, or placeholder `href="#"` links on built HTML pages.
- **Fit for Bhaav Static Site Stack:** **Excellent.**
  - Explicitly distinguishes **Situation C (Point edit)** (changing only asked headlines/sections while keeping existing layout/animations/components intact) from blank drafts.
  - Includes exact static-HTML CTA rules ("On a Page You Build, the CTA Works": never ship `#`, `example.com`, disabled buttons, or fake form success handlers; wire forms/links cleanly to existing routes like `#enquiry-form`, `tel:`, or `wa.me` — matching Bhaav's exact architecture).
  - Strong "No AI Tells" filter (`ai-tells.md`) prevents generic contrast reveals ("It's not X, it's Y"), stock openers, and unverified agency clichés on homepage, service, and landing pages.
- **Dependencies & Complexity:** Zero external dependencies. Low complexity.
- **Overlap:** **None** with `claude-seo` (`seo-content` evaluates SEO & E-E-A-T, whereas `copywriting` handles positioning, value propositions, conversion structure, and copy polish).
- **Recommended Method:** **Install globally** into `~/.gemini/config/plugins/marketing-skills/` (or `~/.gemini/config/skills/copywriting/`) with a tiny Antigravity context note.

---

### Source E: `Ghanyte/geo-seo-audit`

- **Verified Contents:** `geo/SKILL.md` router + 6 sub-skills (`geo-audit`, `geo-schema`, `geo-content-health`, `geo-crawlers`, `geo-rrf`, `geo-client`), `CLAUDE.md`, `LICENSE` (MIT `Copyright (c) 2026 Abdelghani Ennadif`), `install.sh`, `install-win.ps1`, `uninstall.sh`, `requirements.txt`, `schema/` (7 JSON templates + `README.md`), `docs/` (5 methodology docs + 8 archived source summaries), and 20 Python files under `scripts/`.
- **Original Target Platform:** Claude Code (`~/.claude/skills/`, `allowed-tools: Bash, Read, Grep, Glob, Write, WebFetch`, `/geo audit <url>`, `python3 -m scripts.run_audit`).
- **Compatibility:** **Toolkit: Not Compatible As-Is / Methodology Docs: Adaptable.**
  - **Windows / PowerShell 5.1 Breakage in `install-win.ps1`:**
    1. Installs to `%USERPROFILE%\.claude\skills\` (Claude Code path, not Antigravity).
    2. Relies on symlinks requiring Administrator privileges or Windows Developer Mode.
    3. Line 55 uses PowerShell 7+ null-coalescing syntax (`??`), which throws a syntax error in Antigravity's Windows PowerShell 5.1 shell.
    4. Runs global `python -m pip install --user -r requirements.txt` instead of an isolated virtual environment.
  - **Runtime Assumptions:** Every `SKILL.md` runs `python3 -m scripts.run_audit` assuming CWD is the repo root and `python3` exists (`python` is used on Windows, and Antigravity's CWD defaults to the Bhaav project root). Output also defaults to `site-client/<slug>/audits/` relative to CWD (would write into the Bhaav website repo if run from workspace CWD without adaptation!).
- **Security Findings (Medium Concern):**
  1. **No SSRF / DNS-Rebinding Guard:** `scripts/site_crawler.py`, `scripts/checks/schema.py`, `scripts/checks/content_health.py`, `scripts/checks/crawlers.py`, and `scripts/checks/authority.py` call `requests.get(url, ...)` directly on target/discovered URLs without private IP, localhost, metadata endpoint, or DNS-pinning protections (unlike `claude-seo/scripts/url_safety.py`).
  2. **Public Search Scraping Proxies:** `scripts/serp/google.py` scrapes `startpage.com/do/search`, `scripts/serp/brave.py` scrapes `search.brave.com/search` (unless `BRAVE_SEARCH_API_KEY` is provided), and `scripts/serp/duckduckgo.py` posts to `html.duckduckgo.com/html/` using spoofed Firefox/Chrome User-Agent headers. Fragile to HTML layout changes, rate limits (`429` with up to 90s retry sleeps per query), and potentially against search-engine automated scraping terms.
  3. **Hardcoded Locale Quirks:** `checks/schema.py` sends `Accept-Language: fr-FR,fr;q=0.9,en;q=0.8`; `run_audit.py` calls `warnings.filterwarnings("ignore")` globally; `install-win.ps1` does unverified `pip install --user`.
- **Conflicting / Questionable SEO Rules:**
  - `checks/schema.py` expects `FAQPage` on `/faq` pages (`S1` missing-type finding) without reflecting Google's May 2026 FAQ rich-result retirement.
  - Recommends `<section class="agent-instructions">` (`EE3`, flagged experimental) which adds hidden/prompt-style markup patterns that conflict with `claude-seo`'s anti-prompt-directive guidance.
  - Excludes Bing Copilot, Meta AI, and Grok (`"out of scope"`), whereas `claude-seo` (`seo-geo`, `seo-bing`) covers Bing/Copilot too.
- **Fit for Bhaav Static Site Stack:** Moderate for concept review (`BLUF` answer blocks, `Enhanced Entity Pages` visible-facts parity, `CRAWLERS_TAXONOMY.md` 29-bot list), poor as an automated local CLI because its scripts require public URLs and write `site-client/` folders in CWD.
- **Overlap:** Heavy overlap with already-installed `claude-seo` (`seo-geo`, `seo-agentic`, `seo-schema`, `seo-content`, `seo-cluster`).
- **GEO Audit Architecture Answer (Toolkit vs. Standalone Skill):** **Do NOT install `Ghanyte/geo-seo-audit` as a separate Python scraping toolkit.** If its research docs are desired, extract **only the pure Markdown methodology** (`BLUF`, `Mount AI` anti-patterns, `29 AI bots` taxonomy, and `Enhanced Entity Pages` parity checklist) into one lightweight standalone Antigravity skill (e.g., `geo-methodology`), using `claude-seo`'s hardened Python runners or Antigravity's native tools for actual page inspection.

---

## 3. Security Findings Summary

| Finding | Source(s) | Severity | Details |
|---|---|---|---|
| **Unguarded `requests.get()` (missing SSRF checks)** | `E` (`geo-seo-audit`) | **Medium** | `site_crawler.py`, `checks/schema.py`, `checks/crawlers.py`, `checks/content_health.py`, `checks/authority.py` accept arbitrary URLs without IP/metadata/DNS-rebinding guards. |
| **Automated SERP HTML scraping** | `E` (`geo-seo-audit`) | **Medium** | `serp/google.py` (Startpage), `serp/brave.py` (Brave Search), `serp/duckduckgo.py` (DDG HTML) automate search scraping with spoofed browser headers; exposed to blocks/CAPTCHA/TOS issues. |
| **Global `pip install --user` + PS7 syntax in installer** | `E` (`install-win.ps1`) | **Medium** | Pollutes user Python outside `.venv`; uses `??` (invalid in Windows PowerShell 5.1); requires symlink elevation or robocopy fallback. |
| **Claude Code tool/hook assumptions** | `B` (upstream) & `E` | **Low** | Upstream `claude-seo` hooks (`hooks/hooks.json`) and bash `scripts/claude-seo` do not translate 1:1 to Antigravity; `marketingskills` skills A, C, D contain zero executable code and zero credential access. |
| **No malicious code / telemetry / exfiltration found** | `A`, `B`, `C`, `D`, `E` | **Pass** | All 5 sources are MIT-licensed; no obfuscated payloads, no hidden telemetry calls, and no credential theft logic were found in any inspected file. (`marketingskills` README lists commercial "Verified Partners" like Magister/Manifold/Omnia as optional disclosures only — none are auto-connected.) |

---

## 4. Antigravity Compatibility Matrix

| Feature / Mechanism | A (`seo-audit`) | B (`claude-seo/seo-technical`) | C (`schema`) | D (`copywriting`) | E (`geo-seo-audit`) |
|---|---|---|---|---|---|
| **Discovery in `~/.gemini/config/`** | Needs copy to `skills/` or plugin | **Already installed & discovered** | Needs copy to `skills/` or plugin | Needs copy to `skills/` or plugin | Cannot use `install-win.ps1`; requires manual adaptation |
| **YAML Frontmatter (`name`, `description`)** | Valid | Valid | Valid | Valid | Valid on `skills/geo-*` and `geo/` |
| **Tool Instructions (`web_fetch`, `Bash`, `Task`)** | Needs `web_fetch`→Antigravity note | Already adapted to `runtime.py` | Needs minor `browser` note | Mostly tool-agnostic | Heavily tied to `python3 -m scripts.*` in repo CWD |
| **Static HTML + Precompiled Tailwind + Vanilla ES Modules** | Excellent | Excellent (already verified) | Excellent (Static Sites guide) | Excellent (`Point edit` + working static CTAs) | Only via public/staging HTTP URLs |
| **Windows PowerShell 5.1 Compatibility** | N/A (Markdown only) | Verified working via `runtime.py` | N/A (Markdown only) | N/A (Markdown only) | `install-win.ps1` fails (`??`); Python scripts use `python` not `python3` |
| **Direct Overlap With Installed `claude-seo`** | High + **name clash** (`seo-audit`) | **Identical** *(already installed)* | High + `HowTo`/`FAQPage` rule friction | **Zero overlap** | High (`seo-geo`, `seo-agentic`, `seo-schema`, `seo-content`) |

---

## 5. Dependencies & Installation Requirements

- **Already Satisfied Globally (verified on this Windows machine):**
  - Python `3.12.10` + isolated `.venv` (`C:\Users\user\AppData\Local\claude-seo\.venv`) via `claude-seo`'s `runtime.py` (`beautifulsoup4`, `requests`, `lxml`, `lxml_html_clean`, `trafilatura`, `matplotlib`, `numpy`, `openpyxl`, `pillow`, etc.).
- **Source A (`seo-audit`), Source C (`schema`), Source D (`copywriting`):**
  - **Runtime dependencies:** **None** (100% pure Markdown + reference docs).
- **Source B (`claude-seo/seo-technical`):**
  - **Already installed & ready** for all static HTML/HTTP checks. Only optional enhancement missing is headless Chromium (`runtime.py setup` without `--skip-browser`) if full JS-render parity tests are desired later.
- **Source E (`geo-seo-audit`):**
  - If run as scripts: `requests>=2.32`, `beautifulsoup4>=4.12`, `lxml>=5.0`, optional `python-docx`, plus optional `BRAVE_SEARCH_API_KEY`.
  - If adapted as pure **methodology skill** (`geo-methodology`): **Zero dependencies.**

---

## 6. Duplicate Functionality & Conflicts

1. **Exact Skill-Name Collisions (Antigravity overrides duplicate names silently or by priority!):**
   - `marketingskills/skills/seo-audit` shares the exact name **`seo-audit`** with `claude-seo/skills/seo-audit`. Installing both without renaming (`marketing-seo-audit`) causes a direct collision.
   - `AgriciDaniel/claude-seo/skills/seo-technical` is the **exact same skill** already installed at `C:\Users\user\.gemini\config\plugins\claude-seo\skills\seo-technical\`.
2. **Schema Rule Conflicts:**
   - `claude-seo` (`seo-schema`) strictly forbids recommending `HowTo` and warns against recommending new `FAQPage` for Google rich results (retired May 2026).
   - `marketingskills/schema` keeps `FAQPage` and `HowTo` in `schema-examples.md` (with retirement disclaimers).
   - `geo-seo-audit/scripts/checks/schema.py` flags missing `FAQPage` on FAQ pages (`S1`) and scores `<section class="agent-instructions">` (`EE3`), conflicting with `claude-seo`'s stricter anti-directive and 2026 Google eligibility rules.
3. **GEO Scope Overlap:**
   - `claude-seo` already has `seo-geo` + `seo-agentic` + `seo-backlinks` + `seo-cluster`. Running `geo-seo-audit` alongside it duplicates `robots.txt` bot auditing, schema checks, and SERP ranking checks while using weaker unguarded `requests.get()` fetchers.

---

## 7. Recommended Antigravity Installation Architecture

Verified live paths on this Windows machine:
- Global plugins root (exists, active): `C:\Users\user\.gemini\config\plugins\` (contains `dak`, `gdrive`, `vercel-plugin`, `claude-seo`)
- Global standalone skills root (exists, active): `C:\Users\user\.gemini\config\skills\` (contains 42 standalone skills like `hyperframes`, `brag`, `effects`)
- Workspace customization root (`.agents/` / `.agent/`): does **not** exist in the Bhaav repository.

### Global vs. Project-Only Recommendation: **Install Globally**
- **Recommended Location:** Global plugin bundle at **`C:\Users\user\.gemini\config\plugins\marketing-skills\`** (with `plugin.json` + MIT `LICENSE` + adapted `skills/`), OR standalone global folders under **`C:\Users\user\.gemini\config\skills\`**.
- **Why Global is Safer & Better Here:**
  1. Keeps the Bhaav Digital Agency website Git repository (`stitch_bhaav_digital_agency_website`) 100% clean — zero `.agents/` tool files risk getting pushed to Vercel/GitHub or cluttering the static website.
  2. Makes `copywriting` (and any approved complementary SEO methodology skills) reusable across all future client websites and projects on this machine.
  3. Installing into a dedicated plugin folder `C:\Users\user\.gemini\config\plugins\marketing-skills\` makes the entire addition single-unit toggleable/removable in Antigravity Customizations (`[marketing-skills](customization://marketing-skills)`).

---

## 8. Exact Files That Would Be Installed or Adapted (Pending Approval)

If you approve the recommended minimalist plan (**Install `D` + optionally selective `A` renamed + pure-docs `E` extracted; keep `B` untouched; skip `C`**):

1. **Recommended Core Install (`D`: Copywriting — Highest Value, Zero Overlap):**
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\plugin.json` (new Antigravity plugin manifest, MIT attribution to Corey Haines)
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\LICENSE` (original MIT License)
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\copywriting\SKILL.md` (lightly adapted `.agents/product-marketing.md` note)
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\copywriting\references\ai-tells.md`
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\copywriting\references\copy-frameworks.md`
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\copywriting\references\natural-transitions.md`
2. **Optional Addition 1 (`A`: `marketing-seo-audit` — Renamed to Avoid Collision):**
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\marketing-seo-audit\SKILL.md` (`name: marketing-seo-audit`, `web_fetch`/browser notes adapted for Antigravity)
   - `...\skills\marketing-seo-audit\references\*` (all 9 reference markdown files)
3. **Optional Addition 2 (`E`: Pure-Methodology Extract `geo-methodology` — No Unguarded Scrapers):**
   - `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\geo-methodology\SKILL.md` (new lightweight Antigravity skill wrapping `BLUF`, `Mount AI` anti-patterns, `Enhanced Entity Pages`, and 29-bot taxonomy — **with SSRF-unsafe `scripts/` and `FAQPage`/`agent-instructions` conflicts excluded**)
   - `...\skills\geo-methodology\references\CRAWLERS_TAXONOMY.md`, `CONTENT_HEALTH_PATTERNS.md`, `STRUCTURED_DATA_BEST_PRACTICES.md`, `LLM_RETRIEVAL_ARCHITECTURE.md`, `BRAVE_GRAIL_SIGNALS.md` + MIT `LICENSE-Ghanyte.txt`.

*(If you also want optional `C` as reference only, it can be placed at `...\skills\marketing-schema\` with `HowTo` flagged retired, though it is redundant with `claude-seo/seo-schema`.)*

---

## 9. Risks & Limitations

- **Context-Window Budget:** Every active skill adds its `name` + `description` to Antigravity's `<skills>` index (this machine already has ~100+ skills installed globally, and `<skills>` already notes excluded items when over context budget!). Installing redundant skills (`C: schema`, duplicate `seo-audit`, or 6 sub-skills from `E`) eats skill budget unnecessarily.
- **No Product Marketing Context File:** `A`, `C`, and `D` first look for `.agents/product-marketing.md`; without it, Antigravity relies on asking brief context or reading Bhaav's existing pages directly.
- **No Live SERP Scraper Guarantee:** `geo-seo-audit`'s SERP rank checks depend on Startpage/Brave scraping (`429` risk); relying on `claude-seo` + Antigravity's built-in `search_web` + Google Search Console is much more reliable.

---

## 10. Recommended Installation Order & Final Recommendation

**Recommended Action Plan (Waiting for Your Approval):**

1. **DO Install (Priority 1):** **Source D (`copywriting`)** into `C:\Users\user\.gemini\config\plugins\marketing-skills\skills\copywriting\` — high value, zero overlap, 100% safe, directly improves conversion copy & anti-AI-slop quality across Bhaav's 7 static HTML pages.
2. **Keep Existing (No Re-install):** **Source B (`claude-seo/seo-technical`)** — already adapted, installed, and verified working inside `plugins/claude-seo/`.
3. **Optional (Your Choice — Priority 2):** **Source A (`seo-audit` renamed to `marketing-seo-audit`)** if you want Corey Haines's `rankings-push.md`, `title-tags.md`, and `ai-writing-detection.md` workflows alongside `claude-seo`.
4. **Optional Pure-Docs Extract (Priority 3):** **Source E (`geo-seo-audit`) methodology docs ONLY** (`geo-methodology`), **without** its `install-win.ps1`, global `pip --user`, or unguarded Startpage/Brave scrapers.
5. **Do NOT Install:** **Source C (`schema`)** and **Source E's Python scripts/installers** (redundant with `claude-seo/seo-schema` / `seo-geo`, introduces name/rule conflicts, and lacks SSRF guards).

**Status:** Stopped before installation or website edits. Reply with which option you approve (e.g., *"Install D only"*, *"Install D + A + geo-methodology extract"*, etc.) to proceed.
