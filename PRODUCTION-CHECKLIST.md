# Production hardening — December 2026

Source-of-truth candidate: Ecomtik-website-live (Netlify). Keep the other Ecomtik repository intact until its deployment relationship is confirmed.

## Deployment acceptance
- Run npm ci, npm run build, npx tsc --noEmit, lint and dependency audit. Do not treat a successful build as a live deployment.
- Confirm Netlify is linked to this repo/main and uses npm run build; compare deployed commit. Verify public sitemap, /blog-sitemap.xml, custom-post publication, redirects, 404, HTTPS and response headers.
- Configure GitHub branch protection/rulesets to require passing checks. Managed connector cannot change repository administration settings.
- Confirm GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_NOTIFY_EMAIL in Netlify without exposing values. Send a clearly labelled test enquiry, verify receipt, reply-to and analytics event. Never submit real customer data for testing.
- Set a strong unique ADMIN_PASSWORD and independently generated ADMIN_SESSION_SECRET. Rotate session secret to revoke old sessions if desired; admins must sign in again after the v2 cookie migration; enable hosting-level distributed rate limiting and MFA/access gateway for admin. The in-process throttle is best-effort only, not distributed.
- Review data-retention periods, legal entity name/registration, controller contact, legal jurisdiction and service contract terms. The published website notices are limited to known website behavior and are not legally reviewed.
- Verify consent acceptance/decline/withdrawal in browser, cookie behavior, no analytics on admin entry, and GA4 DebugView. Optional analytics may reduce reported traffic.
- Submit both sitemaps in verified Google Search Console; inspect priority URLs. Use Google Search Console directly if paid GSC connector is unavailable.
- Run mobile/desktop keyboard and accessibility checks, Lighthouse/Core Web Vitals, and live link checks.
- Review existing content images' rights, and confirm business delivery scope before enabling inactive services.

No account credentials or client evidence should be committed.
