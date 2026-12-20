/**
 * Everything on the site that is about Omar rather than about the notes.
 * Edit this file to change the home page, the work list or the CV page.
 */

export const person = {
  name: 'Omar Abdalla',
  role: 'MS student · Computer Science · KAUST',
  intro:
    'I am still figuring out which part of machine learning I want to research. Meanwhile, this is where I keep my projects, the notes I write while studying, and two puzzles for when you need a break.',
  /** The About section of the home page, one string per paragraph. */
  about: [
    'I started my MS at KAUST in Fall 2026, in Prof. Maurizio Filippone’s Bayesian Deep Learning group. I have not picked a research topic yet. Right now I am taking courses and reading across machine learning, mostly probability, statistics and reinforcement learning, to find out which problems I actually want to work on.',
    'Before that I studied Software Engineering at KFUPM with a concentration in AI and machine learning, and graduated in 2026 with a 4.0 GPA and the President’s Medal, the university’s highest student honor. I learn a lot by building things. Some of them: a Unix shell in C, a companion computer for a drone, a benchmark of nearest-neighbor indexes, and a reinforcement-learning agent for Super Mario Bros, where I led a team of five and we trained on KAUST’s Ibex cluster. I also interned at NEARMOTION in Riyadh, working on navigation for the Riyadh Airports project.',
    'I understand things better when I write them down. The notes on this site started as my own course notes, and I rewrote them so someone else can follow them too. For four years at KFUPM I was also a peer tutor and grader, mostly for calculus and computer science courses. Explaining an idea to another student was usually how I found out whether I really understood it.',
    'Outside of studying I train Kyokushin karate, where I hold a black belt and took 3rd place at the World Youth Championship in Tokyo. I also play chess, and I was on the KFUPM team that won the Saudi university team championship two years in a row. If you want to talk about any of this, or about a chess position, email me.',
  ],
  email: 'omar.bahaeldin.abdalla@gmail.com',
  github: 'https://github.com/omar-b-abdalla',
  linkedin: 'https://www.linkedin.com/in/omar-b-abdalla',
  devnotes: 'https://github.com/omar-b-abdalla/devnotes',
};

export interface Project {
  /** The project's page: /projects/<slug>/. */
  slug: string;
  title: string;
  kind: string;
  summary: string;
  link?: string;
  selected?: boolean;
}

/** In display order. `selected` ones appear on the home page. */
export const projects: Project[] = [
  { slug: 'pqn-mario', title: 'PQN agent for Super Mario Bros', kind: 'Course project', selected: true, link: 'https://github.com/omar-b-abdalla/pqn-mario',
    summary: 'Led a team of five comparing a PQN agent with a Double DQN baseline: 33 training runs on the KAUST Ibex cluster, with a LayerNorm ablation and a held-out evaluation.' },
  { slug: 'ann-benchmark', title: 'Nearest-neighbor index benchmark', kind: 'Course project', selected: true, link: 'https://github.com/omar-b-abdalla/ann-benchmark',
    summary: 'LSH, IVF, PQ and HNSW compared on recall against throughput, with fixed seeds, warm-up passes and a tie-aware ground truth.' },
  { slug: 'k-shell', title: 'K-Shell', kind: 'Course project', selected: true, link: 'https://github.com/omar-b-abdalla/k-shell',
    summary: 'A Unix shell in C11: built-ins, fork/exec, history, signals, and an inspection mode for per-process CPU, memory and I/O, covered by 32 unit tests.' },
  { slug: 'skylink', title: 'SkyLink', kind: 'Senior project', selected: true, link: 'https://github.com/omar-b-abdalla/skylink',
    summary: 'A Raspberry Pi 5 companion computer that streams a drone’s MAVLink telemetry to a cloud dashboard.' },
  { slug: 'chartwise', title: 'ChartWise', kind: 'KAUST AI Summer School, 3rd place of 50+', link: 'https://github.com/omar-b-abdalla/ChartWise',
    summary: 'A multimodal retrieval system that answers questions over documents, charts, websites and databases, in a team of four.' },
  { slug: 'arabic-bank-check', title: 'Arabic bank check recognition', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/arabic-bank-check',
    summary: 'YOLOv8 detection, a CRNN with CTC decoding, and fuzzy phrase reconstruction.' },
  { slug: 'hash-mac-pitfalls', title: 'Hash and MAC pitfalls', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/hash-mac-pitfalls',
    summary: 'A length-extension forgery on hash-based MACs and the HMAC defense, checked against NIST and RFC test vectors.' },
  { slug: 'zero-shot-object-insertion', title: 'Zero-shot object insertion', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/anydoor-object-insertion',
    summary: 'A diagnostic study of AnyDoor on a 100-case stress benchmark: a mask-erosion step that leaves 22 of the 100 cases out of reach of any high-frequency fix, and two targeted interventions, in a team of three.' },
  { slug: 'sign-language-recognition', title: 'Saudi Sign Language recognition', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/sign-language-recognition',
    summary: 'Sentence recognition from pose keypoints on the Isharah dataset: a pose-to-text model with GPT-2, and padding-mask fixes to a transformer baseline.' },
  { slug: 'bzip2-fuzzing', title: 'Fuzzing bzip2', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/bzip2-fuzzing',
    summary: 'AFL++ campaigns of 24+ hours on compression and decompression, reaching 66% line coverage, with coverage mapped back onto control-flow graphs.' },
  { slug: 'kaggle-imbalanced-classification', title: 'Imbalanced classification on Kaggle', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/kaggle-imbalanced-classification',
    summary: 'Nine model families with tuned thresholds, stacking and blending for minority-class F1, plus an active-learning study.' },
  { slug: 'tazkyah', title: 'Tazkyah', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/tazkyah',
    summary: 'A bilingual course platform with student, instructor and admin roles, built with React and MongoDB in a team of three.' },
  { slug: 'saudi-railway-system', title: 'Saudi Railway System', kind: 'Course project', link: 'https://github.com/omar-b-abdalla/saudi-railway-system',
    summary: 'A full-stack train booking system: schedules, seats, waitlists and staff, on React, Express and PostgreSQL.' },
];

export const education = [
  { place: 'King Abdullah University of Science and Technology (KAUST)', when: 'Aug 2026 – present',
    what: 'M.S. in Computer Science (M.S./Ph.D. program), Bayesian Deep Learning group, advised by Prof. Maurizio Filippone' },
  { place: 'King Fahd University of Petroleum and Minerals (KFUPM)', when: 'May 2026',
    what: 'B.S. in Software Engineering, GPA 4.0/4.0, with a concentration in AI and Machine Learning' },
  { place: 'KAUST Academy AI Summer School', when: 'Jul – Aug 2024', what: 'Selected from 3,000+ applicants' },
];

export const experience = [
  { place: 'NEARMOTION, Riyadh', when: 'Jun – Aug 2025', what: 'Software engineering intern: navigation and path playback for the Riyadh Airports project, and a refactor of a 3,000-line codebase into 30+ modules.' },
  { place: 'KFUPM', when: 'Sep 2022 – May 2026', what: 'Peer assistant and grader: tutoring Calculus, grading OOP, Data Structures and Networks.' },
];

export const honors = [
  'KFUPM President’s Medal, the university’s highest student honor, for a 4.0 GPA throughout the degree.',
  'Calculus Award in Calculus I, II and III, and the combined award (top 5 of 500+).',
  'KFUPM chess team: 1st place in the Saudi university team championship, two years in a row.',
  'Kyokushin karate: 3rd place at the World Youth Championship in Tokyo. Black belt.',
];
