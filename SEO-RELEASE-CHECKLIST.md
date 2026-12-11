# SEO release and indexing acceptance

Goal: every canonical public page should be reachable, useful, internally linked and eligible for Google indexing. Never submit admin, private, duplicate query URLs, unfinished legal notices or error pages. Google controls actual index coverage.

## Production blocker
The GitHub main branch contains the previous 117-page expansion; as checked 2026-12-11 the public site still served a 38-URL sitemap and new pages returned 404. Netlify previews passed. Check the Ecomtik project's production branch, published deploy, auto-publishing/locked deploy state, and deploy logs. Do not change DNS or point the public domain at a preview. Publish the latest passing main commit and verify the live URLs before sitemap submission.

## Google Search Console (free native dashboard)
1. Open https://search.google.com/search-console and select the verified ecomtik.com domain property, or correct HTTPS URL-prefix property.
2. Confirm https://ecomtik.com/sitemap.xml and https://ecomtik.com/blog-sitemap.xml return valid XML with HTTP 200 and canonical production URLs. Submit both in Sitemaps. If the dynamic sitemap is temporarily unavailable, fix it before submission.
3. Inspect the home page, services directory, marketplace directory, blog and new priority service and tool pages. Request indexing for a few representative/high-priority URLs after testing live URL. Do not use the Google Indexing API for ordinary web pages.
4. Use Page Indexing report and URL Inspection to diagnose Discovered/Crawled - currently not indexed, duplicates, redirects, not found, blocked, or server errors. Verify canonical selection. Fix causes and request validation as applicable.
5. Track indexed eligible pages, discovered/crawled-not-indexed, sitemap errors, impressions, clicks, and conversions. Do not equate a sitemap count or site: query with a verified indexing count. Avoid mass repetitive pages, paid links, or fabricated results.

## Editorial integrity
No invented publication dates for unreleased guides. Assign real publication dates after live confirmation. Existing dated articles retain their dates. New worksheets are blank templates. Marketplace fees and eligibility require current official sources. The site-directory page links every static published page; dynamic blog posts remain in the blog directory and dynamic sitemap. Localized introductions are not full site translations; do not use misleading hreflang until equivalents are reviewed.

## Automated verification
CI checks build, type checking, lint, exact sitemap coverage, seller calculator tests, admin token tests and production audit. Run the manual production crawl workflow with a verified deployed sitemap; it validates status, canonical, robots and page content. Public pages not live must fail the check rather than be reported indexed.
