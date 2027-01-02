import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { CrewPortrait, OrbitMark, Spark, SymbolIcon } from './art';
import { eventPhoto, galleryAlbums, highlights, pillars, upcomingEvents } from './data/editorial';
import type { EditorialEvent } from './data/editorial';
import { community, pastEvents, projects } from './data/site';
import type { EventPhoto } from './data/site';
import { departments, teamMembers } from './data/team';
import type { Member } from './data/team';
import type { Navigate } from './site';

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SectionLink({ href, navigate, children }: { href: string; navigate?: Navigate; children: ReactNode }) {
  return <a className="text-link editorial-link" href={href} onClick={navigate}>{children} <Arrow /></a>;
}

function EditorialSection({ id, label, title, children }: { id: string; label?: string; title: string; children: ReactNode }) {
  return <section className={`editorial-section panel-${id}`} id={id} aria-labelledby={`${id}-title`}>
    <header className="editorial-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={`${id}-title`}>{title}</h2>
    </header>
    {children}
  </section>;
}

function EventImage({ photo, sizes }: { photo: EventPhoto; sizes: string }) {
  return <Image src={`/gallery/${photo.id}.webp`} alt={photo.alt} fill sizes={sizes} />;
}

function DomainCard({ department, index, navigate }: { department: typeof departments[number]; index: number; navigate: Navigate }) {
  return <li className={`domain-card domain-${department.id}`}>
    <a href={`/team#department-${department.id}`} onClick={navigate}>
      <span className="domain-emblem" aria-hidden="true"><SymbolIcon name={department.icon} /><i /></span>
      <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
      <h3>{department.name}</h3>
      <p>{department.mission}</p>
      <Arrow />
    </a>
  </li>;
}

export function AboutEditorial({ navigate }: { navigate: Navigate }) {
  return <>
    <EditorialSection id="domains" label="Domains" title="Explore your universe.">
      <ul className="domain-grid">
        {departments.map((department, index) => <DomainCard key={department.id} department={department} index={index} navigate={navigate} />)}
      </ul>
      <SectionLink href="/team#department-title" navigate={navigate}>Explore Our Domains</SectionLink>
    </EditorialSection>
    <EditorialSection id="philosophy" label="How we work" title="Learn. Build. Share.">
      <ol className="pillar-stages">
        {pillars.map(({ title, description, icon }, index) => <li key={title}>
          <span className="pillar-icon"><SymbolIcon name={icon} /></span>
          <h3><span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ol>
    </EditorialSection>
  </>;
}

export function EventCard({ event, navigate }: { event: EditorialEvent; navigate: Navigate }) {
  const date = new Date(`${event.date}T12:00:00Z`);
  const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' }).format(date);
  const weekday = new Intl.DateTimeFormat('en', { weekday: 'short', timeZone: 'UTC' }).format(date);
  return <article className="event-ticket" id={event.id}>
    <div className="ticket-picture"><EventImage photo={event.photo} sizes="(max-width: 590px) 82vw, (max-width: 1100px) 45vw, 360px" /></div>
    <div className="ticket-perforation" aria-hidden="true" />
    <div className="ticket-body">
      <time className="ticket-date" dateTime={event.date}>
        <span>{month}</span><strong>{date.getUTCDate()}</strong><span>{weekday}</span><small>{date.getUTCFullYear()}</small>
      </time>
      <div className="ticket-info">
        <div className="ticket-meta"><span>{event.category}</span><span className="ticket-status" data-status={event.status}>{event.status}</span></div>
        <h3>{event.title}</h3>
        {event.dateRange && <p>{event.dateRange}</p>}
        <p><SymbolIcon name="pin" />{event.location}</p>
        {event.time || event.duration ? <p><SymbolIcon name="clock" />{event.time ?? event.duration}</p> : null}
        {event.archive && <a className="ticket-arrow" href={`/gallery#${event.id}`} onClick={navigate} aria-label={`View photos of ${event.title}`}><Arrow /></a>}
        {event.registration && <a className="ticket-arrow" href={event.registration.href} aria-label={`Register for ${event.title}`}><Arrow /></a>}
      </div>
    </div>
    <details className="ticket-details">
      <summary>Event details</summary>
      <p>{event.description}</p>
      {event.archive && <>
        <ul>{event.archive.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
        {event.archive.resources?.map(({ url, label }) => <a className="text-link" href={url} key={url}>{label} <Arrow /></a>)}
      </>}
    </details>
  </article>;
}

function UpcomingEventFeature({ event }: { event?: EditorialEvent }) {
  if (!event) {
    return <div className="upcoming-feature">
      <div className="upcoming-orbit" aria-hidden="true"><OrbitMark /></div>
      <div>
        <h3>No upcoming dates announced.</h3>
        <p>Registration opens once the next event is confirmed.</p>
        <SectionLink href={community.join.links[1].href}>Follow TechSpace on Instagram</SectionLink>
      </div>
    </div>;
  }
  return <article className="upcoming-feature" id={event.id}>
    <div className="upcoming-photo"><EventImage photo={event.photo} sizes="(max-width: 680px) 82vw, 500px" /></div>
    <div>
      <p className="eyebrow">{event.status} · <time dateTime={event.date}>{event.date}</time></p>
      <h3>{event.title}</h3>
      <p>{event.location} · {event.registration ? event.registration.label : 'Registration details pending'}</p>
      <p>{event.description}</p>
      {event.registration && <SectionLink href={event.registration.href}>Register</SectionLink>}
    </div>
  </article>;
}

export function UpcomingEvents({ navigate }: { navigate: Navigate }) {
  const [featured, ...otherEvents] = [...upcomingEvents].sort((a, b) => a.date.localeCompare(b.date));
  return <EditorialSection id="upcoming" label="Event announcements" title="Upcoming at TechSpace.">
    <UpcomingEventFeature event={featured} />
    {otherEvents.length > 0 && <div className="ticket-grid">{otherEvents.map((event) => <EventCard key={event.id} event={event} navigate={navigate} />)}</div>}
  </EditorialSection>;
}

export function ProjectCard({ project, featured = false }: { project: typeof projects[number]; featured?: boolean }) {
  return <article className={`showcase-project project-${project.id}${featured ? ' featured-project' : ''}`} id={project.id}>
    <div className="project-art" data-image={Boolean(project.screenshot)}>
      {project.screenshot
        ? <Image src={project.screenshot.src} alt={project.screenshot.alt} sizes={featured ? '(max-width: 740px) 80vw, 680px' : '(max-width: 740px) 80vw, 360px'} fill />
        : <><OrbitMark /><span aria-hidden="true">{project.name}</span><small>Concept illustration</small></>}
    </div>
    <div className="project-story">
      <p className="eyebrow">{project.subtitle} · {project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.technologies?.length ? <p>{project.technologies.join(' · ')}</p> : null}
      {project.contributors?.length ? <p>Contributors {project.contributors.join(', ')}</p> : null}
      {project.repository && <SectionLink href={project.repository}>GitHub repository</SectionLink>}
    </div>
  </article>;
}

function ImpactStatistic({ value, label }: { value: number; label: string }) {
  const element = useRef<HTMLElement>(null);
  useEffect(() => {
    const target = element.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const restore = () => {
      cancelAnimationFrame(frame);
      target.textContent = String(value);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;
      const start = performance.now();
      const tick = (now: number) => {
        if (motion.matches) return restore();
        const progress = Math.min(1, (now - start) / 560);
        target.textContent = String(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .45 });
    observer.observe(target);
    return () => { observer.disconnect(); restore(); };
  }, [value]);

  return <div className="impact-stat">
    <dt>{label}</dt>
    <dd><strong ref={element} aria-hidden="true">{value}</strong><span className="sr-only">{value}</span></dd>
  </div>;
}

export function ImpactSection() {
  return <EditorialSection id="impact" label="Our impact" title="Beyond the screen.">
    <dl className="impact-grid">
      <ImpactStatistic value={pastEvents.length} label="Events in our archive" />
      <ImpactStatistic value={departments.length} label="Departments" />
      <ImpactStatistic value={teamMembers.length} label="People on the team roster" />
    </dl>
  </EditorialSection>;
}

function TeamMemberCard({ member }: { member: Member }) {
  const department = departments.find(({ id }) => id === member.department);
  const links = Object.entries(member.links).filter((entry): entry is [string, string] => Boolean(entry[1]));
  return <article className="crew-card">
    <div className="crew-card-profile">
      <CrewPortrait memberId={member.id} lazy />
      <div>
        {department && <p className="eyebrow">{department.name}</p>}
        <h3>{member.name}</h3><p>{member.role}</p>
        {member.focusArea && <p>{member.focusArea}</p>}
      </div>
    </div>
    {links.length > 0 && <div className="crew-card-links" aria-label={`Links for ${member.name}`}>
      {links.map(([type, url]) => <a key={type} href={url} aria-label={`${member.name} on ${type}`}>{{ github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfolio' }[type] ?? type} <Arrow /></a>)}
    </div>}
  </article>;
}

export function TeamRoster() {
  return <div className="crew-roster">{teamMembers.map((member) => <TeamMemberCard key={member.id} member={member} />)}</div>;
}

export function GalleryHighlights({ navigate }: { navigate: Navigate }) {
  return <>
    <EditorialSection id="highlights" label="Community highlights" title="What we’ve been up to.">
      <div className="highlight-spread">
        {highlights.map((event, index) => <figure key={event.id}>
          <a className="editorial-photo" href={`#${event.id}`}>
            <EventImage photo={eventPhoto(event)} sizes={index === 0 ? '(max-width: 640px) 85vw, 690px' : '(max-width: 640px) 42vw, 330px'} />
          </a>
          <figcaption><p className="eyebrow">{event.date}</p><h3>{event.title}</h3><p>{event.story}</p></figcaption>
        </figure>)}
      </div>
      <SectionLink href="/events" navigate={navigate}>Explore Community Highlights</SectionLink>
    </EditorialSection>
    <EditorialSection id="gallery-preview" title="From the photo archive">
      <div className="gallery-spread">
        {galleryAlbums.map((event) => <a className="gallery-crop" key={event.id} href={`#${event.id}`}>
          <span className="editorial-photo"><EventImage photo={eventPhoto(event)} sizes="(max-width: 640px) 80vw, 420px" /></span>
          <span><strong>{event.title}</strong><Arrow /></span>
        </a>)}
      </div>
    </EditorialSection>
  </>;
}

export function CommunityStories({ navigate }: { navigate: Navigate }) {
  return (
    <EditorialSection id="community-stories" title="From the community.">
      <div className="community-note">
        <svg aria-hidden="true" viewBox="0 0 90 82"><path d="M25 11h37l12 12v48H25Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M62 11v14h12M35 33h26m-26 10h26m-26 10h18" stroke="currentColor" fill="none" strokeWidth="2" /><Spark x={17} y={19} size={8} /><Spark x={79} y={66} size={5} /></svg>
        <div><h3>Student stories are planned for the TechSpace blog.</h3><p>Explore the event archive for recaps from workshops, competitions, and campus events.</p><SectionLink href="/events" navigate={navigate}>Read event recaps</SectionLink></div>
      </div>
    </EditorialSection>
  );
}
