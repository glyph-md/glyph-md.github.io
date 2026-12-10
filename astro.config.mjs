// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build
export default defineConfig({
  // The one place the site's domain is set: canonical and Open Graph URLs,
  // the sitemap and robots.txt all derive from it.
  site: "https://glyph-md.github.io",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fa", "es", "zh", "de"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    // Emits sitemap-index.xml + sitemap-0.xml listing all locale pages
    // (referenced by src/pages/robots.txt.ts). The i18n/hreflang option is
    // incompatible with prefixDefaultLocale:false, so we keep it plain.
    sitemap(),
  ],
  build: {
    inlineStylesheets: "auto",
  },
});
