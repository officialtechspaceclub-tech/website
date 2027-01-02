import { useEffect, useId, useRef, useState } from 'react';

export function Spark({ x = 0, y = 0, size = 7, color = 'currentColor' }) {
  return <path fill={color} stroke="none" transform={`translate(${x} ${y}) scale(${size / 10})`}
    d="M0-10Q1-1 10 0Q1 1 0 10Q-1 1-10 0Q-1-1 0-10Z" />;
}

export function OrbitMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 38 29" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="19" cy="14.5" r="9.4" />
      <ellipse cx="19" cy="14.5" rx="18" ry="4.4" transform="rotate(-24 19 14.5)" />
      <Spark x={32} y={5} size={3.6} />
    </svg>
  );
}

export function SymbolIcon({ name }: { name: string }) {
  const shapes: Record<string, string> = {
    code: 'm9 6-6 6 6 6m6-12 6 6-6 6m-2-15-2 18',
    pen: 'm5 15-2 6 6-2L21 7l-4-4L5 15Zm9-9 4 4',
    calendar: 'M4 6h16v15H4zm0 5h16M8 3v6m8-6v6',
    people: 'M4 13h6l7 5V6l-7 5H4zm2 0 2 7m12-11q4 3 0 6',
    play: 'M5 3l16 9-16 9V3Z',
    page: 'M5 3h10l4 4v14H5zm5 8h5m-5 4h5',
    pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 1 0 6 0Z',
    clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2',
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d={shapes[name]} /></svg>;
}

export function Astronaut({ x = 0, y = 0, scale = 1, tilt = 0, accent = '#b86b4b', wave = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${scale})`}
      stroke="#080808" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="-30" y="-2" width="14" height="27" rx="4" fill={accent} />
      <path d="M-18 22l-4 17q7 7 15 2l7-12 6 12q8 5 15-2l-4-18Z" fill="#eedcc5" />
      <path d="M-16 4q-15 1-15 16 4 6 11 1l7-6" fill="#eedcc5" />
      <g className={wave ? 'waving-arm' : undefined}>
        <path d={wave ? 'M14 6q13-2 17-17 5-4 10 1-1 21-19 28l-9-3Z' : 'M14 5q12 2 15 15-4 7-10 3l-7-9Z'} fill="#eedcc5" />
      </g>
      <rect x="-19" y="-1" width="38" height="31" rx="12" fill="#eedcc5" />
      <rect x="-9" y="10" width="18" height="10" rx="2.5" fill={accent} />
      <path d="M-4 15h8M-15 34l-4 3m34-3 4 3" fill="none" />
      <rect x="-32" y="-25" width="10" height="15" rx="4" fill={accent} />
      <rect x="22" y="-25" width="10" height="15" rx="4" fill={accent} />
      <rect x="-27" y="-43" width="54" height="49" rx="22" fill="#eedcc5" />
      <rect x="-20" y="-34" width="40" height="32" rx="15" fill="#151514" />
      <path d="M-13-20q1-5 7-7" fill="none" stroke="#eedcc5" />
      <Spark x={10} y={-19} size={4} color="#eedcc5" />
      <path d="M-5-7q5 3 10 0" stroke="#eedcc5" strokeWidth="1.3" fill="none" />
    </g>
  );
}

const palettes = {
  about: ['#d8b894', '#c29f7b', '#ae8762'],
  events: ['#b86b4b', '#a05a3e', '#884b35'],
  projects: ['#8fa18f', '#788d79', '#627a67'],
  team: ['#d8b894', '#c7a482', '#aa8969'],
  gallery: ['#c5a17f', '#9f816d', '#805f55'],
};

function Surface({ color, shadow, crater, clip }: { color: string; shadow: string; crater: string; clip: string }) {
  return (
    <g stroke="#080808" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M103 223C121 155 183 104 266 100c79-4 152 42 172 118 23 92-64 147-173 147-110 0-183-61-162-142Z" fill={color} />
      <g clipPath={`url(#${clip})`}>
        <path d="M83 268c31 26 59 19 89 15 34-4 56-5 81 8 27 14 63 23 105-1 30-17 72-28 98-13l-6 90-369 7Z" fill={shadow} />
        <path d="M93 314c42 15 62 19 106 15m88 14c43-2 75-12 113-32M110 240c15-24 35-41 64-53m208 66c19-4 39-2 58 1" fill="none" opacity=".38" />
        <g fill={crater} opacity=".72">
          <path d="M137 239c14-11 38-14 47-7 9 9-8 21-28 22-19 1-27-7-19-15Z" />
          <path d="M285 264c12-6 33-5 42 0 8 7-2 15-18 16-16 0-31-8-24-16Z" />
          <path d="M347 195c6-6 24-7 32-2 5 4-1 10-12 11-11 2-24-4-20-9Z" />
          <path d="M209 308c6-4 20-3 23 1 2 4-4 7-10 7-7 0-16-4-13-8Z" />
        </g>
        <path d="M148 240c6-3 15-5 22-4m123 32c8-2 15-2 22 1m-98-81 3 2m23 46 4-1m84 69 6-2m65-69 5 1m-220 32 4-1m78 64 3 1" fill="none" opacity=".57" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Flag() {
  return (
    <g stroke="#080808" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M279 178l12-122" fill="none" />
      <g className="flag-cloth">
        <path d="M291 58c20-7 41 13 64 4l-5 37c-27 9-38-12-63-6Z" fill="#b86b4b" />
        <circle cx="321" cy="78" r="8" fill="none" strokeWidth="1.6" />
        <ellipse cx="321" cy="78" rx="14" ry="3.2" transform="rotate(-24 321 78)" fill="none" strokeWidth="1.6" />
      </g>
    </g>
  );
}

function Rocket() {
  return (
    <g stroke="#080808" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M184 175h146l-9 20H195Z" fill="#874831" />
      <path d="M196 175v-68h22v68m-22-54 22 17-22 17 22 17m-11-61v-13m11 35h21" fill="none" />
      <path d="M242 133q-20 12-16 36l22-13m24-23q20 12 16 36l-22-13" fill="#d8b894" />
      <path d="M242 156c-13-40-4-71 15-93 19 22 28 53 15 93Z" fill="#eedcc5" />
      <path d="M243 86q14 5 28 0M242 156l5 13h20l5-13" fill="#8fa18f" />
      <circle cx="257" cy="114" r="9" fill="#8fa18f" />
      <path d="M295 191l7-13m-90 13 6-13m13 13 6-13" fill="none" />
    </g>
  );
}

function Robot() {
  return (
    <g stroke="#080808" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M251 168h28v22h-28zM248 170l-8 9m42-9 8 9m-33 10-3 7m19-7 3 7m-11-55v-9" fill="#b86b4b" />
      <circle cx="265" cy="130" r="3.4" fill="#eedcc5" />
      <rect x="244" y="140" width="43" height="29" rx="8" fill="#d8b894" />
      <rect x="249" y="145" width="33" height="17" rx="5" fill="#080808" />
      <path d="M257 153h2m11 0h2" stroke="#eedcc5" />
      <path d="M212 209h26l-3 13h-26Z" fill="#b86b4b" />
      <path d="M215 209v-5h14v5m96 12h18m-10-5v10" fill="none" />
    </g>
  );
}

export function Planet({ kind }: { kind: keyof typeof palettes }) {
  const id = useId();
  const [color, shadow, crater] = palettes[kind];
  const clip = `${id}-surface`;
  return (
    <svg className="planet-art" viewBox="0 30 540 378" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d="M103 223C121 155 183 104 266 100c79-4 152 42 172 118 23 92-64 147-173 147-110 0-183-61-162-142Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="#eedcc5" strokeWidth="1" opacity=".35">
        <path d="M104 295c-34 10-60 8-65-4-5-14 17-33 64-57m330-69c37-9 62-9 67 1 6 13-21 34-59 54" />
        <path d="M115 323c-25 8-46 8-50-1m374-112c31-12 47-25 45-32" />
      </g>
      <g opacity=".86">
        <Spark x={109} y={139} size={11} />
        <Spark x={411} y={123} size={7} />
        <Spark x={470} y={267} size={11} />
        <Spark x={64} y={224} size={5} />
        <Spark x={391} y={348} size={4} />
        <circle cx="132" cy="112" r="1.7" fill="currentColor" />
        <circle cx="441" cy="145" r="1.6" fill="currentColor" />
        <circle cx="100" cy="340" r="1.4" fill="currentColor" />
      </g>
      <Surface color={color} shadow={shadow} crater={crater} clip={clip} />
      {kind === 'about' && <>
        <path d="M208 189q43-13 86-10" fill="none" stroke="#080808" strokeWidth="2" strokeLinecap="round" />
        <Flag />
        <Astronaut x={247} y={146} tilt={-8} scale={0.98} wave />
      </>}
      {kind === 'events' && <>
        <Rocket />
        <Astronaut x={172} y={158} tilt={-10} scale={0.66} accent="#8fa18f" />
        <Astronaut x={338} y={154} tilt={11} scale={0.64} wave />
      </>}
      {kind === 'projects' && <>
        <Robot />
        <Astronaut x={212} y={158} tilt={14} scale={0.85} accent="#8fa18f" />
        <Astronaut x={319} y={158} tilt={-12} scale={0.83} />
      </>}
      {kind === 'gallery' && <Frames />}
      {kind === 'team' && <>
        <Astronaut x={193} y={159} tilt={-8} scale={0.83} accent="#8fa18f" />
        <Astronaut x={261} y={146} tilt={-3} scale={1.04} wave />
        <Astronaut x={332} y={158} tilt={9} scale={0.81} accent="#8fa18f" />
      </>}
    </svg>
  );
}


function Frames() {
  return (
    <g stroke="#080808" strokeWidth="2.4" strokeLinejoin="round">
      <path fill="none" stroke="#eedcc5" opacity=".55" d="M112 132c36-48 215-63 299 31" />
      {[{ x: 153, y: 108, tilt: -15 }, { x: 240, y: 69, tilt: 9 }, { x: 326, y: 104, tilt: 17 }].map(({ x, y, tilt }, index) =>
        <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
          <rect width="60" height="68" rx="4" fill="#eedcc5" />
          <rect x="6" y="6" width="48" height="44" rx="2" fill={['#839d98', '#c47755', '#c5a17f'][index]} />
          <path d="m7 45 14-16 11 11 8-9 14 14M22 58h16" fill="none" />
          <circle cx="39" cy="19" r="4" fill="#eedcc5" />
        </g>,
      )}
    </g>
  );
}

export function OrbitShip() {
  return (
    <g stroke="#080808" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M-8-3h-17l4-4 14 1m-1 9h-17l4 4 14-1" fill="#c47755" />
      <path d="M-14-6l-4-8 10 3 7 5m-13 12-4 8 10-3 7-5" fill="#839d98" />
      <path d="M-17-6C-8-16 13-13 23 0 13 13-8 16-17 6Z" fill="#eedcc5" />
      <path d="M14-7q5 3 9 7-4 4-9 7l-3-3v-8Z" fill="#c47755" />
      <circle cx="-1" cy="0" r="7" fill="#839d98" />
      <path d="M-6 1v-2a5 5 0 0 1 10 0v2a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Z" fill="#eedcc5" strokeWidth=".8" />
      <path d="M-4-1a3 3 0 0 1 6 0v2h-6Z" fill="#141613" stroke="none" />
      <path d="M-3-1h1" stroke="#eedcc5" strokeWidth=".65" strokeLinecap="round" />
    </g>
  );
}

export function Shuttle() {
  return (
    <svg className="mission-landing" viewBox="0 0 370 240" aria-hidden="true">
      <Spark x={33} y={107} size={8} />
      <Spark x={316} y={59} size={11} />
      <Spark x={347} y={97} size={4} />
      <Spark x={44} y={165} size={4} />
      <path d="M19 206C40 177 98 164 164 164c65 0 122 16 146 42-27 21-79 31-145 31-60 0-117-9-146-31Z" fill="#838b7b" stroke="#080808" strokeWidth="3" />
      <path d="M27 208c55 17 123 23 194 13m37-9c13-3 26-7 37-13" fill="none" stroke="#343d35" strokeWidth="1.5" opacity=".75" />
      <g stroke="#080808" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 172C66 125 106 65 151 30c46 35 84 95 81 142Z" fill="#eedcc5" />
        <path d="M70 172l-23 20h205l-20-20M115 65l36-35 37 36q-35 14-73-1Z" fill="#c47755" />
        <circle cx="151" cy="101" r="19" fill="#839d98" />
        <path d="M121 173v-19a30 30 0 0 1 60 0v19Z" fill="#080808" />
        <path d="m121 173-25 32h72l13-32Z" fill="#c5a17f" />
        <path d="m115 181 60 0m-66 8h62m-69 8h66" fill="none" opacity=".55" />
      </g>
      <Astronaut x={241} y={157} scale={0.88} tilt={9} />
      <circle className="arrival-point" cx="323" cy="145" r="4.5" fill="none" stroke="#eedcc5" strokeWidth="1" opacity=".36" />
    </svg>
  );
}

const portraitCrops: Record<string, string> = {
  'aryan-tyagi': '371 168 148 170',
  'aman-yadav': '627 388 130 148',
  'harsh-wardhan': '24 167 158 171',
  'aryan-tailor': '1182 171 149 169',
  'aryan-tathagat': '331 382 131 150',
  'javin': '27 384 129 151',
  'vansh-kumar': '923 386 136 154',
  'ananay': '470 580 144 153',
  'shreyansi': '1227 583 131 148',
  'kinjal-suneja': '622 583 136 151',
  'navyanshi': '174 579 143 155',
  'piyush-kumar': '1073 583 130 149',
};

export function CrewPortrait({ memberId, lazy = false }: { memberId: string; lazy?: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const [loaded, setLoaded] = useState(!lazy);
  useEffect(() => {
    if (loaded || !svg.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoaded(true);
      observer.disconnect();
    }, { rootMargin: "240px" });
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, [loaded]);
  return (
    <svg ref={svg} className="crew-portrait" viewBox={portraitCrops[memberId]} aria-hidden="true">
      {loaded && <image href="/crew-avatars.webp" width="1536" height="1024" />}
    </svg>
  );
}
