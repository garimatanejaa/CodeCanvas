import { useEffect, useRef, useState } from 'react';
import { Prompt } from './components/Prompt';
import {
  BackIcon,
  BellIcon,
  CloseIcon,
  FolderIcon,
  ForwardIcon,
  PlusIcon,
  SidebarIcon,
  SplitDownIcon,
  SplitRightIcon,
  TermIcon,
} from './components/Icons';
import { SectionView } from './components/Views';
import { activity, intro, links, projects, RESUME_URL } from './content';
import { sectionFromHash, sections, type SectionId } from './sections';

const byId = Object.fromEntries(sections.map((s) => [s.id, s])) as Record<SectionId, (typeof sections)[number]>;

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

function PaneActions() {
  return (
    <span className="pane-actions" aria-hidden="true">
      <PlusIcon />
      <SplitRightIcon />
      <SplitDownIcon />
    </span>
  );
}

export function App() {
  const [id, go] = useSection();
  const [seen, setSeen] = useState<Set<SectionId>>(() => new Set([id]));
  const [tabs, setTabs] = useState<SectionId[]>(() => (id === 'whoami' ? ['whoami'] : ['whoami', id]));
  const [ring, setRing] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const bodyRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const current = byId[id];

  useEffect(() => {
    setSeen((x) => new Set(x).add(id));
    setTabs((t) => {
      if (t.includes(id)) return t;
      const next = [...t, id];
      return next.length > 4 ? next.slice(next.length - 4) : next;
    });
    bodyRef.current?.scrollTo({ top: 0 });
    if (first.current) {
      first.current = false;
      return;
    }
    setRing((n) => n + 1);
  }, [id]);

  const closeTab = (t: SectionId) => {
    const i = tabs.indexOf(t);
    const rest = tabs.filter((x) => x !== t);
    setTabs(rest);
    if (t === id && rest.length) go(rest[Math.max(0, i - 1)]);
  };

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
          <span className="icon-btn bell" role="img" aria-label={`${unread} sections not opened yet`}>
            <BellIcon />
            {unread > 0 && <b className="bell-count">{unread}</b>}
          </span>
          <span className="icon-btn hide-phone" aria-hidden="true">
            <PlusIcon />
          </span>
          <button type="button" className="icon-btn hide-phone" aria-label="Back" onClick={() => window.history.back()}>
            <BackIcon />
          </button>
          <button type="button" className="icon-btn hide-phone" aria-label="Forward" onClick={() => window.history.forward()}>
            <ForwardIcon />
          </button>
        </div>
        <p className="titlebar-title">
          <FolderIcon />
          <span>
            <span className="spark" aria-hidden="true">
              ✳{' '}
            </span>
            {current.title}
          </span>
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
                    {active && (
                      <span className="spark" aria-hidden="true">
                        ✳
                      </span>
                    )}
                    {s.title}
                  </span>
                  <span className="ws-sum">{s.summary}</span>
                  <span className="ws-meta">main · {s.path}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <main className="panes">
        <section id="pane-main" className={`pane pane-main ring-${ring % 2}`} data-ring={ring > 0 || undefined} aria-label={current.title}>
          <div className="tabbar">
            <div className="tabs" role="tablist" aria-label="Open sections">
              {tabs.map((t) => (
                <span key={t} className={t === id ? 'tab is-active' : 'tab'}>
                  <a
                    role="tab"
                    aria-selected={t === id}
                    href={`#${t}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(t);
                    }}
                  >
                    <TermIcon /> <span className="tab-label">{t === id ? '✳ ' : '· '}{byId[t].title}</span>
                  </a>
                  {tabs.length > 1 && (
                    <button type="button" className="tab-close" aria-label={`Close ${byId[t].title}`} onClick={() => closeTab(t)}>
                      <CloseIcon />
                    </button>
                  )}
                </span>
              ))}
            </div>
            <PaneActions />
          </div>
          <div className="pane-body" ref={bodyRef}>
            <SectionView id={id} />
          </div>
          <Prompt onGo={go} hint={`${sections.length} sections · ${projects.length} projects`} />
        </section>

        <section className="pane pane-status" aria-label="At a glance">
          <div className="tabbar">
            <div className="tabs">
              <span className="tab is-active">
                <span>
                  <TermIcon /> <span className="tab-label">~/garima</span>
                </span>
              </span>
            </div>
            <PaneActions />
          </div>
          <div className="pane-body">
            <p className="tool-head">
              <span className="tool-dot" aria-hidden="true" />
              <b>status</b>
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
                <dt>based</dt>
                <dd>{intro.based}</dd>
              </div>
              <div>
                <dt>building</dt>
                <dd>{intro.building.join(', ')}</dd>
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
            <div className="tabs">
              <span className="tab is-active">
                <span>
                  <TermIcon /> <span className="tab-label">activity.log</span>
                </span>
              </span>
            </div>
            <PaneActions />
          </div>
          <div className="pane-body">
            <p className="tool-head">
              <span className="tool-dot" aria-hidden="true" />
              <b>Bash</b>
              <span className="dim">(</span>tail activity.log<span className="dim">)</span>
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
