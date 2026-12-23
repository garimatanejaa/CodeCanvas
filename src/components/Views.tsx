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

function Tool({ name, arg, note, children }: { name: string; arg: string; note?: string; children: ReactNode }) {
  return (
    <section className="tool">
      <p className="tool-head">
        <span className="tool-dot" aria-hidden="true" />
        <b>{name}</b>
        <span className="dim">(</span>
        {arg}
        <span className="dim">)</span>
      </p>
      <div className="tool-out">
        <span className="elbow" aria-hidden="true">
          ⎿
        </span>
        <div className="tool-body">
          {note && <p className="note">{note}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

function Whoami() {
  return (
    <>
      <header className="hello">
        <h1>{intro.name}</h1>
        <p>
          {intro.role} · {intro.line}
        </p>
      </header>
      <Tool name="Read" arg="about.md" note={`${about.paragraphs.length} paragraphs`}>
        {about.paragraphs.map((p) => (
          <p className="out" key={p}>
            {p}
          </p>
        ))}
      </Tool>
      <Tool name="Read" arg="profile.toml">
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
      </Tool>
    </>
  );
}

function Projects() {
  return (
    <>
      <Tool name="Bash" arg="ls ~/projects" note={`${projects.length} projects`}>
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
      </Tool>
    </>
  );
}

function Experience() {
  const list = [...experience].reverse();
  return (
    <>
      <Tool name="Bash" arg="git log --graph career" note={`${experience.length} commits`}>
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
      </Tool>
    </>
  );
}

function Achievements() {
  return (
    <>
      <Tool name="Read" arg="achievements.log" note={`${achievements.length} entries`}>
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
      </Tool>
    </>
  );
}

function Research() {
  return (
    <>
      <Tool name="Read" arg="~/papers" note={`${papers.length} papers`}>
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
      </Tool>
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
      <Tool name="Read" arg="stack.json">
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
      </Tool>
    </>
  );
}

function Resume() {
  return (
    <>
      <Tool name="Bash" arg="open resume.pdf">
      <p className="out">One page: experience at Pronto and Adobe, projects, achievements and skills.</p>
      <div className="actions">
        <a className="btn is-primary" href={RESUME_URL} target="_blank" rel="noreferrer">
          Open résumé
        </a>
        <a className="btn" href={RESUME_URL} download="Garima-Taneja-resume.pdf">
          Download PDF
        </a>
      </div>
      </Tool>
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
      <Tool name="Read" arg="contact">
      <ul className="contact">
        {rows.map(([k, v]) => (
          <li key={k}>
            <span className="key">{k}</span>
            <a href={v}>{v.replace('https://', '').replace('www.', '')} ↗</a>
          </li>
        ))}
      </ul>
      <p className="out dim">The fastest way to reach me is a message on LinkedIn.</p>
      </Tool>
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
