import { pastEvents } from './site';

export type ArchiveEvent = typeof pastEvents[number];
export type EditorialEvent = {
  id: string;
  title: string;
  category: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  date: string;
  description: string;
  location: string;
  photo: ArchiveEvent['gallery'][number];
  time?: string;
  duration?: string;
  dateRange?: string;
  archive?: ArchiveEvent;
  registration?: { label: string; href: string };
};

function eventById(id: string) {
  return pastEvents.find((event) => event.id === id)!;
}

export function eventPhoto(event: ArchiveEvent) {
  return event.gallery.find((photo) => photo.src === event.image) ?? event.gallery[0];
}

export const upcomingEvents: EditorialEvent[] = [];

export const completedEvents = [
  { id: 'mem-artistic-aura', date: '2026-03-14' },
  { id: 'mem-codeblitz', date: '2026-03-13' },
  { id: 'mem-memocracy', date: '2026-03-13' },
  { id: 'mem-java-gui', date: '2025-11-19' },
  { id: 'mem-devops', date: '2025-11-18' },
  { id: 'mem-java-dsa', date: '2025-09-25', multiDay: true },
].map(({ id, date, multiDay }): EditorialEvent => {
  const event = eventById(id);
  return { ...event, date, dateRange: multiDay ? event.date : undefined, status: 'Completed', photo: eventPhoto(event), archive: event };
});

export const highlights = ['mem-codeblitz', 'mem-devops', 'mem-artistic-aura'].map(eventById);
export const galleryAlbums = ['mem-java-gui', 'mem-memocracy', 'mem-java-dsa']
  .map(eventById);

export const pillars = [
  { title: 'Learn', description: 'Explore new technologies, attend workshops, and learn alongside other students.', icon: 'page' },
  { title: 'Build', description: 'Turn ideas into projects, work across teams, and solve practical problems.', icon: 'code' },
  { title: 'Share', description: 'Document what you discover, mentor others, and contribute to the wider student community.', icon: 'people' },
] as const;
