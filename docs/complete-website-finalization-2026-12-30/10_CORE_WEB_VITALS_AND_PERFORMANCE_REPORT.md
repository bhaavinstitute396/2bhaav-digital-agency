# 10 — Core Web Vitals & Performance Report

**Audit Environment:** `prod_test_server.mjs` (`http://127.0.0.1:4174` with gzip compression and production cache headers), Chrome Headless (`Lighthouse 13.9.1`).

## 1. Homepage Non-Regression Verification (`3` Mobile + `3` Desktop Runs)
- **Mobile (`390x844`, DPR `3`, `form-factor=mobile`):**
  - Runs: `Perf 98 / 99 / 99`, `FCP 1241 / 1231 / 1238 ms`, `LCP 2161 / 1914 / 2077 ms`, `TBT 12 / 18 / 61 ms`, `CLS 0 / 0 / 0` (`242 KB`, `27` requests).
  - **Median:** Perf **99**, FCP **1238 ms**, LCP **2077 ms**, TBT **18 ms**, **CLS 0**.
- **Desktop (`1440x900`, `preset=desktop`):**
  - Runs: `Perf 100 / 100 / 100`, `FCP 346 / 359 / 357 ms`, `LCP 535 / 546 / 544 ms`, `TBT 0 / 0 / 0 ms`, `CLS 0 / 0 / 0`.
  - **Median:** Perf **100**, FCP **357 ms**, LCP **544 ms**, TBT **0 ms**, **CLS 0**.

## 2. Batch 4 Media & Script Discipline
- New Batch 4 scripts (`shared/tracking-config.js`, `shared/lead-capture.js`, `shared/analytics-bridge.js`) use `defer` loading and make **zero** external third-party network requests when tracking IDs are unconfigured (`TBT` impact minimal; `CLS` remained **0** everywhere).
- All `8` added Portfolio case-study screenshots use `.webp` with explicit `width`, `height`, `loading="lazy"`, and `decoding="async"` (`Portfolio Mobile Perf 97`, `Desktop Perf 100`, `CLS 0`).
