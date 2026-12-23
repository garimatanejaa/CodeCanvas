import { achievements, experience, papers, projects } from './content';

export type SectionId = 'whoami' | 'projects' | 'experience' | 'achievements' | 'research' | 'stack' | 'resume' | 'contact';

export interface Section {
  id: SectionId;
  title: string;
  summary: string;
  path: string;
  /** Count shown as a badge in the sidebar until the section is opened. */
  count?: number;
}

export const sections: Section[] = [
  { id: 'whoami', title: 'whoami', summary: 'Software engineer. Agents, terminal tools, ML.', path: '~' },
  {
    id: 'projects',
    title: 'projects',
    summary: `${projects
      .slice(0, 3)
      .map((p) => p.name)
      .join(', ')} and ${projects.length - 3} more`,
    path: '~/projects',
    count: projects.length,
  },
  { id: 'experience', title: 'experience', summary: 'SDE 1 at Pronto. Before that, Adobe and Codess Cafe.', path: '~/work', count: experience.length },
  { id: 'achievements', title: 'achievements', summary: 'Flipkart GRiD, Ericsson Edge, AWS AI-ML and more', path: '~/achievements', count: achievements.length },
  { id: 'research', title: 'research', summary: 'An IEEE paper on graph-based RAG, and one on zero-knowledge proofs', path: '~/papers', count: papers.length },
  { id: 'stack', title: 'stack', summary: 'Python, Go, TypeScript, Java and friends', path: '~/stack' },
  { id: 'resume', title: 'résumé', summary: 'One page, as a PDF', path: '~/resume.pdf' },
  { id: 'contact', title: 'contact', summary: 'GitHub, LinkedIn, Medium', path: '~/contact' },
];

export const sectionIds = sections.map((s) => s.id);

export function isSection(id: string): id is SectionId {
  return (sectionIds as string[]).includes(id);
}

export function sectionFromHash(hash: string): SectionId {
  const id = hash.replace(/^#\/?/, '').toLowerCase();
  return isSection(id) ? id : 'whoami';
}
