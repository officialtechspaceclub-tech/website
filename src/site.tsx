'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { MouseEventHandler } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CrewPortrait, OrbitMark, Planet, Shuttle, Spark } from './art';
import Image from 'next/image';
import { DedicatedPage } from './pages';
import { useJourney } from './motion/use-journey';
import { community, pageCopy, pageFromPath, pastEvents, projects, sections, tagline } from './data/site';
import { departments, leadership } from './data/team';
import type { Page } from './data/site';

gsap.registerPlugin(ScrollTrigger);

export type Navigate = MouseEventHandler<HTMLAnchorElement>;

const waveStart = 'M0 94C148 23 222 43 366 96C501 148 584 137 735 95C854 62 966 105 1064 102C1181 98 1321 22 1440 26V185H0Z';
const desktopPath = 'M5 0C11 4 34 1 34 8S9 14 16 19S80 18 82 26S98 35 81 40S14 39 15 47S3 54 20 59S85 58 87 66S98 74 82 78S17 77 17 85S13 92 26 96S46 99 51 100';
const mobilePath = 'M8 0C6 4 91 3 91 9S97 16 79 19S8 22 8 27S1 35 20 38S92 42 92 48S95 55 77 59S8 61 8 67S4 74 21 78S91 83 91 88S92 96 52 100';
const stops = [{ id: 'home', nav: 'Home' }, ...sections, { id: 'join', nav: 'Join' }];

const stars = Array.from({ length: 117 }, (_, index) => {
  const random = (seed: number) => {
    const value = Math.sin(seed * 127.1 + 72.41) * 43758.5453;
    return value - Math.floor(value);
  };
  return { x: random(index * 3) * 1000, y: random(index * 3 + 1) * 2800, size: random(index * 3 + 2) };
});

export function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Wordmark({ navigate }: { navigate: Navigate }) {
  return <a className="brand" href="/" aria-label="TechSpace home" onClick={navigate}><OrbitMark />TechSpace</a>;
}

function Header({ page, dark, navigate }: { page: Page; dark: boolean; navigate: Navigate }) {
  const [menuPage, setMenuPage] = useState<Page | null>(null);
  const menu = menuPage === page;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const go: Navigate = (event) => {
    setMenuPage(null);
    navigate(event);
  };

  return (
    <header className={`site-header ${dark || menu ? 'is-dark' : ''}`}>
      <Wordmark navigate={go} />
      <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={menu} aria-controls="site-nav"
        onClick={() => setMenuPage(menu ? null : page)}>{menu ? 'Close' : 'Menu'}</button>
      <nav className={menu ? 'is-open' : ''} id="site-nav" aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menu) {
            setMenuPage(null);
            toggleRef.current?.focus();
          }
        }}>
        <a className="mobile-home" href="/" onClick={go}>Home</a>
        {sections.map(({ id, nav }) => (
          <a key={id} href={`/${id}`} aria-current={page === id ? 'page' : undefined} onClick={go}>{nav}</a>
        ))}
        <a className="pill nav-join" href="/join" aria-current={page === 'join' ? 'page' : undefined} onClick={go}>Join <Arrow /></a>
      </nav>
    </header>
  );
}

function Rail({ current, dark }: { current: string; dark: boolean }) {
  return <nav className={`rail ${dark ? 'is-dark' : ''}`} aria-label="Homepage sections">
    {stops.map(({ id, nav }) => (
      <a key={id} href={`#${id}`} aria-label={nav} aria-current={current === id ? 'location' : undefined}>
        <span /><small aria-hidden="true">{nav}</small>
      </a>
    ))}
  </nav>;
}

function Stars() {
  return (
    <div className="starfield" aria-hidden="true">
      <svg viewBox="0 0 1000 2800" preserveAspectRatio="none">
        {stars.map(({ x, y, size }, index) => size > 0.927
          ? <Spark key={index} x={x} y={y} size={3 + size * 4} />
          : <circle key={index} cx={x} cy={y} r={0.5 + size * .85} fill="currentColor" opacity={0.26 + size * 0.55} />)}
      </svg>
    </div>
  );
}

function Trajectory({ mobile }: { mobile: boolean }) {
  const path = mobile ? mobilePath : desktopPath;
  const mask = mobile ? 'trajectory-mobile' : 'trajectory-desktop';
  return (
    <svg className={`trajectory ${mobile ? 'trajectory-mobile' : 'trajectory-desktop'}`}
      viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <mask id={mask} x="0" y="0" width="100" height="100" maskUnits="userSpaceOnUse">
          <path d={path} className="trajectory-reveal" pathLength="1" stroke="white" strokeWidth="8" vectorEffect="non-scaling-stroke" />
        </mask>
      </defs>
      <path d={path} vectorEffect="non-scaling-stroke" mask={`url(#${mask})`} />
    </svg>
  );
}

function Footer({ navigate }: { navigate: Navigate }) {
  return <footer className="footer">
    <div className="footer-content">
      <div><Wordmark navigate={navigate} /><p>{tagline}</p></div>
      <nav aria-label="Footer navigation">
        <a href="/about" onClick={navigate}>About</a>
        <a href="/events" onClick={navigate}>Events</a>
        <a href="/join" onClick={navigate}>Join</a>
        {community.join.links.map((link) => <a key={link.id} href={link.href}>{link.id === 'instagram' ? 'Instagram' : 'WhatsApp'} <Arrow /></a>)}
      </nav>
      <small>© TechSpace · {community.institution}</small>
    </div>
  </footer>;
}

function SectionPreview({ id, navigate }: { id: typeof sections[number]['id']; navigate: Navigate }) {
  if (id === 'events') {
    const event = pastEvents[1];
    return <><a className="feature-card" href={`/events#${event.id}`} onClick={navigate}>
      <OrbitMark /><span><small>From the archive</small><strong>{event.title}</strong><small>{event.date}</small></span><Arrow />
    </a><p className="event-status">New event dates will be announced by the club.</p></>;
  }
  if (id === 'projects') {
    return <div className="project-list">
      {projects.map((project) => <a className="feature-card" key={project.id} href={`/projects#${project.id}`} onClick={navigate}>
        <OrbitMark /><span><strong>{project.name}</strong><small>{project.subtitle}</small></span><Arrow />
      </a>)}
    </div>;
  }
  if (id === 'team') {
    return <>
      <div className="crew-preview">
        {leadership.map(({ id, name, role }) => <a key={id} href="/team" onClick={navigate}>
          <CrewPortrait memberId={id} lazy /><span><small>{role}</small><strong>{name}</strong></span>
        </a>)}
      </div>
      <p className="department-list">{departments.map(({ name }) => name).join(' · ')}</p>
    </>;
  }
  if (id === 'gallery') {
    return <div className="gallery-peek">
      {pastEvents.slice(1, 3).map((event) => <a key={event.id} href={`/gallery#${event.id}`} onClick={navigate}>
        <span className="gallery-preview-image"><Image src={`/gallery/${event.gallery[0].id}.webp`} alt="" fill sizes="(max-width: 600px) 40vw, 180px" /></span>
        {event.title} <Arrow />
      </a>)}
    </div>;
  }
  return null;
}

function Home({ navigate, onDark, dark }: { navigate: Navigate; onDark: (dark: boolean) => void; dark: boolean }) {
  const { root, current } = useJourney(onDark);
  return (
    <main id="main" ref={root} tabIndex={-1}>
      <Rail current={current} dark={dark} />
      <section className="hero" id="home" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">TECHSPACE</h1>
          <p>{tagline.slice(0, -1)}<span aria-hidden="true">_</span></p>
        </div>
        <a href="#about" className="scroll-cue"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
      </section>
      <div className="universe">
        <svg className="rising-wave" viewBox="0 0 1440 185" preserveAspectRatio="none" aria-hidden="true"><path d={waveStart} /></svg>
        <Stars />
        <div className="journey">
          <Trajectory mobile={false} /><Trajectory mobile />
          {sections.map(({ id, label, title, color, description }) => (
            <section className={`scene scene-${id}`} id={id} key={id} data-stop aria-labelledby={`${id}-title`}>
              <div className="scene-visual">
                <Planet kind={id} />
                {id === 'team' && <a className="pill team-cta" href="/team" onClick={navigate}>Meet our team <Arrow /></a>}
              </div>
              <div className="scene-content" data-accent={color}>
                <p className="eyebrow">{label}</p>
                <h2 id={`${id}-title`}>{title.join(' ')}</h2>
                <p className="scene-description">{description}</p>
                <SectionPreview id={id} navigate={navigate} />
                {id !== 'team' && <a className="text-link" href={`/${id}`} onClick={navigate}>
                  {{ about: 'Know more', events: 'Explore all events', projects: 'Explore projects', gallery: 'View the gallery' }[id]} <Arrow />
                </a>}
              </div>
            </section>
          ))}
        </div>
        <section className="mission" id="join" data-stop aria-labelledby="join-title">
          <Shuttle />
          <p className="eyebrow">06 / JOIN TECHSPACE</p>
          <h2 id="join-title">YOUR NEXT<br />MISSION STARTS HERE.</h2>
          <p>Build with other students, learn practical skills, and help shape what TechSpace does next.</p>
          <a className="pill mission-cta" href="/join" onClick={navigate}>Join TechSpace <Arrow /></a>
        </section>
      </div>
      <Footer navigate={navigate} />
    </main>
  );
}

type SiteHistory = { techspace?: { previousHome?: boolean; scroll?: number } };

export default function Site({ initialPage }: { initialPage: Page }) {
  const [page, setPage] = useState(initialPage);
  const [dark, setDark] = useState(false);
  const activePage = useRef(initialPage);
  const transition = useRef<ViewTransition | null>(null);
  const locationRef = useRef('');

  const renderPage = useCallback((next: Page, hash: string, scroll: number) => {
    activePage.current = next;
    flushSync(() => setPage(next));
    document.title = next === 'home' ? 'TechSpace' : `${pageCopy[next].title} | TechSpace`;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: scroll, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
    ScrollTrigger.refresh();
  }, []);

  const animatePage = useCallback((next: Page, hash: string, scroll: number) => {
    transition.current?.skipTransition();
    const previous = activePage.current;
    if (previous === next || !document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      renderPage(next, hash, scroll);
      return;
    }
    document.documentElement.dataset.travel = next === 'home' ? 'backward' : 'forward';
    const input = new AbortController();
    let interrupted = false;
    const interrupt = () => { interrupted = true; };
    for (const type of ['wheel', 'touchmove', 'keydown']) {
      window.addEventListener(type, interrupt, { signal: input.signal, passive: true });
    }
    const animation = document.startViewTransition(() => renderPage(next, hash, scroll));
    transition.current = animation;
    void animation.finished.finally(() => {
      input.abort();
      if (transition.current !== animation) return;
      transition.current = null;
      if (!interrupted && !hash && window.scrollY !== scroll) {
        window.scrollTo({ top: scroll, behavior: 'instant' });
      }
      delete document.documentElement.dataset.travel;
    }).catch(() => {});
  }, [renderPage]);

  useEffect(() => {
    locationRef.current = location.pathname;
    window.history.scrollRestoration = 'manual';
    function onPop(event: PopStateEvent) {
      if (location.pathname === locationRef.current) return;
      locationRef.current = location.pathname;
      const state = (event.state as SiteHistory | null)?.techspace;
      const target = pageFromPath(location.pathname);
      animatePage(target, state?.scroll === undefined ? location.hash : '', state?.scroll ?? 0);
    }
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      transition.current?.skipTransition();
      window.history.scrollRestoration = 'auto';
    };
  }, [animatePage]);

  const navigate: Navigate = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const destination = new URL(event.currentTarget.href);
    const next = pageFromPath(destination.pathname);
    const previous = activePage.current;
    if (next === previous && destination.hash) return;
    event.preventDefault();
    if (next === previous && next === 'home') {
      if (location.hash) window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0 });
      return;
    }
    if (next === previous) return;

    const state = window.history.state as SiteHistory | null;
    if (next === 'home' && state?.techspace?.previousHome) {
      window.history.back();
      return;
    }
    window.history.replaceState({ ...state, techspace: { ...state?.techspace, scroll: window.scrollY } }, '');
    window.history.pushState({ techspace: { previousHome: previous === 'home' } }, '', destination.pathname + destination.hash);
    locationRef.current = destination.pathname;
    animatePage(next, destination.hash, 0);
  };

  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header page={page} dark={page !== 'home' || dark} navigate={navigate} />
    {page === 'home'
      ? <Home navigate={navigate} onDark={setDark} dark={dark} />
      : <><DedicatedPage key={page} page={page} navigate={navigate} /><Footer navigate={navigate} /></>}
  </>;
}
