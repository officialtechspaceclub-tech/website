import { community, journey } from './legacy-techspace/community';
import { pastEvents } from './legacy-techspace/events';
import { benefits } from './legacy-techspace/activities';

export { community, journey, pastEvents, benefits };

export const tagline = 'Possibilities as vast as space.';
export const routes = ['about', 'events', 'projects', 'team', 'gallery', 'join'] as const;
export type Route = typeof routes[number];
export type Page = Route | 'home';
export type EventPhoto = typeof pastEvents[number]['gallery'][number];

export const pageCopy = {
  about: { label: 'About TechSpace', title: 'Who we are.', description: 'A student-led technology community at SRM University Sonipat.' },
  events: { label: 'Events', title: 'Learn by doing.', description: 'Workshops, competitions, and hands-on sessions from the TechSpace community.' },
  projects: { label: 'Projects', title: 'What we build.', description: 'A look at ideas featured in the redesign brief, from campus software to AI in familiar tools.' },
  team: { label: 'Our team', title: 'Meet the people behind TechSpace.', description: 'Students, builders, and organizers across the club’s teams.' },
  gallery: { label: 'Gallery', title: 'Memories in orbit.', description: 'Photographs from TechSpace workshops, competitions, and campus events.' },
  join: { label: 'Join TechSpace', title: 'Your next mission starts here.', description: community.join.eligibility },
} satisfies Record<Route, { label: string; title: string; description: string }>;

export const sections = [
  { id: 'about', nav: 'About', label: '01 / ABOUT', title: ['WHO WE ARE.'], color: 'beige',
    description: 'We’re the student-led technology community at SRM University Sonipat. We learn by building, share what we discover, and make it easier for other students to get started.' },
  { id: 'events', nav: 'Events', label: '02 / EVENTS', title: ['OUR EVENTS.'], color: 'terracotta',
    description: 'Workshops, competitions, and hands-on sessions give us a place to learn from each other and make something together.' },
  { id: 'projects', nav: 'Projects', label: '03 / PROJECTS', title: ['WHAT WE BUILD.'], color: 'sage',
    description: 'We explore practical problems students run into, from finding their way around campus to getting help in a familiar chat.' },
  { id: 'team', nav: 'Team', label: '04 / OUR PEOPLE', title: ['MEET THE', 'CREW.'], color: 'beige',
    description: 'Meet the students who organize our events, share what we learn, and keep TechSpace moving.' },
  { id: 'gallery', nav: 'Gallery', label: '05 / GALLERY', title: ['MEMORIES', 'IN ORBIT.'], color: 'terracotta',
    description: 'Go inside the workshops and competitions that brought our community together, from coding sprints to digital art.' },
] as const;

export const projects = [
  { id: 'vertex', name: 'Vertex', category: 'Campus software', subtitle: 'CampusOS', description: 'A campus operating system concept focused on the student experience.' },
  { id: 'alfred', name: 'Alfred', category: 'AI', subtitle: 'WhatsApp AI', description: 'An AI project concept built around getting help in WhatsApp.' },
];

export function pageFromPath(path: string): Page {
  const slug = path.split('/')[1];
  return routes.find((route) => route === slug) ?? 'home';
}
