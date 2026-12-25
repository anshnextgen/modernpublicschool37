# Security Hardening Checklist (Production)

This website is built as a **static frontend application** (zero database, zero user passwords, zero server-side SQL/PHP attack surface). Below are the defense-in-depth protections implemented and recommended before final domain launch.

## Already Implemented
- **Zero Unsafe DOM Sinks:** No `dangerouslySetInnerHTML`, `innerHTML`, `eval()`, `new Function()`, or `document.write()` anywhere in `src/`.
- **Input & URL Safety (`src/lib/security.ts`):** All dynamic WhatsApp and `mailto:` links strip control characters, `<`/`>`, and enforce safe protocol validation (`https:`, `http:`, `mailto:`, `tel:`).
- **Offline-Safe 3D Assets:** Zero untrusted third-party HDR/model fetches. All procedural PBR textures and the 3D school crest texture are generated locally or embedded safely.
- **Error Boundary (`AppErrorBoundary.tsx`):** Prevents raw stack-trace exposure or white-screen crashes.
- **Security Headers Configs:** Provided for all major hosting stacks:
  - **Vercel:** `vercel.json`
  - **Netlify / Cloudflare Pages:** `public/_headers`
  - **Apache / cPanel:** `public/.htaccess` (disables directory indexing, blocks dotfiles/configs, adds CSP, HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and removes `X-Powered-By`).
- **External Links:** All external links open with `rel="noopener noreferrer"`.

## Before Going Live on `modernpublicschool37.in`
1. **Enable HTTPS (SSL/TLS)** via Let's Encrypt / Cloudflare and uncomment the HTTPS redirect block in `public/.htaccess`.
2. **Verify `SCHOOL.whatsappNumber`** in `src/data/schoolData.ts` matches the school's official office WhatsApp line.
3. **If adding a real backend form later:** enforce server-side validation, rate limiting, CSRF protection, and honeypot/CAPTCHA on the API endpoint — never rely solely on frontend validation.
4. **Update dependencies regularly:** run `npm audit` periodically and rebuild before re-deploying.
5. **Confirm Hosting Serves Headers:** check deployed headers with `https://securityheaders.com` or browser DevTools → Network → Response Headers.

> Note: Meta tags alone cannot enforce full CSP or HSTS on `file:///` — real HTTP security headers take effect once deployed behind HTTPS on Vercel, Netlify, Cloudflare, or Apache/cPanel.
