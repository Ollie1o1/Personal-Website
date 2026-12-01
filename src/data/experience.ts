// Source: the software and finance resumes of 2026-11-30 (Experience + Education sections).
export interface Role {
  when: string;
  title: string;
  org?: string;
  detail: string;
}

export const experience: Role[] = [
  {
    when: 'May 2024 — Present',
    title: 'Freelance Web Developer',
    detail:
      'Build and maintain websites for small-business clients with React and Node.js/Express, from scoping through deployment and post-launch support.',
  },
  {
    when: '2023 — Oct 2026',
    title: 'Sales Representative',
    org: 'Desjardins',
    detail: 'Consulted with clients daily, diagnosing their needs and explaining financial products and trade-offs clearly, and managed a personal book of client relationships.',
  },
  {
    when: '2023 — Jun 2025',
    title: 'Event Marketing Intern',
    org: 'Desjardins',
    detail: 'Coordinated cross-team logistics and one-on-one client consultations across concurrent events.',
  },
];

export const education = {
  school: 'University of Guelph',
  degree: 'Bachelor of Computing, Computer Science, Minor in Data Science',
  when: 'Expected Apr 2028',
  coursework: ['Operating Systems', 'Data Structures', 'Algorithms', 'Statistics II', 'Calculus II', 'Discrete Structures'],
};
