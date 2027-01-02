# TechSpace verification

The production build was served on a Windows development machine and exercised in headless Chrome. The measurements below are local lab results.

## Functional checks

| Check | Result |
| --- | --- |
| Next.js production build, strict TypeScript, ESLint | Passed |
| Direct requests to all seven routes, unknown-route 404, sitemap, and robots | Passed |
| Rendered layouts at 1920, 1440, 1280, 1024, 768, 390, and 360 px | No horizontal overflow across 49 route and viewport combinations |
| Hero wave and dotted trajectory | Wave geometry changed with scroll and returned to its original shape on reverse scroll. The continuous path revealed progressively between chapters. |
| Horizontal route transitions and history | The Team return link and browser back restored the measured homepage position at 2,901 px. Browser forward reopened Team. |
| Team tabs and directory | Keyboard arrow navigation selected the next department, updated its leads, and left the expandable directory usable. |
| Events, Projects, Gallery, and Join | Filters showed matching entries. The lightbox loaded local photos, supported keyboard traversal and Escape, and restored focus to the opener. The Join page exposed the published community links. |
| Reduced motion and mobile navigation | The full trajectory remained visible, navigation worked without route animation, and the mobile menu closed on selection. |
| Repeated navigation | Six Home–Team round trips left the same window scroll, resize, and popstate listener counts. |
| Automated accessibility | axe reported zero WCAG 2.0 A, WCAG 2.0 AA, and WCAG 2.1 AA violations on the default state of all seven routes. Lighthouse also verified heading order and target size after the Team fixes. |

For the subsequent roster update, Playwright verified both homepage leadership cards, all 12 names and roles in the directory, and every department tab at 1440 px and 390 px. The production build and ESLint passed again.

## Lighthouse 13.9.1

| Page | Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.010 | 0 ms |
| Home | Mobile | 100 | 100 | 100 | 100 | 0.8 s | 0.002 | 50 ms |
| Team | Mobile | 100 | 100 | 100 | 100 | 0.8 s | 0.036 | 50 ms |
| Gallery | Mobile | 96 | 100 | 100 | 100 | 2.8 s | 0.003 | 50 ms |

## Scroll timing

A five-second scripted desktop scroll at 1440 × 900 sampled 593 animation-frame callbacks. Median callback spacing was 8.3 ms and the 95th percentile was 8.5 ms. This measures headless browser callback cadence on the test machine. It does not measure GPU presentation or physical-device frame rates.

## Coverage limits

The width matrix used browser resizing. Physical devices, assistive-technology walkthroughs, external community membership, and production deployment were outside this run. Listener counts check for accumulating handlers during route changes. They do not establish overall memory behavior.
