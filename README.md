# Syfer

Personal link page. Static site, no build step, no dependencies to install.

## Files

| File | Responsibility |
|------|----------------|
| `index.html` | Markup only (structure + content) |
| `ai/index.html` | "Learn AI" sales page (e-book + private community), served at `syfer.fun/ai`. **The checkout link is the `#checkout` button href**: Stripe Payment Link for product `prod_VgJvzCxhBrCzj3`, €29 (one place to change) |
| `ai/ai.css`, `ai/ai.js` | Styles and animations of the sales page (reveal on scroll, typewriter, 3D e-book, mobile sticky CTA) |
| `ai/welcome/` | Post-payment page (Stripe redirects here after checkout): e-book download + community invite. Not linked anywhere, `noindex` |
| `ai/og.png` | 1200×630 link-preview image shown when `syfer.fun/ai` is shared on X, Instagram, Telegram… |
| `styles.css` | All styling |
| `app.js` | Renders the Socials / Trading cards and the copy-code button |
| `face.webp` | Avatar + favicon |
| `aurora/` `flock/` `snip/` `sniff/` `pyre/` | Sales page of each Syfer app (Chrome extension), with `og.png` link previews. **Generated: don't edit by hand** |
| `apps/` | All apps + Fusion, the all-apps Pro bundle (`apps/index.html`), `welcome/` (Stripe sends buyers back here: shows the Pro key, `noindex`), `privacy/`, `terms/`, `frames/` (Chrome Web Store images as pages). Generated too |
| `apps/apps.css`, `apps/apps.js`, `apps/welcome.js` | Styles, animations / pricing switch, and the welcome page's key hand-over (hand-written) |
| `apps/catalog.js` | Prices, plans and links, written by `syfer-pay` (`npm run configure`) from its `catalog.json` |
| `tools/build-apps.mjs` | Builds all the apps pages, the home page's Apps section (between `<!-- apps:start -->` and `<!-- apps:end -->`), `sitemap.xml` and `robots.txt`. Words in `tools/apps-content.mjs`, mockups in `tools/apps-mocks.mjs` |

**Cache busting:** CSS/JS are loaded with `?v=N` (e.g. `styles.css?v=7`). After changing a CSS or JS file, bump `N` in the HTML files so phones load the new version.

**Apps pages:** run `node tools/build-apps.mjs` after changing `tools/apps-content.mjs` or `tools/apps-mocks.mjs` (syfer-pay's `npm run configure` runs it too). They cache-bust themselves with a content hash.

Edit the links in `app.js` (`SOCIALS`, `TRADING`, `REFERRAL_CODE`) — no other file needs to change for new links.

## Run locally

Because of the Content-Security-Policy, open it through a local server (not `file://`):

```bash
cd syfer-site
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Deploy on GitHub Pages

1. Push this folder's contents to the repository root.
2. Repo → Settings → Pages → Build and deployment → Source: **Deploy from a branch** → `main` / `/ (root)`.
3. The site goes live at `https://<user>.github.io/<repo>/`.

For a custom domain, add a `CNAME` file containing the domain and set the DNS records in your registrar.

## Security notes

- Strict CSP (`default-src 'self'`); only Google Fonts is allowed off-origin.
- All external links use `rel="noopener noreferrer"`.
- No inline scripts, no trackers, no secrets in the repo.
