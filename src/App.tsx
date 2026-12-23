import { useEffect, useRef, useState } from 'react';
import { Prompt } from './components/Prompt';
import { BellIcon, BranchIcon, FolderIcon, SidebarIcon, TermIcon } from './components/Icons';
import { SectionView } from './components/Views';
import { activity, intro, links, RESUME_URL } from './content';
import { sectionFromHash, sections, type SectionId } from './sections';

function useSection(): [SectionId, (s: SectionId) => void] {
  const [id, setId] = useState<SectionId>(() =>
    typeof window === 'undefined' ? 'whoami' : sectionFromHash(window.location.hash),
  );
  useEffect(() => {
    const on = () => setId(sectionFromHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (s: SectionId) => {
    if (window.location.hash !== `#${s}`) window.location.hash = s;
    else setId(s);
  };
  return [id, go];
}

export function App() {
  const [id, go] = useSection();
  const [seen, setSeen] = useState<Set<SectionId>>(() => new Set([id]));
  const [ring, setRing] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const bodyRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const current = sections.find((s) => s.id === id)!;

  useEffect(() => {
    setSeen((x) => new Set(x).add(id));
    bodyRef.current?.scrollTo({ top: 0 });
    if (first.current) {
      first.current = false;
      return;
    }
    setRing((n) => n + 1);
  }, [id]);

  const unread = sections.filter((s) => s.count && !seen.has(s.id)).length;

  return (
    <div className={sidebarOpen ? 'app' : 'app no-sidebar'}>
      <a className="skip" href="#pane-main">
        Skip to content
      </a>
      <header className="titlebar">
        <div className="titlebar-left">
          <span className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <button
            type="button"
            className="icon-btn hide-phone"
            aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            aria-pressed={sidebarOpen}
            onClick={() => setSidebarOpen((v) => !v)}
          >
            <SidebarIcon />
          </button>
          <span className="icon-btn bell" aria-label={`${unread} unread sections`} role="img">
            <BellIcon />
            {unread > 0 && <b className="bell-count">{unread}</b>}
          </span>
        </div>
        <p className="titlebar-title">
          <FolderIcon /> <span>garima@codecanvas</span> <span className="dim">{current.path}</span>
        </p>
      </header>

      <nav className="sidebar" aria-label="Sections">
        <ul>
          {sections.map((s) => {
            const active = s.id === id;
            const badge = s.count && !seen.has(s.id) ? s.count : 0;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={active ? 'ws is-active' : 'ws'}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(s.id);
                  }}
                >
                  <span className="ws-title">
                    {badge > 0 && (
                      <b className="ws-badge" aria-label={`${badge} new`}>
                        {badge}
                      </b>
                    )}
                    {s.title}
                  </span>
                  <span className="ws-sum">{s.summary}</span>
                  <span className="ws-meta">
                    <BranchIcon /> main · {s.path}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <main className="panes">
        <section id="pane-main" className={`pane pane-main ring-${ring % 2}`} data-ring={ring > 0 || undefined} aria-label={current.title}>
          <div className="tabbar">
            <span className="tab is-active">
              <TermIcon /> {current.title}
              <span className="tab-dot" aria-hidden="true" />
            </span>
          </div>
          <div className="pane-body" ref={bodyRef}>
            <SectionView id={id} />
          </div>
          <Prompt path={current.path} onGo={go} />
        </section>

        <section className="pane pane-status" aria-label="At a glance">
          <div className="tabbar">
            <span className="tab is-active">
              <TermIcon /> status
            </span>
          </div>
          <div className="pane-body">
            <p className="cmd">
              <span className="prompt-sym">❯</span> status
            </p>
            <dl className="status">
              <div>
                <dt>name</dt>
                <dd>{intro.name}</dd>
              </div>
              <div>
                <dt>role</dt>
                <dd>SDE 1 @ Pronto</dd>
              </div>
              <div>
                <dt>building</dt>
                <dd>{intro.building.join(', ')}</dd>
              </div>
              <div>
                <dt>based</dt>
                <dd>
                  <span className="dot-ok" aria-hidden="true" /> {intro.based}
                </dd>
              </div>
            </dl>
            <div className="actions">
              <a className="btn is-primary" href={RESUME_URL} target="_blank" rel="noreferrer">
                Résumé
              </a>
              <a className="btn" href={links.github}>
                GitHub
              </a>
              <a className="btn" href={links.linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <section className="pane pane-log" aria-label="Recent activity">
          <div className="tabbar">
            <span className="tab is-active">
              <TermIcon /> activity.log
            </span>
          </div>
          <div className="pane-body">
            <p className="cmd">
              <span className="prompt-sym">❯</span> tail activity.log
            </p>
            <ul className="activity">
              {activity.map(([when, what]) => (
                <li key={what}>
                  <span className="when">{when}</span>
                  <span>{what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
