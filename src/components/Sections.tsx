import { useState } from 'react';
import {
  about,
  alsoInChest,
  cargo,
  links,
  medals,
  offTheWater,
  papers,
  ports,
  RESUME_URL,
  shipHints,
  ships,
} from '../content';
import { replayClass } from './Fidgets';

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header wrap">
      <a className="brand" href="#top">
        <span className="brand-name">Garima Taneja</span>
        <span className="mono brand-sub">codecanvas · sea edition</span>
      </a>
      <button
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'is-open' : undefined} onClick={() => setOpen(false)}>
        <a href="#about">About</a>
        <a href="#treasure">Achievements</a>
        <a href="#list">All projects</a>
        <a href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={RESUME_URL} target="_blank" rel="noreferrer">
          Résumé
        </a>
      </nav>
    </header>
  );
}

export function Hero() {
  const [pokes, setPokes] = useState(0);
  const replay = replayClass(pokes);
  return (
    <section className="hero wrap" id="top">
      <div className="hero-text">
        <h1>
          Hi, I'm Garima.
          <br />
          Pick a square, find my work.
        </h1>
        <p>
          I build agents and terminal tools. Seven projects and a few bits of the rest of me are hidden on this board.
          Fire at any square to start.
        </p>
      </div>
      <div className="hero-art">
        <button type="button" className="ship-poke" aria-label="Poke the ship" onClick={() => setPokes((n) => n + 1)}>
      <svg className="hero-ship" viewBox="0 0 340 250" aria-hidden="true">
        <circle cx="284" cy="46" r="26" fill="#F4C97A" stroke="#13225A" strokeWidth="3" />
        <path d="M30 40 q10 -8 20 0 q10 -8 20 0" fill="none" stroke="#13225A" strokeWidth="3" strokeLinecap="round" />
        <path d="M210 22 q7 -6 14 0 q7 -6 14 0" fill="none" stroke="#13225A" strokeWidth="2.5" strokeLinecap="round" />
        <g className={`tip ${replay}`}>
        <g className="bob">
          <line x1="150" y1="30" x2="150" y2="118" stroke="#13225A" strokeWidth="5" strokeLinecap="round" />
          <path d="M153 36 l46 16 l-46 16 z" fill="#FF5A4E" stroke="#13225A" strokeWidth="3" strokeLinejoin="round" />
          <text x="160" y="57" fontFamily="'Bagel Fat One', cursive" fontSize="15" fill="#FFFFFF">
            GT
          </text>
          <rect x="96" y="96" width="118" height="44" rx="6" fill="#FFFFFF" stroke="#13225A" strokeWidth="3.5" />
          <circle cx="120" cy="118" r="8" fill="#36C5B7" stroke="#13225A" strokeWidth="3" />
          <circle cx="155" cy="118" r="8" fill="#36C5B7" stroke="#13225A" strokeWidth="3" />
          <circle cx="190" cy="118" r="8" fill="#36C5B7" stroke="#13225A" strokeWidth="3" />
          <rect x="222" y="104" width="18" height="36" rx="3" fill="#F4C97A" stroke="#13225A" strokeWidth="3" />
          <path d="M226 96 q4 -12 -2 -22 M234 98 q6 -14 0 -26" fill="none" stroke="#45507A" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 138 H308 Q290 196 252 196 H78 Q46 196 30 138 Z" fill="#13225A" stroke="#13225A" strokeWidth="3" strokeLinejoin="round" />
          <rect x="40" y="146" width="258" height="9" fill="#FF5A4E" />
          <text
            x="168"
            y="182"
            textAnchor="middle"
            fontFamily="'Courier Prime', monospace"
            fontWeight="700"
            fontSize="16"
            letterSpacing="2"
            fill="#F4C97A"
          >
            S.S. CODECANVAS
          </text>
        </g>
        </g>
        <g className={`splash ${replay}`} fill="#FFFFFF" stroke="#13225A" strokeWidth="2.5">
          <circle cx="40" cy="190" r="7" />
          <circle cx="22" cy="170" r="5" />
          <circle cx="300" cy="188" r="7" />
          <circle cx="320" cy="168" r="5" />
          <circle cx="58" cy="166" r="4" />
          <circle cx="284" cy="162" r="4" />
        </g>
        <path
          d="M0 206 q22 -14 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 v44 H0 z"
          fill="#36C5B7"
          stroke="#13225A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M18 230 q14 -9 28 0 M120 236 q14 -9 28 0 M230 228 q14 -9 28 0" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
        </button>
        <span className="ship-hint mono" aria-live="polite">
          {shipHints[Math.min(pokes, shipHints.length - 1)]}
        </span>
      </div>
    </section>
  );
}

function SectionHead({ kicker, title, aside }: { kicker: string; title: string; aside?: React.ReactNode }) {
  return (
    <div className="section-head">
      <div>
        <span className="caps">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

export function About() {
  return (
    <section className="section wrap" id="about">
      <SectionHead kicker="The captain" title="A lot more about me" />
      <div className="about-grid">
        <div className="about-text">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="card manifest">
          <svg className="anchor" viewBox="0 0 80 80" aria-hidden="true">
            <circle cx="40" cy="40" r="36" fill="#F4C97A" stroke="#13225A" strokeWidth="3" />
            <circle cx="40" cy="40" r="29" fill="none" stroke="#13225A" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="40" cy="22" r="5" fill="none" stroke="#13225A" strokeWidth="3.5" />
            <line x1="40" y1="27" x2="40" y2="60" stroke="#13225A" strokeWidth="4" strokeLinecap="round" />
            <line x1="30" y1="34" x2="50" y2="34" stroke="#13225A" strokeWidth="4" strokeLinecap="round" />
            <path d="M24 48 q2 14 16 14 q14 0 16 -14" fill="none" stroke="#13225A" strokeWidth="4" strokeLinecap="round" />
          </svg>
          <span className="caps">Ship's manifest</span>
          <dl>
            {about.manifest.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section wrap" id="journey">
      <SectionHead
        kicker="Ports of call"
        title="Where I've docked"
        aside={
          <a className="head-link" href={RESUME_URL} target="_blank" rel="noreferrer">
            Full résumé →
          </a>
        }
      />
      <ol className="ports">
        {ports.map((p, i) => (
          <li key={p.place} className={`card port${p.now ? ' is-now' : ''}`}>
            <span className="pin" aria-hidden="true">
              {i + 1}
            </span>
            <span className="caps">{p.when}</span>
            <h3>{p.place}</h3>
            <span className="role">{p.role}</span>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Treasure() {
  return (
    <section className="section wrap" id="treasure">
      <SectionHead kicker="Treasure chest" title="Things I've won" />
      <ul className="medals">
        {medals.map((m) => (
          <li key={m.title} className="card medal">
            <span className="coin">{m.coin}</span>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
            <span className="caps">{m.when}</span>
          </li>
        ))}
      </ul>
      <p className="note">
        <b>Also in the chest:</b> {alsoInChest}
      </p>
    </section>
  );
}

function Bottle({ note }: { note: 'white' | 'yellow' }) {
  return (
    <svg className="bottle" viewBox="0 0 80 150" aria-hidden="true">
      <path d="M30 6 h20 v14 h-20 z" fill="#C98B4A" stroke="#13225A" strokeWidth="3" />
      <path
        d="M32 20 h16 v18 c 18 10 24 26 24 44 v52 c 0 8 -6 12 -12 12 h-40 c -6 0 -12 -4 -12 -12 v-52 c 0 -18 6 -34 24 -44 z"
        fill="#C9F1EC"
        stroke="#13225A"
        strokeWidth="3"
      />
      <path
        d="M22 80 h36 v40 h-36 z"
        fill={note === 'white' ? '#FFFFFF' : '#F4C97A'}
        stroke="#13225A"
        strokeWidth="2.5"
        transform={note === 'white' ? 'rotate(6 40 100)' : 'rotate(-8 40 100)'}
      />
    </svg>
  );
}

export function Research() {
  return (
    <section className="section wrap research" id="research">
      <div>
        <span className="caps">Messages in bottles</span>
        <h2>My research papers</h2>
        <ul className="papers">
          {papers.map((p) => (
            <li key={p.title}>
              <Bottle note={p.note} />
              <div>
                {p.venue && <span className="caps is-coral">{p.venue}</span>}
                <a className="paper-title" href={p.href} target="_blank" rel="noreferrer">
                  {p.title}
                </a>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <span className="caps">Cargo hold</span>
        <h2>What I build with</h2>
        <ul className="cargo">
          {cargo.map((c) => (
            <li key={c.name} className={`crate is-${c.kind}`}>
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProjectList() {
  return (
    <section className="section wrap" id="list">
      <SectionHead
        kicker="No time to play?"
        title="Everything, the boring way"
        aside={<span className="head-aside">Same seven projects, no cannon needed.</span>}
      />
      <ul className="project-list">
        {ships.map((s) => (
          <li key={s.id}>
            <div>
              <a className="project-name" href={s.href} target="_blank" rel="noreferrer">
                {s.name}
              </a>
              <span className="mono project-tag">{s.tag}</span>
            </div>
            <p>{s.blurb}</p>
          </li>
        ))}
      </ul>
      <p className="note">
        <b>Off the water:</b> {offTheWater}
      </p>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <svg className="footer-art" viewBox="0 0 1440 300" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <path d="M0 230 C 120 150 210 170 300 120 C 380 80 460 150 540 190 C 600 220 640 240 700 250 L700 300 L0 300 Z" fill="#1C7A5E" />
        <path d="M0 260 C 140 200 260 230 380 200 C 480 175 580 235 700 262 L700 300 L0 300 Z" fill="#14553F" />
        <path d="M0 286 C 200 268 420 290 700 280" stroke="#36C5B7" strokeWidth="8" fill="none" />
        <g fill="#0B1640">
          <rect x="840" y="190" width="46" height="110" />
          <rect x="900" y="150" width="38" height="150" />
          <rect x="952" y="200" width="54" height="100" />
          <rect x="1022" y="120" width="30" height="180" />
          <path d="M1100 300 L1100 130 L1112 90 L1118 30 L1124 90 L1136 130 L1136 300 Z" />
          <rect x="1150" y="170" width="44" height="130" />
          <rect x="1208" y="140" width="36" height="160" />
          <path d="M1262 300 L1262 160 Q 1290 110 1318 160 L1318 300 Z" />
          <rect x="1334" y="210" width="58" height="90" />
        </g>
        <g fill="#F4C97A">
          <circle cx="1180" cy="40" r="2" />
          <circle cx="980" cy="70" r="2" />
          <circle cx="1290" cy="64" r="1.6" />
          <circle cx="880" cy="40" r="1.6" />
          <circle cx="1380" cy="110" r="2" />
          <circle cx="760" cy="90" r="1.6" />
          <circle cx="1330" cy="36" r="18" />
        </g>
        <circle cx="1338" cy="30" r="16" fill="#13225A" />
      </svg>
      <div className="wrap footer-text">
        <span className="footer-title">Thanks for playing.</span>
        <span>Tell me your score. Or just say hi.</span>
        <nav aria-label="Elsewhere">
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={links.medium} target="_blank" rel="noreferrer">
            Medium
          </a>
          <a href={RESUME_URL} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </nav>
      </div>
    </footer>
  );
}
