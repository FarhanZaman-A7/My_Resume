export interface AchievementEntry {
  title: string;
  type: 'Award' | 'Finalist' | 'Ongoing Practice';
  description: string;
  /** Optional editable date/year; omitted when unknown. */
  date?: string;
}

export const achievements: AchievementEntry[] = [
  {
    title: '1st Runners-Up — PSTU National AI Hackathon',
    type: 'Award',
    description:
      'Product Building Track — recognized for designing and building a practical product prototype under hackathon constraints.',
  },
  {
    title: 'CSE Fest Hackathon — Participant / Finalist',
    type: 'Finalist',
    description:
      'Presented scalable socio-technical solutions developed collaboratively with a team.',
  },
  {
    title: 'Competitive Programming',
    type: 'Ongoing Practice',
    description:
      'Regular algorithmic problem-solving practice in C and C++ on Codeforces and Beecrowd.',
  },
];
