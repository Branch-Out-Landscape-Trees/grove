# Branch Out Landscape & Trees (BOLT)

The website for Branch Out Landscape & Trees, a tree care and landscaping company, live at
<https://boltscape.com>. It is a one-page site: header, hero, services, why choose BOLT, testimonials, contact details
and business hours (today's row is highlighted), and a footer. A hidden component showcase lives at
`/component-showcase`; it is loaded only when you open that address.

Built with Vite, React 19, TypeScript, Tailwind CSS v4 and shadcn/ui.

## Run it

```bash
npm install
npm run dev
```

## Scripts

| Script             | What it does                                                               |
| ------------------ | -------------------------------------------------------------------------- |
| `npm run dev`      | Start the dev server                                                       |
| `npm run build`    | Type-check, then build to `dist/`                                          |
| `npm run preview`  | Serve the production build                                                 |
| `npm run lint`     | Run ESLint                                                                 |
| `npm run test:e2e` | Build, then run the browser tests against the production build (port 4176) |

## Tests

Playwright tests live in `e2e/`. They run against the production build served by `vite preview` on port 4176, in five
browsers: Chromium (desktop), Pixel 7, Desktop Safari, Desktop Firefox and iPhone 14. They cover the heading and console
errors, call and email links, the credit link, sideways scrolling (including 320 and 360px wide screens), the logo and
section links, the phone menu, the header phone number (full number from 1280px up, an icon below that), the hours card
for a Monday, Saturday and Sunday, accessibility (axe, light and dark), the search and sharing files, and that the
component showcase code is not downloaded on the front page.

```bash
npx playwright install   # first time only, downloads the browsers
npm run test:e2e
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint and the tests on every push to `main` and every pull request.
Dependabot (`.github/dependabot.yml`) opens a weekly pull request for dependency updates.

## Link previews, icons and search

- `index.html` holds the link-preview tags (Open Graph and Twitter), the canonical link and the `LocalBusiness`
  structured data (JSON-LD). Keep the name, phone number and email there in step with `Home.tsx`.
- `public/og-preview.jpg` is the 1200x630 link-preview image.
- `public/tree-tile.png` is the square tile (white with the tree emoji) used for apps like Slack.
  `public/apple-touch-icon-180x180.png` and `public/favicon.ico` (16, 32 and 48px) are made from it. Browser tabs use
  the tree emoji icon declared in `index.html`.
- `public/robots.txt` and `public/sitemap.xml` are served as they are. The sitemap lists only the front page.

## Hosting and headers

The site is hosted on AWS Amplify. `customHttp.yml` sets the security headers (HSTS for this exact host only, nosniff,
frame and referrer policies, permissions policy) and a one-year cache for the hashed files in `/assets/`.

HSTS deliberately has no `includeSubDomains`: the domain's email runs on Google Workspace and other addresses on
`boltscape.com` must never be forced onto HTTPS. Do not change DNS or domain settings as part of site work.

## Images

Images are imported from `src/assets/images/`. The tractor photo goes through `vite-imagetools`, which builds four
widths (400, 600, 800 and 1200px) at build time and the page picks one with `srcset` and `sizes`, so phones download
about 55 kB instead of 320 kB.

## Brand colors

Defined as tokens in `src/index.css` (taken from the BOLT logo):

- `bolt-50` to `bolt-950`: the dark teal scale. `bolt-950` is the page background in dark mode.
- `spark` (and `spark-600`): the amber used for buttons and accents. Buttons on amber use dark text
  (`text-bolt-950`) for contrast. Keep that.

The theme (light or dark) is saved in `localStorage` under `color`; with nothing saved, the site is dark.
