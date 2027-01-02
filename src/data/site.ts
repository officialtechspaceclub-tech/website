import { community, journey } from './legacy-techspace/community';
import { pastEvents } from './legacy-techspace/events';
import { benefits } from './legacy-techspace/activities';

export { community, journey, pastEvents, benefits };

export const tagline = 'Possibilities as vast as space.';
export const aboutIntroduction = 'We’re the student-led technology community at SRM University Sonipat. We learn by building, share what we discover, and make it easier for other students to get started.';
export const joinIntroduction = 'Build with other students, learn practical skills, and help shape what TechSpace does next.';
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
  { id: 'about', nav: 'About', label: '01 / ABOUT', title: 'Who we are.', color: 'beige' },
  { id: 'events', nav: 'Events', label: '02 / EVENTS', title: 'What’s happening.', color: 'terracotta' },
  { id: 'projects', nav: 'Projects', label: '03 / PROJECTS', title: 'What we build.', color: 'sage' },
  { id: 'team', nav: 'Team', label: '04 / TEAM', title: 'Our people.', color: 'beige' },
  { id: 'gallery', nav: 'Gallery', label: '05 / GALLERY', title: 'Memories in orbit.', color: 'terracotta' },
] as const;

type Project = {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  screenshot?: { src: string; alt: string };
  technologies?: string[];
  contributors?: string[];
  repository?: string;
};

export const projects: Project[] = [
  { id: 'vertex', name: 'Vertex', category: 'Campus software', subtitle: 'CampusOS', description: 'A campus operating system concept focused on the student experience.' },
  { id: 'alfred', name: 'Alfred', category: 'AI', subtitle: 'WhatsApp AI', description: 'An AI project concept built around getting help in WhatsApp.' },
];

export function pageFromPath(path: string): Page {
  const slug = path.split('/')[1];
  return routes.find((route) => route === slug) ?? 'home';
}
