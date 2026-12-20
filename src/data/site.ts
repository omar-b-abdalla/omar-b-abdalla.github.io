/**
 * Everything on the site that is about Omar rather than about the notes.
 * Edit this file to change the home page, the work list or the CV page.
 */

export const person = {
  name: 'Omar Abdalla',
  role: 'MS/PhD student · Computer Science · KAUST',
  intro:
    'I am in the Bayesian Deep Learning group at KAUST. Before that, Software Engineering at KFUPM. This site holds my work and the notes I write as I learn.',
  email: 'omar.bahaeldin.abdalla@gmail.com',
  github: 'https://github.com/Drob99',
  linkedin: 'https://www.linkedin.com/in/omar-b-abdalla',
  devnotes: 'https://github.com/Drob99/devnotes',
};

export interface Project {
  title: string;
  kind: string;
  summary: string;
  link?: string;
  selected?: boolean;
}

/** In display order. `selected` ones appear on the home page. */
export const projects: Project[] = [
  { title: 'PQN agent for Super Mario Bros', kind: 'Course project', selected: true, link: 'https://github.com/Drob99/pqn-mario',
    summary: 'Led a team of five comparing a PQN agent with a Double DQN baseline: 33 training runs on the KAUST Ibex cluster, with a LayerNorm ablation and a held-out evaluation.' },
  { title: 'Nearest-neighbor index benchmark', kind: 'Course project', selected: true,
    summary: 'LSH, IVF, PQ and HNSW compared on recall against throughput, with fixed seeds, warm-up passes and a tie-aware ground truth.' },
  { title: 'K-Shell', kind: 'Course project', selected: true, link: 'https://github.com/Drob99/k-shell',
    summary: 'A Unix shell in C11: built-ins, fork/exec, history, signals, and an inspection mode for per-process CPU, memory and I/O, covered by 32 unit tests.' },
  { title: 'SkyLink', kind: 'Senior project', selected: true,
    summary: 'A Raspberry Pi 5 companion computer that streams a drone’s MAVLink telemetry to a cloud dashboard.' },
  { title: 'ChartWise', kind: 'KAUST AI Summer School, 3rd place of 50+',
    summary: 'A multimodal retrieval system that answers questions over text, images and databases.' },
  { title: 'Arabic bank check recognition', kind: 'Course project',
    summary: 'YOLOv8 detection, a CRNN with CTC decoding, and fuzzy phrase reconstruction.' },
  { title: 'Hash and MAC pitfalls', kind: 'Course project',
    summary: 'A length-extension forgery on hash-based MACs and the HMAC defense, checked against NIST and RFC test vectors.' },
  { title: 'Tazkyah', kind: 'Course project', link: 'https://github.com/Drob99/tazkyah',
    summary: 'A bilingual course platform with student, instructor and admin roles, built with React and MongoDB in a team of three.' },
  { title: 'Saudi Railway System', kind: 'Course project', link: 'https://github.com/Drob99/saudi-railway-system',
    summary: 'A full-stack train booking system: schedules, seats, waitlists and staff, on React, Express and PostgreSQL.' },
];

export const education = [
  { place: 'King Abdullah University of Science and Technology (KAUST)', when: 'Aug 2026 – present',
    what: 'M.S./Ph.D. in Computer Science, Bayesian Deep Learning group, advised by Prof. Maurizio Filippone' },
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
