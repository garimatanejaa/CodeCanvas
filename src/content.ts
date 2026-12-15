// Every word and fact on the site lives here. Edit this file to update the site.

export const RESUME_URL = '/resume.pdf'; // swap the file in /public to update the résumé

export const links = {
  github: 'https://github.com/garimatanejaa',
  linkedin: 'https://www.linkedin.com/in/garima-taneja',
  medium: 'https://medium.com/@garimacodes',
};

export type Cell = [row: number, col: number];

export interface Ship {
  id: string;
  name: string;
  cells: Cell[];
  tag: string;
  blurb: string;
  href: string;
}

export interface LifeBit {
  id: string;
  r: number;
  c: number;
  title: string;
  body: string;
}

export const ships: Ship[] = [
  {
    id: 'keel',
    name: 'Keel',
    cells: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]],
    tag: 'CLI · Agent SDK · Claude Code plugin',
    blurb: 'PRD in, reviewed pull request out. It asks what is unclear, plans the change, builds it and reviews it.',
    href: 'https://github.com/garimatanejaa/keel',
  },
  {
    id: 'namma',
    name: 'Namma Anna',
    cells: [[2, 8], [3, 8], [4, 8], [5, 8]],
    tag: 'Go · React · RL',
    blurb: 'A ride marketplace simulated over all 243 Bengaluru wards, with a lab for testing pricing policies.',
    href: 'https://github.com/garimatanejaa/Namma-Anna',
  },
  {
    id: 'pocket',
    name: 'pocket-box',
    cells: [[7, 0], [7, 1], [7, 2]],
    tag: 'npm · Homebrew · terminal',
    blurb: 'Tiny Nokia-style games and pets in a terminal pane. Your game pauses when an agent needs you.',
    href: 'https://github.com/garimatanejaa/pocket-box',
  },
  {
    id: 'plumb',
    name: 'plumb',
    cells: [[5, 4], [6, 4], [7, 4]],
    tag: 'Go · one static binary',
    blurb: 'Notes that know when they are stale. It re-checks what CLAUDE.md claims against the code.',
    href: 'https://github.com/garimatanejaa/plumb',
  },
  {
    id: 'quell',
    name: 'quell',
    cells: [[3, 1], [4, 1]],
    tag: 'Logs · for people and agents',
    blurb: 'Turns noisy logs into a short list of patterns. 1,804 lines become 10.',
    href: 'https://github.com/garimatanejaa/quell',
  },
  {
    id: 'owlery',
    name: 'owlery',
    cells: [[9, 6], [9, 7]],
    tag: 'Claude Code · Codex',
    blurb: 'News headlines at the bottom of your coding agent, to read while it works.',
    href: 'https://github.com/garimatanejaa/owlery',
  },
  {
    id: 'doot',
    name: 'doot',
    cells: [[0, 8], [0, 9]],
    tag: 'Go · A2A protocol',
    blurb: "Ask my colleague's agent, not my colleague. The owner decides what gets shared.",
    href: 'https://github.com/garimatanejaa/doot',
  },
];

export const lifeBits: LifeBit[] = [
  { id: 'game', r: 0, c: 3, title: 'Sea battle fan', body: "Fun fact: sea battle is my favourite game. Yes, you're playing it right now." },
  { id: 'reading', r: 2, c: 6, title: 'Always reading', body: "There's always a book on the go. Ask me what I'm reading this week." },
  { id: 'travel', r: 6, c: 6, title: 'Travelling', body: "Give me a new place to explore and I'm already packing. Hills, deserts, big cities, all of it." },
  { id: 'tt', r: 8, c: 3, title: 'Table tennis', body: "I'll play anyone, anywhere there's a table. Bragging rights are part of the game." },
  { id: 'friends', r: 6, c: 9, title: 'Weekend plan A', body: "Out with friends. I get along with pretty much everyone, so you bring snacks and I'll bring people." },
  { id: 'movie', r: 9, c: 1, title: 'Weekend plan B', body: 'Bed, blanket, one movie. Fine, three movies. Zero regrets.' },
  { id: 'making', r: 8, c: 8, title: 'Weekend plan C', body: 'Making something cool, usually a small tool. A few of them are the ships on this board.' },
];

export const missJokes = [
  'Splash. Just water.',
  'Miss! The fish say hi.',
  'Plop. Nothing but sea.',
  'Missed, but nice confidence.',
  'Water. Very wet water.',
  'Nope. Try a bolder move.',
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
    ['Humour', "Silly. You've noticed."],
  ] as [string, string][],
};

export interface Port {
  when: string;
  place: string;
  role: string;
  text: string;
  now?: boolean;
}

export const ports: Port[] = [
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

export interface Medal {
  coin: string;
  title: string;
  text: string;
  when: string;
}

export const medals: Medal[] = [
  { coin: 'Semi-final', title: 'Flipkart GRiD 7.0', text: "Semifinalist in Flipkart's national tech competition.", when: 'Jul 2025' },
  { coin: 'Top 500', title: 'Ericsson Edge Scholar', text: 'Picked from 25,000+ applicants for a computer science mentorship cohort.', when: 'Nov 2024' },
  { coin: 'Top 1,000', title: 'AWS AI-ML Scholar', text: 'A $1,000 scholarship for the Udacity AI-ML Nanodegree, awarded globally.', when: 'Jun 2024' },
  { coin: 'Top 5%', title: 'Google Girl Hackathon', text: 'Qualified a national challenge of 27,000+ people for Google-led workshops.', when: 'Jun 2023' },
  { coin: 'Top 5%', title: 'IIT Kharagpur, Cloud Computing', text: 'Scored 85% in an NPTEL course taken by 18,000+ students.', when: 'Nov 2024' },
  { coin: '50% off', title: 'Amity Merit Scholarship', text: 'Half my tuition waived for academic merit.', when: '2022 to 2024' },
  { coin: '100%', title: 'IBM Quantum Scholar', text: 'A full scholarship for a foundational course in quantum computing.', when: 'Sep 2022' },
  { coin: '1st place', title: 'CSIR-CCMB paper contest', text: 'First place in a Government of India research paper contest.', when: 'Jan 2021' },
];

export const alsoInChest =
  'Women Who Code and Linux Foundation Scholar (Dec 2022) and the AWS Gen AI Scholarship (May 2024).';

export interface Paper {
  venue?: string;
  title: string;
  href: string;
  text: string;
  note: 'white' | 'yellow';
}

export const papers: Paper[] = [
  {
    venue: 'IEEE · International Conference',
    title: 'A Graph-Enhanced Retrieval-Augmented Approach for Women Healthcare Conversational Assistant',
    href: 'https://ieeexplore.ieee.org/document/11564961',
    text: "A women's healthcare assistant that pulls connected facts from a knowledge graph, so its answers stay relevant and easy to explain. Written with Aarushi Agarwal, Rudra Mukherjee and Renuka Arora.",
    note: 'white',
  },
  {
    title: 'The Mathematics Behind Secure Data Exchange Platforms Using Zero-Knowledge Proofs and Quantum Cryptography',
    href: 'https://drive.google.com/file/d/1J08QMbJDqFdr3kDWiz8onQ1IuGMvJxcP/view',
    text: 'How zero-knowledge proofs and quantum cryptography could work together in a high-security data exchange platform, starting from the basics of both.',
    note: 'yellow',
  },
];

export const cargo: { name: string; kind: 'lang' | 'web' | 'tool' }[] = [
  ...['Python', 'Go', 'TypeScript', 'Java', 'C++', 'SQL'].map((name) => ({ name, kind: 'lang' as const })),
  ...['React', 'Node.js', 'Next.js', 'Flask'].map((name) => ({ name, kind: 'web' as const })),
  ...['Claude Agent SDK', 'Streamlit', 'FAISS', 'scikit-learn', 'Qiskit', 'MongoDB', 'MySQL', 'Git', 'Figma'].map((name) => ({
    name,
    kind: 'tool' as const,
  })),
];

export const offTheWater =
  'always reading something, planning the next trip, out with friends or in bed with a movie, and usually making some small tool.';

export const shipHints = [
  'poke the ship',
  'hey!',
  'ok, that tickles',
  'she floats, I promise',
  'man overboard? no, all good',
  'stop rocking the boat',
];

export const bottleNotes = [
  'Ahoy. This bottle mostly exists to make you click it.',
  'If found, please return to Garima. Reward: one table tennis match.',
  'Hot tip: B2 is a great square. Or it is not. I am a bottle.',
  'You clicked a bottle. Bold move. I respect that.',
  'The message just says: bring snacks.',
  'This bottle has been at sea since the last deploy.',
  'Psst, the other two bottles are lying. Except about the snacks.',
  'Still here? Go sink a ship, the fleet is waiting.',
];
