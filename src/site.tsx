'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { MouseEventHandler } from 'react';
import { OrbitMark, OrbitShip, Planet, Shuttle } from './art';
import { DedicatedPage } from './pages';
import { useJourney } from './motion/use-journey';
import { community, pageCopy, pageFromPath, sections, tagline } from './data/site';
import type { Page } from './data/site';

export type Navigate = MouseEventHandler<HTMLAnchorElement>;

const waveStart = 'M0 94C148 23 222 43 366 96C501 148 584 137 735 95C854 62 966 105 1064 102C1181 98 1321 22 1440 26V185H0Z';
const stops = [
  { id: 'home', nav: 'Home' },
  ...sections,
  { id: 'join', nav: 'Join' },
];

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

function Footer({ navigate }: { navigate: Navigate }) {
  return <footer className="footer">
    <div className="footer-content">
      <div><Wordmark navigate={navigate} /><p>{tagline}</p></div>
      <nav aria-label="Footer navigation">
        <a href="/about" onClick={navigate}>About</a>
        <a href="/events" onClick={navigate}>Events</a>
        <a href="/projects" onClick={navigate}>Projects</a>
        <a href="/team" onClick={navigate}>Team</a>
        <a href="/gallery" onClick={navigate}>Gallery</a>
        <a href="/join" onClick={navigate}>Join</a>
        {community.join.links.map((link) => <a key={link.id} href={link.href}>{link.id === 'instagram' ? 'Instagram' : 'WhatsApp'} <Arrow /></a>)}
      </nav>
      <small>© TechSpace · {community.institution}</small>
    </div>
  </footer>;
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
          <p className="hero-description">The student-led technology community at SRM University Sonipat.</p>
        </div>
        <a href="#about" className="scroll-cue"><span>Scroll to explore</span><span aria-hidden="true">↓</span></a>
      </section>
      <div className="universe">
        <svg className="rising-wave" viewBox="0 0 1440 185" preserveAspectRatio="none" aria-hidden="true"><path d={waveStart} /></svg>
        <div className="starfield" aria-hidden="true" />
        <div className="journey">
          <svg className="trajectory" aria-hidden="true" focusable="false">
            <path className="orbit-path" />
            <g className="orbit-ship" visibility="hidden"><OrbitShip /></g>
          </svg>
          {sections.map(({ id, label, title, color }, index) => (
            <section className={`scene scene-${id}`} data-side={index % 2 === 0 ? 'left' : 'right'} id={id} key={id} data-stop aria-labelledby={`${id}-title`}>
              <a className="destination-link" href={`/${id}`} onClick={navigate} aria-labelledby={`${id}-label ${id}-title`}>
                <div className="scene-visual"><Planet kind={id} /></div>
                <div className="scene-content" data-accent={color}>
                  <p className="eyebrow" id={`${id}-label`}>{label}</p>
                  <h2 id={`${id}-title`}>{title} <Arrow /></h2>
                </div>
              </a>
            </section>
          ))}
          <section className="mission" id="join" data-stop aria-labelledby="join-title">
            <a className="destination-link" href="/join" onClick={navigate} aria-labelledby="join-label join-title">
              <Shuttle />
              <p className="eyebrow" id="join-label">06 / JOIN</p>
              <h2 id="join-title">Your next mission. <Arrow /></h2>
            </a>
          </section>
        </div>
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
