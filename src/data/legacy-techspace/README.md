# Imported TechSpace content

These JavaScript modules hold content for the new site. Import the named exports directly from the relevant module.

| Module | Exports | Content |
| --- | --- | --- |
| `team.js` | `teamMembers` | Nine published team profiles, including the president and vice president |
| `events.js` | `pastEvents` | Six historical events with descriptions, dates as published, galleries, and available resource links |
| `community.js` | `community`, `journey` | Club introduction, membership information, community links, and timeline |
| `activities.js` | `domains`, `benefits` | Technical domains and member benefits |
| `v2-copy.js` | `faqItems`, `processSteps`, `pillars`, `whyJoinCards`, `joinFormInterests` | Reusable copy from the separate local V2 checkout |

Team, events, and community content came from the [published TechSpace site](https://techspacesrmuniversity.vercel.app/) and its matching local `techspace_club` checkout. Portraits and gallery photos point to the published site's image URLs. Preserve record IDs when changing titles or copy so pages can use them as stable keys.

The local `techspacev2` checkout supplied the V2 copy. Its demo projects, placeholder profiles, placeholder links, and FAQ answer about the old join form were omitted. The published site supplied no project catalog or dated upcoming-event record for this import.
