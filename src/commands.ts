import { links, projects, RESUME_URL } from './content';
import { isSection, sectionIds, type SectionId } from './sections';

export type CommandResult =
  | { kind: 'go'; section: SectionId }
  | { kind: 'open'; url: string; label: string }
  | { kind: 'print'; lines: string[] }
  | { kind: 'clear' }
  | { kind: 'none' };

const aliases: Record<string, SectionId> = {
  about: 'whoami',
  me: 'whoami',
  work: 'experience',
  jobs: 'experience',
  awards: 'achievements',
  papers: 'research',
  skills: 'stack',
  cv: 'resume',
  'résumé': 'resume',
  'resume.pdf': 'resume',
};

function toSection(word: string): SectionId | null {
  const w = word.toLowerCase().replace(/^~\/?/, '').replace(/\/$/, '');
  if (!w) return 'whoami';
  if (isSection(w)) return w;
  return aliases[w] ?? null;
}

export const helpLines = [
  'ls                 list everything here',
  'cd <name>          open a section, e.g. cd projects',
  'open <project>     open a project on GitHub, e.g. open keel',
  'resume             open the résumé',
  'github | linkedin  open a profile',
  'clear              clear this output',
];

export function runCommand(input: string): CommandResult {
  const [cmd = '', ...rest] = input.trim().split(/\s+/);
  const arg = rest.join(' ');
  const c = cmd.toLowerCase();
  if (!c) return { kind: 'none' };

  if (c === 'help' || c === '?') return { kind: 'print', lines: helpLines };
  if (c === 'clear') return { kind: 'clear' };
  if (c === 'ls') return { kind: 'print', lines: [sectionIds.join('  '), projects.map((p) => p.name).join('  ')] };
  if (c === 'pwd') return { kind: 'print', lines: ['/home/garima'] };
  if (c === 'whoami') return { kind: 'go', section: 'whoami' };
  if (c === 'resume' || c === 'cv') return { kind: 'open', url: RESUME_URL, label: 'résumé' };
  if (c === 'github' || c === 'linkedin' || c === 'medium') return { kind: 'open', url: links[c], label: c };
  if (c === 'sudo') return { kind: 'print', lines: ['nice try.'] };

  if (c === 'cd' || c === 'cat') {
    const s = toSection(arg);
    if (s) return { kind: 'go', section: s };
    return { kind: 'print', lines: [`${c}: no such section: ${arg}. Try ls.`] };
  }

  if (c === 'open') {
    const p = projects.find((x) => x.id === arg.toLowerCase() || x.name.toLowerCase() === arg.toLowerCase());
    if (p) return { kind: 'open', url: p.href, label: p.name };
    const s = toSection(arg);
    if (s === 'resume') return { kind: 'open', url: RESUME_URL, label: 'résumé' };
    if (s) return { kind: 'go', section: s };
    return { kind: 'print', lines: [`open: nothing called ${arg}. Try ls.`] };
  }

  const s = toSection(c);
  if (s) return { kind: 'go', section: s };
  return { kind: 'print', lines: [`command not found: ${cmd}. Type help to see what works.`] };
}
