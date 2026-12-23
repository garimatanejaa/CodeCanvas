// Every word and fact on the site lives here. Edit this file to update the site.

export const RESUME_URL = '/resume.pdf'; // swap the file in /public to update the résumé

export const links = {
  github: 'https://github.com/garimatanejaa',
  linkedin: 'https://www.linkedin.com/in/garima-taneja',
  medium: 'https://medium.com/@garimacodes',
};

export interface Project {
  id: string;
  name: string;
  tag: string;
  blurb: string;
  href: string;
}

export const projects: Project[] = [
  {
    id: 'keel',
    name: 'Keel',
    tag: 'CLI · Agent SDK · Claude Code plugin',
    blurb: 'PRD in, reviewed pull request out. It asks what is unclear, plans the change, builds it and reviews it.',
    href: 'https://github.com/garimatanejaa/keel',
  },
  {
    id: 'namma',
    name: 'Namma Anna',
    tag: 'Go · React · RL',
    blurb: 'A ride marketplace simulated over all 243 Bengaluru wards, with a lab for testing pricing policies.',
    href: 'https://github.com/garimatanejaa/Namma-Anna',
  },
  {
    id: 'pocket',
    name: 'pocket-box',
    tag: 'npm · Homebrew · terminal',
    blurb: 'Tiny Nokia-style games and pets in a terminal pane. Your game pauses when an agent needs you.',
    href: 'https://github.com/garimatanejaa/pocket-box',
  },
  {
    id: 'plumb',
    name: 'plumb',
    tag: 'Go · one static binary',
    blurb: 'Notes that know when they are stale. It re-checks what CLAUDE.md claims against the code.',
    href: 'https://github.com/garimatanejaa/plumb',
  },
  {
    id: 'quell',
    name: 'quell',
    tag: 'Logs · for people and agents',
    blurb: 'Turns noisy logs into a short list of patterns. 1,804 lines become 10.',
    href: 'https://github.com/garimatanejaa/quell',
  },
  {
    id: 'owlery',
    name: 'owlery',
    tag: 'Claude Code · Codex',
    blurb: 'News headlines at the bottom of your coding agent, to read while it works.',
    href: 'https://github.com/garimatanejaa/owlery',
  },
  {
    id: 'doot',
    name: 'doot',
    tag: 'Go · A2A protocol',
    blurb: "Ask my colleague's agent, not my colleague. The owner decides what gets shared.",
    href: 'https://github.com/garimatanejaa/doot',
  },
];

export const about = {
  paragraphs: [
    "I'm Garima, a software engineer from Noida who builds agents, terminal tools and the occasional ML experiment. I like small, sharp tools that make big systems easier to trust.",
    "Off the keyboard I'm usually out with friends, deep in a book, or in bed with a movie I've already seen twice. I get along with pretty much everyone.",
    "I love travelling and exploring new places, and I'll play table tennis with anyone who finds a table.",
  ],
  manifest: [
    ['Based in', 'Noida, India'],
    ['Right now', 'SDE 1 at Pronto'],
    ['Studied', 'B.Tech, Computer Science, Amity University'],
    ['Builds', 'Agents, CLIs, ML and RL experiments'],
    ['Reading', 'Always something, fantasy most of all'],
    ['Loves', 'Travelling and exploring'],
    ['Weekends', 'Friends, movies, or making something'],
    ['Humour', 'Silly'],
  ] as [string, string][],
};

export interface Role {
  when: string;
  place: string;
  role: string;
  text: string;
  now?: boolean;
}

export const experience: Role[] = [
  {
    when: 'Jan to May 2025',
    place: 'Codess Cafe',
    role: 'ML Cohort Lead',
    text: "Started the community's first ML cohort for women in STEM and mentored 100+ students through live sessions and projects.",
  },
  {
    when: 'May to Jul 2025',
    place: 'Adobe',
    role: 'Summer Intern, Automation',
    text: 'Built a semantic search pipeline with NLP and FAISS that cut manual analysis time by over 95%, plus a coverage dashboard for 20+ managers.',
  },
  {
    when: 'Now',
    place: 'Pronto',
    role: 'SDE 1',
    text: 'Shipping at Pronto by day, and building agents and terminal tools like Keel and pocket-box after hours.',
    now: true,
  },
];

export interface Achievement {
  badge: string;
  title: string;
  text: string;
  when: string;
}

export const achievements: Achievement[] = [
  { badge: 'Semi-final', title: 'Flipkart GRiD 7.0', text: "Semifinalist in Flipkart's national tech competition.", when: 'Jul 2025' },
  { badge: 'Top 500', title: 'Ericsson Edge Scholar', text: 'Picked from 25,000+ applicants for a computer science mentorship cohort.', when: 'Nov 2024' },
  { badge: 'Top 1,000', title: 'AWS AI-ML Scholar', text: 'A $1,000 scholarship for the Udacity AI-ML Nanodegree, awarded globally.', when: 'Jun 2024' },
  { badge: 'Top 5%', title: 'Google Girl Hackathon', text: 'Qualified a national challenge of 27,000+ people for Google-led workshops.', when: 'Jun 2023' },
  { badge: 'Top 5%', title: 'IIT Kharagpur, Cloud Computing', text: 'Scored 85% in an NPTEL course taken by 18,000+ students.', when: 'Nov 2024' },
  { badge: '50% off', title: 'Amity Merit Scholarship', text: 'Half my tuition waived for academic merit.', when: '2022 to 2024' },
  { badge: '100%', title: 'IBM Quantum Scholar', text: 'A full scholarship for a foundational course in quantum computing.', when: 'Sep 2022' },
  { badge: '1st place', title: 'CSIR-CCMB paper contest', text: 'First place in a Government of India research paper contest.', when: 'Jan 2021' },
];

export const alsoReceived =
  'Women Who Code and Linux Foundation Scholar (Dec 2022) and the AWS Gen AI Scholarship (May 2024).';

export interface Paper {
  venue?: string;
  title: string;
  href: string;
  text: string;
}

export const papers: Paper[] = [
  {
    venue: 'IEEE · International Conference',
    title: 'A Graph-Enhanced Retrieval-Augmented Approach for Women Healthcare Conversational Assistant',
    href: 'https://ieeexplore.ieee.org/document/11564961',
    text: "A women's healthcare assistant that pulls connected facts from a knowledge graph, so its answers stay relevant and easy to explain. Written with Aarushi Agarwal, Rudra Mukherjee and Renuka Arora.",
  },
  {
    title: 'The Mathematics Behind Secure Data Exchange Platforms Using Zero-Knowledge Proofs and Quantum Cryptography',
    href: 'https://drive.google.com/file/d/1J08QMbJDqFdr3kDWiz8onQ1IuGMvJxcP/view',
    text: 'How zero-knowledge proofs and quantum cryptography could work together in a high-security data exchange platform, starting from the basics of both.',
  },
];

export const stack: { name: string; kind: 'lang' | 'web' | 'tool' }[] = [
  ...['Python', 'Go', 'TypeScript', 'Java', 'C++', 'SQL'].map((name) => ({ name, kind: 'lang' as const })),
  ...['React', 'Node.js', 'Next.js', 'Flask'].map((name) => ({ name, kind: 'web' as const })),
  ...['Claude Agent SDK', 'Streamlit', 'FAISS', 'scikit-learn', 'Qiskit', 'MongoDB', 'MySQL', 'Git', 'Figma'].map((name) => ({
    name,
    kind: 'tool' as const,
  })),
];

export const intro = {
  name: 'Garima Taneja',
  role: 'Software engineer',
  line: 'SDE 1 at Pronto. I build agents, terminal tools and the occasional ML experiment.',
  based: 'Noida, India',
  building: ['Keel', 'pocket-box', 'plumb'],
};

/** The short timeline in the activity pane, newest first. */
export const activity: [when: string, what: string][] = [
  ['now', 'SDE 1 at Pronto'],
  ['Jul 2025', 'Flipkart GRiD 7.0 semifinalist'],
  ['May 2025', 'Summer intern at Adobe'],
  ['Jan 2025', 'ML cohort lead at Codess Cafe'],
  ['Nov 2024', 'Ericsson Edge Scholar'],
  ['Jun 2024', 'AWS AI-ML Scholar'],
];
