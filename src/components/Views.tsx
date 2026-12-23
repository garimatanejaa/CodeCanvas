import type { ReactNode } from 'react';
import {
  about,
  achievements,
  alsoReceived,
  experience,
  intro,
  links,
  papers,
  projects,
  RESUME_URL,
  stack,
} from '../content';
import type { SectionId } from '../sections';

function Cmd({ children }: { children: ReactNode }) {
  return (
    <p className="cmd">
      <span className="prompt-sym" aria-hidden="true">
        ❯
      </span>{' '}
      {children}
    </p>
  );
}

function Whoami() {
  return (
    <>
      <Cmd>whoami</Cmd>
      <h1 className="out-title">{intro.name.toLowerCase()}</h1>
      <p className="out dim">
        {intro.role.toLowerCase()} · {intro.line}
      </p>
      <Cmd>cat about.md</Cmd>
      {about.paragraphs.map((p) => (
        <p className="out" key={p}>
          {p}
        </p>
      ))}
      <Cmd>cat profile.toml</Cmd>
      <dl className="toml">
        {about.manifest.map(([k, v]) => (
          <div key={k}>
            <dt>{k.toLowerCase().replace(/\s+/g, '_')}</dt>
            <dd>
              = <span className="str">"{v}"</span>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Projects() {
  return (
    <>
      <Cmd>ls -l ~/projects</Cmd>
      <ul className="rows">
        {projects.map((p) => (
          <li key={p.id} className="row">
            <div className="row-head">
              <a className="row-name" href={p.href}>
                {p.name}
              </a>
              <span className="dim">{p.tag}</span>
            </div>
            <p className="out">{p.blurb}</p>
            <a className="row-link" href={p.href}>
              {p.href.replace('https://', '')} ↗
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function Experience() {
  const list = [...experience].reverse();
  return (
    <>
      <Cmd>git log --graph career</Cmd>
      <ol className="log">
        {list.map((r) => (
          <li key={r.place} className={r.now ? 'log-item is-head' : 'log-item'}>
            <p className="log-head">
              <span className="graph" aria-hidden="true">
                *
              </span>{' '}
              <span className="when">{r.when.toLowerCase()}</span>
              {r.now && <span className="ref">(HEAD -&gt; now)</span>} <strong>{r.role}</strong>{' '}
              <span className="dim">@ {r.place}</span>
            </p>
            <p className="out log-body">{r.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

function Achievements() {
  return (
    <>
      <Cmd>cat achievements.log</Cmd>
      <ul className="rows">
        {achievements.map((a) => (
          <li key={a.title} className="row">
            <div className="row-head">
              <span className="tag">{a.badge}</span>
              <strong>{a.title}</strong>
              <span className="dim">{a.when}</span>
            </div>
            <p className="out">{a.text}</p>
          </li>
        ))}
      </ul>
      <p className="out dim">Also: {alsoReceived}</p>
    </>
  );
}

function Research() {
  return (
    <>
      <Cmd>ls ~/papers</Cmd>
      <ul className="rows">
        {papers.map((p) => (
          <li key={p.title} className="row">
            {p.venue && <span className="tag">{p.venue}</span>}
            <a className="row-name paper" href={p.href}>
              {p.title}
            </a>
            <p className="out">{p.text}</p>
            <a className="row-link" href={p.href}>
              read it ↗
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function Stack() {
  const groups: [string, string][] = [
    ['languages', 'lang'],
    ['web', 'web'],
    ['tools', 'tool'],
  ];
  return (
    <>
      <Cmd>cat stack.json</Cmd>
      <pre className="json">
        {'{\n'}
        {groups.map(([label, kind], gi) => (
          <span key={label}>
            {'  '}
            <span className="key">"{label}"</span>: [
            {stack
              .filter((s) => s.kind === kind)
              .map((s, i, arr) => (
                <span key={s.name}>
                  <span className="str">"{s.name}"</span>
                  {i < arr.length - 1 ? ', ' : ''}
                </span>
              ))}
            ]{gi < groups.length - 1 ? ',' : ''}
            {'\n'}
          </span>
        ))}
        {'}'}
      </pre>
    </>
  );
}

function Resume() {
  return (
    <>
      <Cmd>open resume.pdf</Cmd>
      <p className="out">One page: experience at Pronto and Adobe, projects, achievements and skills.</p>
      <div className="actions">
        <a className="btn is-primary" href={RESUME_URL} target="_blank" rel="noreferrer">
          Open résumé
        </a>
        <a className="btn" href={RESUME_URL} download="Garima-Taneja-resume.pdf">
          Download PDF
        </a>
      </div>
    </>
  );
}

function Contact() {
  const rows: [string, string][] = [
    ['github', links.github],
    ['linkedin', links.linkedin],
    ['medium', links.medium],
  ];
  return (
    <>
      <Cmd>cat contact</Cmd>
      <ul className="contact">
        {rows.map(([k, v]) => (
          <li key={k}>
            <span className="key">{k}</span>
            <a href={v}>{v.replace('https://', '').replace('www.', '')} ↗</a>
          </li>
        ))}
      </ul>
      <p className="out dim">The fastest way to reach me is a message on LinkedIn.</p>
    </>
  );
}

export function SectionView({ id }: { id: SectionId }) {
  switch (id) {
    case 'projects':
      return <Projects />;
    case 'experience':
      return <Experience />;
    case 'achievements':
      return <Achievements />;
    case 'research':
      return <Research />;
    case 'stack':
      return <Stack />;
    case 'resume':
      return <Resume />;
    case 'contact':
      return <Contact />;
    default:
      return <Whoami />;
  }
}
