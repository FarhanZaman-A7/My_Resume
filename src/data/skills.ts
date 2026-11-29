export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming languages',
    items: ['C', 'C++', 'Python', 'Java', 'SQL', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks and libraries',
    items: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion'],
  },
  {
    category: 'Backend and systems',
    items: [
      'RESTful APIs',
      'Node.js',
      'PostgreSQL',
      'SQLite',
      'Systems programming',
      'Memory management',
    ],
  },
  {
    category: 'Developer tools',
    items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Bash', 'GCC/Clang', 'Makefiles'],
  },
  {
    category: 'Computer science foundations',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Design',
      'Discrete Mathematics',
      'Database Systems',
    ],
  },
];
