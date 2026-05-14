export interface Experience {
  color: 'v' | 't' | 'a';
  hash: string;
  period: string;
  role: string;
  company: string;
  desc: string;
  tags: string[];
  branch: string;
  msg: string;
}

export const XP_DATA: Experience[] = [
  {
    color: 'v',
    hash: 'a3f9d2c',
    period: '2019–2026',
    role: 'Software Engineer & DevOps Consultant',
    company: 'CreativeBrain · Freelance',
    desc: 'Infrastructure cloud hybride, missions DevOps pour startups et scale-ups parisiens. Kubernetes, Terraform, AWS, OVH.',
    tags: ['Kubernetes', 'Terraform', 'AWS', 'NestJS', 'Next.js'],
    branch: 'main',
    msg: 'feat: launch freelance devops & fullstack consultancy',
  },
  {
    color: 't',
    hash: 'b7e1a4f',
    period: '2022–2025',
    role: 'Application Designer & Developer Trainer',
    company: 'Wild Code School · Paris',
    desc: 'Conception et animation de curricula TDD, CI/CD, Java, React. 150+ ingénieurs formés, taux de placement 94%.',
    tags: ['TDD', 'Java', 'React', 'Agile', 'CI/CD'],
    branch: 'feature/training',
    msg: 'feat: design fullstack curriculum · 150+ engineers trained',
  },
  {
    color: 'a',
    hash: 'c2d8b5e',
    period: '2021–2023',
    role: 'Fullstack Developer',
    company: 'Habiteo · Paris',
    desc: 'Développement fullstack React/NestJS d\'un CMS propriétaire B2B pour 200+ clients immobilier.',
    tags: ['React', 'NestJS', 'Docker', 'AWS'],
    branch: 'feature/cms-b2b',
    msg: 'feat: build proprietary B2B CMS for real estate',
  },
  {
    color: 'v',
    hash: 'd4f3c9a',
    period: '2019–2021',
    role: 'Fullstack Developer',
    company: 'WEELITE · Remote',
    desc: 'Développement d\'applications web fullstack en remote. Stack React, Node.js, PostgreSQL.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    branch: 'feature/fullstack',
    msg: 'feat: fullstack web development · remote',
  },
  {
    color: 't',
    hash: 'e5a2b8c',
    period: '2016–2018',
    role: 'Web Integrator',
    company: 'Ifocop · Paris',
    desc: 'Intégration web HTML/CSS/JS, bases du développement frontend et gestion de projets.',
    tags: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
    branch: 'init',
    msg: 'init: web integration · frontend development',
  },
];
