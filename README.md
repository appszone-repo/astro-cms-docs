# Astro CMS documentation

The documentation website of Astro CMS. It is itself an Astro CMS site, built on
[astro-cms-starter-kit](https://github.com/appszone-repo/astro-cms-starter-kit), so it can be
edited in the CMS or as files in this repository.

## Run it

Needs a current Node.js 22 release or newer.

```bash
npm install
npm run dev
```

Before pushing: `npm run cms:check && npm run build`.

## Change the content

- **Articles:** `content/pages/<slug>.json`, with the SEO of each one in `content/seo/<slug>.json`
- **Menu and reading order:** `content/data/docs-nav.json`. Pages listed there get the sidebar and
  the previous/next links; a new article needs an entry here.

## Added to the starter kit

- Blocks: `doc-header`, `code`, `callout`, `link-cards`
- Documentation menu: `src/layouts/DocsNav.astro`, `DocsPager.astro` and `docs-nav.ts`, used by `BaseLayout.astro`

The rules in [`AGENTS.md`](AGENTS.md) and [`CMS.md`](CMS.md) apply unchanged.
