export interface SocialLinks {
  email: string;
  /** Leave empty to hide from the UI until a real profile URL is configured. */
  github: string;
  /** Leave empty to hide from the UI until a real profile URL is configured. */
  linkedin: string;
  /** Leave empty to hide from the UI until a real profile URL is configured. */
  facebook: string;
  /** Leave empty to hide from the UI until a real profile URL is configured. */
  instagram: string;
}

export interface PortraitConfig {
  /** Path under public/, e.g. "/images/profile/portrait.jpg". Leave empty until photo is added. */
  src: string;
  alt: string;
  caption: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  location: string;
  /** Optional editable note (e.g. current semester or coursework focus). */
  note?: string;
}

export const profile = {
  name: 'Farhan Zaman Aurko',
  wordmark: 'FARHAN ZAMAN AURKO',
  roleLine: 'CSE Undergraduate · Software Developer · Systems & Backend Enthusiast',
  status: 'Currently learning and building.',
  heroHeadline: [
    'Building systems.',
    'Exploring technology.',
    'Solving problems.',
  ],
  heroSummary:
    "I'm a Computer Science and Engineering undergraduate at Gopalganj Science and Technology University, interested in systems programming, backend engineering, and the fundamentals behind the software we use. I enjoy building practical projects, solving problems, and continuously exploring how technology works.",
  portrait: {
    src: '/images/profile/portrait.jpg',
    alt: 'Portrait of Farhan Zaman Aurko',
    caption: 'GSTU · CSE · Bangladesh',
  } satisfies PortraitConfig,
  aboutParagraphs: [
    "I'm currently pursuing a B.Sc. in Computer Science and Engineering at Gopalganj Science and Technology University. My interests lie in understanding how software works beneath the surface and using that understanding to build useful applications.",
    'I work with programming languages and tools across systems, backend, and web development. I am particularly interested in low-level programming, memory management, Linux, backend architecture, and cybersecurity fundamentals.',
    'Outside individual projects, I enjoy learning computer science concepts, practicing data structures and algorithms, and collaborating with teams to turn ideas into working products.',
  ],
  education: {
    institution: 'Gopalganj Science and Technology University',
    degree: 'Bachelor of Science in Computer Science & Engineering',
    period: '2025 — Present',
    location: 'Bangladesh',
  } satisfies EducationEntry,
  contact: {
    heading: 'Have an idea or want to connect?',
    summary:
      "I'm always interested in connecting with people who enjoy building, learning, and exploring technology.",
  },
  social: {
    email: 'farhandaddy948@gmail.com',
    github: 'https://github.com/farhandaddy948-arch',
    linkedin: 'https://www.linkedin.com/in/farhanzamanaurko',
    facebook: 'https://www.facebook.com/farhanzaman.aurko.5',
    instagram: '',
  } satisfies SocialLinks,
} as const;
