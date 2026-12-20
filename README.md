# Glyph website

Marketing website and landing page for [Glyph](https://github.com/hamidfzm/glyph) — a modern, cross-platform markdown viewer and editor.

Built with [Astro](https://astro.build) and deployed to GitHub Pages. Tracks [hamidfzm/glyph#115](https://github.com/hamidfzm/glyph/issues/115).

- **Live:** https://glyph-md.github.io (see [Domain](#domain))

## Internationalization

The site ships in five languages via Astro's built-in i18n routing:

| Locale | Language | URL | Direction |
|--------|----------|-----|-----------|
| `en` | English (default) | `/` | LTR |
| `fa` | فارسی (Persian) | `/fa/` | **RTL** |
| `es` | Español | `/es/` | LTR |
| `zh` | 中文 | `/zh/` | LTR |
| `de` | Deutsch | `/de/` | LTR |

All copy lives in [`src/i18n/ui.ts`](src/i18n/ui.ts), keyed by locale. `en` is the source of truth; add a key there first, then translate it across the other locales. To add a new language, extend `languages` in `ui.ts`, add its strings, and (if RTL) add it to `rtlLangs`.

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in ./dist
npm run preview    # serve the build locally
```

## Structure

```
src/
  i18n/        ui.ts (strings) + utils.ts (translator, dir, paths)
  layouts/     Base.astro (html shell, <head>, dir/lang)
  components/  Header, Hero, Features, Download, Footer, LangPicker, Logo, Landing
  pages/       index.astro (en) + [lang]/index.astro (fa/es/zh/de), robots.txt.ts
public/        assets/ (hero, demo), favicon
```

## Deployment

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. The Pages source must be set to **GitHub Actions** in the repo settings (Settings → Pages → Source).

## Domain

The site lives at `glyph-md.github.io`, the same URL as the `homepage` field in the app's [`package.json`](https://github.com/hamidfzm/glyph/blob/main/package.json). `site` in [`astro.config.mjs`](astro.config.mjs) is the only place the domain is set: the canonical and Open Graph tags, the sitemap and `robots.txt` all derive from it.

To move to a custom domain, keep this order so the canonical never points at a domain that serves something else:

1. Point the domain's DNS at GitHub Pages:

   ```
   A     @   185.199.108.153
   A     @   185.199.109.153
   A     @   185.199.110.153
   A     @   185.199.111.153
   CNAME www glyph-md.github.io.
   ```

2. Set it under Settings → Pages → Custom domain. The deploy workflow publishes with `actions/deploy-pages`, which ignores a `public/CNAME` file, so the setting is the only switch.
3. Flip `homepage` in the app's `package.json`, then change `site` here.

## Assets

`hero.png` and `demo.gif` are copied from the main Glyph repo (`docs/assets/`). Refresh them there and re-copy when the app UI changes.
