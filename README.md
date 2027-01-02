# TechSpace

TechSpace is the student-led technology community at SRM University Sonipat. The website follows an illustrated homepage journey and provides dedicated pages for About, Events, Projects, Team, Gallery, and Join.

## Run locally

Use Node.js 22 and pnpm 10. The exact pnpm version is in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` to validate changes. Run `pnpm start` to serve the production build. On systems without a working pnpm shim, replace `pnpm` with `npx --yes pnpm@10.28.2`.

Set `SITE_URL` to the public site origin at build time so the sitemap and robots metadata use the correct host. The local build defaults to `http://localhost:3000`.

## Contributing

Open an issue, get it assigned, and work on a branch named for that issue. Open a linked PR into `main` with test evidence. An authorised maintainer reviews and merges it after the required checks pass. See the [contribution guide](.github/CONTRIBUTING.md) and [pull request guidelines](.github/PULL_REQUEST_GUIDELINES.md).

## Architecture

| Area | Source |
| --- | --- |
| App Router, static route generation, page metadata, robots, and sitemap | `src/app/` |
| Shared shell, homepage chapters, and navigation | `src/site.tsx` |
| Team directory, events and projects filters, albums, and lightbox | `src/pages.tsx` |
| Design tokens, display and body type, layout, focus, and responsive rules | `src/styles.css` |
| Original planetary SVG illustrations and supplied avatar crops | `src/art.tsx` |
| Scroll-driven animation and viewport observers | `src/motion/use-journey.ts` |
| Shared content, published profile mappings, and legacy import | `src/data/` |

All seven routes render to HTML for direct entry. In-site links share the same client shell, so the browser can switch views without a network round trip. A fixed header provides direct route links, and the homepage rail jumps to chapters.

The hero sticks while the Next.js page continues to scroll normally. GSAP interpolates the rising SVG shoreline and reveals each responsive trajectory through a single mask. The cream dots come from a separate stroked path using the same geometry, so they stay spaced as the mask draws. On supported browsers, the View Transition API captures both page states for the curved horizontal slide. The site records outgoing positions in browser history and restores them on return. Reduced-motion mode skips scroll choreography and page animation, keeps the trajectory visible, and preserves navigation.

## Update content

- Update shared descriptions and concept projects in `src/data/site.ts`. Update the current roster, roles, and department assignments in `src/data/team.ts`.
- The [published TechSpace site](https://techspacesrmuniversity.vercel.app/) and its matching local checkout supplied the event and community records and existing profile details. The import retains source URLs and details under `src/data/legacy-techspace/`.
- Gallery photos are optimized WebP copies of the published event photos. To add a photo, add its record under the event and serve its WebP file in `public/gallery/` using the photo ID as the filename. Next.js creates responsive image variants and the album lightbox loads the selected image.
- Team avatars come from the supplied contact sheet. Avatar crops are associated with member IDs in `src/art.tsx`. Keep those mappings stable across homepage and directory cards.
- The Join page uses the previously published community channels. Update their URLs in `community.js` if the club changes them.

## Content still needed

The current roster lists twelve officers and department representatives. Profile links and details are shown where available in the existing records.

The project page contains clearly labeled design-brief concepts for Vertex and Alfred. Verified TechSpace project ownership, technology stacks, contributors, repositories, and deployments are pending. Confirm upcoming events, registration links, the official contact email, and a formal recruitment application URL when available.

See [verification](docs/verification.md) for the measured results.
