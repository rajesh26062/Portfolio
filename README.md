# Rajesh Chaudhary — QA Engineering Portfolio

[Live demo](https://rajesh-portfolio-26062.vercel.app/)

![Rajesh Chaudhary’s portfolio homepage with the interactive QA Lab](docs/screenshot.jpg)

A QA-first portfolio built on the existing Next.js App Router project. The six pages and three case studies are accessible through standard navigation. Home also includes an optional interactive QA Lab with original SVG artwork and a synthetic checkout exercise.

## Pages

Home, Work, Services, About, Rajesh Talks and Contact, plus three evidence-linked case studies under Work.

## Stack

Next.js 16.2.10, React 19.2.4, TypeScript, Tailwind CSS 4, Lucide icons. See `package.json` and `package-lock.json` for declared and locked dependencies.

## Local development

Use a project-local dependency cache. Once Node.js and a package manager are available:

```sh
npm ci --cache .local-tools/npm-cache
npm run dev
npm run lint
npm run build
npm run typecheck
```

For browser checks, install Playwright Chromium into `.local-tools/playwright-browsers`, then run:

```sh
PLAYWRIGHT_BROWSERS_PATH="$PWD/.local-tools/playwright-browsers" npx playwright install chromium
PLAYWRIGHT_BROWSERS_PATH="$PWD/.local-tools/playwright-browsers" npm run test:e2e
```

With Chromium and WebKit already available in the local browser directory, set `PORTFOLIO_WEBKIT=1` on the test command to include both engines. For new comparison images, run `node scripts/capture-lab.mjs <unused-folder-name> <loopback-port>` with the same browser path. The capture script refuses an existing folder.

Only Vercel production enables indexing. Local builds and previews use `noindex, nofollow`. Contact opens the visitor’s email app. Rajesh Talks has a separate address for brand collaborations.

[Browser tests](tests/portfolio.spec.ts) · [GitHub Actions workflow](.github/workflows/portfolio-ci.yml) · [Font license](public/space-grotesk-OFL.txt)
