# nullandvoid.ca — December 2026 redesign

Static site, hosted on GitHub Pages behind Cloudflare DNS. No build step, no frameworks, no third-party scripts or trackers. Fonts are self-hosted (SIL Open Font License, see `assets/fonts`).

## Pages
| File | Purpose |
|---|---|
| index.html | Home |
| services.html | Five services, pricing bands |
| sectors.html | Public safety, health, First Nations, transit, non-profits and small business |
| work.html | Current engagement, experience, case-study policy |
| about.html | People, principles, company details |
| government.html | Supplier details for procurement officers |
| support.html | Block hours and retainers |
| insights.html + blog-*.html | Essays |
| contact.html | Contact form that opens the visitor's email app |
| data-governance.html, privacy-policy.html | Policies |
| 404.html | Not-found page (GitHub Pages uses it automatically) |
| healthcare/justice/first-nations/transit/power-platform/portfolio/blog.html | Redirects from old addresses |
| sitemap.xml, robots.txt, llms.txt | Search engines and AI assistants |

## How it is hosted
- **GitHub Pages** serves this repository (branch `main`, root folder). Every commit to `main` republishes the site within a minute or two.
- The `CNAME` file holds `www.nullandvoid.ca` — the primary address. Do not delete it. `nullandvoid.ca` redirects to `www`.
- **Cloudflare** runs DNS for nullandvoid.ca in front of GitHub Pages.

## Cloudflare settings
- Scrape Shield → Email Address Obfuscation → **Off** (otherwise emails show as "[email protected]").
- SSL/TLS → Full (strict).

## Edit content
Every page is plain HTML. Change text directly in GitHub (pencil icon) and commit.

## Search engine notifications (IndexNow)
`50a1cce3387067dce0b7e228a0e8dba8.txt` is the public IndexNow key file — keep it at the site root.
`.github/workflows/indexnow.yml` runs on every push to `main` that changes an `.html` file or the sitemap:
it waits for GitHub Pages to publish, then tells Bing (and other IndexNow engines) which pages changed.
Run it by hand from the Actions tab ("Run workflow") to resubmit every page in the sitemap.
