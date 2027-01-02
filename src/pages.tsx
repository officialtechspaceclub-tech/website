'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import Image from 'next/image';
import { CrewPortrait, OrbitMark, Spark, SymbolIcon } from './art';
import { aboutIntroduction, benefits, community, joinIntroduction, journey, pageCopy, pastEvents, projects } from './data/site';
import type { EventPhoto, Route } from './data/site';
import { departments, leadership, teamMembers } from './data/team';
import type { Member } from './data/team';
import type { Navigate } from './site';
import { completedEvents } from './data/editorial';
import { AboutEditorial, CommunityStories, EventCard, GalleryHighlights, ImpactSection, ProjectCard, TeamRoster, UpcomingEvents } from './page-editorial';

function ProfileCard({ member, heading: Heading = 'h3' }: { member: Member; heading?: 'h3' | 'h4' }) {
  const links = Object.entries(member.links).filter((entry): entry is [string, string] => Boolean(entry[1]));
  return <article className="profile-card">
    <CrewPortrait memberId={member.id} />
    <div className="profile-details">
      <p className="profile-role">{member.role}</p>
      <Heading>{member.name}</Heading>
      {member.focusArea && <p>{member.focusArea}</p>}
    </div>
    {links.length > 0 && <ul className="profile-links" aria-label={`${member.name} links`}>
      {links.map(([type, href]) => <li key={type}><a href={href}>
        {{ github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfolio' }[type] ?? type} <span aria-hidden="true">↗</span>
      </a></li>)}
    </ul>}
  </article>;
}

function DepartmentTabs() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  useEffect(() => {
    const syncDepartment = () => {
      const index = departments.findIndex(({ id }) => location.hash === `#department-${id}`);
      if (index >= 0) setSelected(index);
    };
    const frame = requestAnimationFrame(syncDepartment);
    window.addEventListener('hashchange', syncDepartment);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', syncDepartment);
    };
  }, []);

  function select(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = departments.length;
    const destinations: Record<string, number> = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1 };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    const next = destinations[event.key];
    tabs.current[next]?.focus();
    setSelected(next);
  }

  const department = departments[selected];
  return <section className="departments" aria-labelledby="department-title">
    <h2 className="eyebrow" id="department-title">Teams</h2>
    <div className="department-tabs" role="tablist" aria-label="Departments">
      {departments.map(({ id: departmentId, name, icon }, index) => <button type="button" role="tab" key={name} id={`department-${departmentId}`}
        aria-controls={`${id}-panel`} aria-selected={index === selected} tabIndex={index === selected ? 0 : -1}
        ref={(element) => { tabs.current[index] = element; }} onClick={() => setSelected(index)}
        onKeyDown={(event) => select(event, index)}>
        <SymbolIcon name={icon} />{name}
      </button>)}
    </div>
    <div className="department-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`department-${department.id}`} tabIndex={0}>
      <div className="department-intro"><h3>{department.name}</h3><p>{department.mission}</p></div>
      <div><p className="eyebrow">Department leadership</p>
        <div className="department-leads" key={department.id}>
          {teamMembers.filter((member) => member.department === department.id)
            .map((member) => <ProfileCard key={member.id} member={member} heading="h4" />)}
        </div>
      </div>
    </div>
  </section>;
}

function TeamPage() {
  return <>
    <section className="leadership" aria-labelledby="executive-title">
      <h2 className="sr-only" id="executive-title">Executive leadership</h2>
      {leadership.map((member) => <ProfileCard key={member.id} member={member} />)}
    </section>
    <DepartmentTabs />
    <details className="team-directory">
      <summary>Team directory ({teamMembers.length})</summary>
      <h2 className="sr-only">Team profiles</h2>
      <TeamRoster />
    </details>
  </>;
}

function AboutPage({ navigate }: { navigate: Navigate }) {
  return <>
    <section className="content-section">
      <h2>Our mission</h2>
      <p>{aboutIntroduction}</p>
      <p>Give students room to explore technology, practice what they learn, and build alongside people with different skills and interests.</p>
      <h2>What we value</h2>
      <ul className="plain-list">
        <li>Learning through hands-on work and sharing what we discover.</li>
        <li>Collaboration across technical and creative disciplines.</li>
        <li>Making technology approachable for students at every experience level.</li>
      </ul>
    </section>
    <AboutEditorial navigate={navigate} />
    <ImpactSection />
    <section className="content-section">
      <h2>Our journey</h2>
      <ol className="timeline">{journey.filter(({ id }) => id !== 'future').map((step) => <li key={step.id}>
        <span className="eyebrow">{step.year}</span><h3>{step.title}</h3><p>{step.description}</p>
      </li>)}</ol>
    </section>
  </>;
}

function EventsPage({ navigate }: { navigate: Navigate }) {
  const [filter, setFilter] = useState('all');
  const events = completedEvents.filter((event) => filter === 'all' || event.category === filter);
  return <>
    <UpcomingEvents navigate={navigate} />
    <section className="content-section editorial-section event-archive" id="event-tickets">
      <div className="list-heading"><h2>Completed events</h2><label>Category <select value={filter} onChange={(event) => setFilter(event.target.value)}>
        <option value="all">All events</option><option value="WORKSHOP">Workshops</option><option value="Verge Event">Verge events</option>
      </select></label></div>
      <div className="ticket-grid">{events.map((event) => <EventCard key={event.id} event={event} navigate={navigate} />)}</div>
    </section>
  </>;
}

function ProjectsPage() {
  const [filter, setFilter] = useState('all');
  return <section className="content-section editorial-section" id="showcase">
    <div className="list-heading"><h2>Featured concepts</h2><label>Focus <select value={filter} onChange={(event) => setFilter(event.target.value)}>
      <option value="all">All projects</option>{projects.map(({ category }) => <option key={category}>{category}</option>)}
    </select></label></div>
    <p>These concepts appeared in the redesign brief. Publication details and repository links are pending confirmation.</p>
    <div className="project-showcase">
      {projects.filter((project) => filter === 'all' || project.category === filter)
        .map((project, index) => <ProjectCard key={project.id} project={project} featured={index === 0} />)}
    </div>
  </section>;
}

function GalleryPage({ navigate }: { navigate: Navigate }) {
  const [selection, setSelection] = useState<{ photos: EventPhoto[]; index: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const dialogTitle = useId();
  const photo = selection?.photos[selection.index];

  function step(direction: number) {
    setSelection((current) => current && {
      ...current, index: (current.index + direction + current.photos.length) % current.photos.length,
    });
  }

  const lightboxOpen = selection !== null;
  useEffect(() => {
    const element = dialog.current;
    if (lightboxOpen && element && !element.open) element.showModal();
  }, [lightboxOpen]);

  return <>
    <GalleryHighlights navigate={navigate} />
    <section className="content-section" aria-label="Event albums">
    <div className="album-index" aria-label="Jump to an album">{pastEvents.map((event) => <a className="pill" key={event.id} href={`#${event.id}`}>{event.title}</a>)}</div>
    {pastEvents.map((event) => <section className="album" key={event.id} id={event.id}>
      <h2>{event.title}</h2><p>{event.date}</p>
      <div className="photo-grid">
        {event.gallery.map((item, index) => <button key={item.id} type="button" onClick={(click) => {
          opener.current = click.currentTarget;
          setSelection({ photos: event.gallery, index });
        }} aria-label={`Open ${event.title} photo ${index + 1}`}>
          <Image src={`/gallery/${item.id}.webp`} alt={item.alt} fill sizes="(max-width: 600px) 44vw, (max-width: 1000px) 29vw, 22vw" />
        </button>)}
      </div>
    </section>)}
    <dialog className="lightbox" ref={dialog} aria-labelledby={dialogTitle} onClose={() => {
      setSelection(null);
      opener.current?.focus({ preventScroll: true });
    }} onKeyDown={(event) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      {photo && selection && <div className="lightbox-inner">
        <div className="lightbox-bar"><h2 id={dialogTitle}>{photo.caption}</h2>
          <button type="button" onClick={() => dialog.current?.close()} className="pill">Close</button></div>
        <div className="lightbox-image"><Image src={`/gallery/${photo.id}.webp`} alt={photo.alt} fill sizes="(max-width: 900px) 90vw, 880px" /></div>
        <div className="lightbox-bar">
          <button type="button" className="pill" onClick={() => step(-1)}>Previous</button>
          <p aria-live="polite">{selection.index + 1} of {selection.photos.length}</p>
          <button type="button" className="pill" onClick={() => step(1)}>Next</button>
        </div>
      </div>}
    </dialog>
    </section>
    <CommunityStories navigate={navigate} />
  </>;
}

function JoinPage({ navigate }: { navigate: Navigate }) {
  return <>
    <section className="content-section">
      <h2>Join the community</h2><p>{community.join.description}</p>
      <p>{joinIntroduction}</p>
      <p>Join the published WhatsApp community to hear about workshops, meet other members, and get recruitment updates. A formal application form is currently unavailable.</p>
      <div className="action-row">{community.join.links.map((link) => <a className="pill" key={link.id} href={link.href}>{link.label} ↗</a>)}</div>
    </section>
    <section className="content-section">
      <h2>What you can do here</h2>
      <div className="editorial-grid">{benefits.map((benefit) => <article key={benefit.id}>
        <h3>{benefit.title}</h3><p>{benefit.description}</p>
      </article>)}</div>
    </section>
    <section className="content-section" aria-labelledby="contribute-title">
      <h2 id="contribute-title">How to contribute</h2>
      <ol className="plain-list">
        <li>Explore the departments and choose an area that interests you.</li>
        <li>Join the WhatsApp community and introduce yourself.</li>
        <li>Follow recruitment announcements for team openings and application details.</li>
      </ol>
      <ul className="join-departments">
        {departments.map(({ id, name }) => <li key={id}><a className="pill" href={`/team#department-${id}`} onClick={navigate}>{name} ↗</a></li>)}
      </ul>
    </section>
  </>;
}

export function DedicatedPage({ page, navigate }: { page: Route; navigate: Navigate }) {
  const { label, title, description } = pageCopy[page];
  const pages: Record<Route, ReactNode> = {
    about: <AboutPage navigate={navigate} />, events: <EventsPage navigate={navigate} />, projects: <ProjectsPage />,
    team: <TeamPage />, gallery: <GalleryPage navigate={navigate} />, join: <JoinPage navigate={navigate} />,
  };
  return <main id="main" className={`team-page dedicated-page dedicated-${page}`} tabIndex={-1}>
    <svg className="team-horizon" viewBox="0 0 700 360" aria-hidden="true">
      <path d="M55 321C192 148 461 58 700 90v78C469 130 249 178 55 321Z" fill="#141816" />
      <path d="M55 321C192 148 461 58 700 90l-1 18C460 83 205 168 55 321Z" fill="#c47755" />
      <path d="M110 332C256 176 493 105 700 132" fill="none" stroke="currentColor" opacity=".35" />
      <Spark x={575} y={61} size={8} /><Spark x={407} y={79} size={5} />
    </svg>
    <div className="team-inner">
      <a className="text-link back-link" href="/" onClick={navigate}><span aria-hidden="true">←</span> Back to the journey</a>
      <p className="eyebrow">{label}</p>
      <h1>{page === 'team' ? <>Meet the people<br />behind TechSpace.</> : title}</h1>
      <p className="team-intro">{description}</p>
      {pages[page]}
      {page === 'join' && <div className="join-mark"><OrbitMark /></div>}
    </div>
  </main>;
}
