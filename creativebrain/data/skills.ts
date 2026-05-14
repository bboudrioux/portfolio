export interface PentaAxis {
  labelLine1: string;
  labelLine2: string;
  color: string;
  colorRgb: string;
  xp: number;
  tools: string[];
  desc: string;
  descEn: string;
  cardClass: string;
  pillClass: string;
}

export const PENTA_AXES: PentaAxis[] = [
  {
    labelLine1: 'DevOps &',
    labelLine2: 'Orchestration',
    color: '#a89cf7',
    colorRgb: '124,111,245',
    xp: 7,
    tools: ['Kubernetes', 'Helm', 'Docker', 'GitLab CI', 'Ansible'],
    desc: 'Conception et opération d\'infrastructures Kubernetes en production. CI/CD GitLab, Helm charts custom, Ansible pour la configuration.',
    descEn: 'Design and operation of Kubernetes infrastructures in production. GitLab CI/CD, custom Helm charts, Ansible for configuration management.',
    cardClass: 'v',
    pillClass: 'v',
  },
  {
    labelLine1: 'Cloud &',
    labelLine2: 'Infrastructure',
    color: '#2dd4a0',
    colorRgb: '45,212,160',
    xp: 6,
    tools: ['AWS EKS', 'OVH Cloud', 'Terraform', 'VPC', 'IAM'],
    desc: 'Architecture cloud hybride multi-provider. Terraform pour l\'IaC, gestion des VPC, IAM, S3 backups, haute disponibilité.',
    descEn: 'Hybrid multi-provider cloud architecture. Terraform for IaC, VPC/IAM management, S3 backups, high availability.',
    cardClass: 't',
    pillClass: 't',
  },
  {
    labelLine1: 'Fullstack',
    labelLine2: 'Dev',
    color: '#ef9f27',
    colorRgb: '239,159,39',
    xp: 8,
    tools: ['Next.js', 'NestJS', 'TypeScript', 'React', 'Node.js'],
    desc: 'Développement fullstack SSR/SSG avec Next.js App Router, APIs REST et WebSocket avec NestJS, TypeScript strict.',
    descEn: 'Fullstack SSR/SSG development with Next.js App Router, REST and WebSocket APIs with NestJS, strict TypeScript.',
    cardClass: 'a',
    pillClass: 'a',
  },
  {
    labelLine1: 'Observabilité',
    labelLine2: '& Sécurité',
    color: '#f87171',
    colorRgb: '248,113,113',
    xp: 5,
    tools: ['Prometheus', 'Grafana', 'Loki', 'SonarQube', 'OpenTelemetry'],
    desc: 'Stack observabilité complète : métriques Prometheus, dashboards Grafana, logs Loki, alerting, qualité de code SonarQube.',
    descEn: 'Full observability stack: Prometheus metrics, Grafana dashboards, Loki logs, alerting, SonarQube code quality.',
    cardClass: 'v',
    pillClass: 'g',
  },
  {
    labelLine1: 'Formation',
    labelLine2: '& Leadership',
    color: '#2dd4a0',
    colorRgb: '45,212,160',
    xp: 3,
    tools: ['Curriculum Design', 'TDD', 'Code Review', 'Agile', 'Mentoring'],
    desc: 'Conception de curricula DevOps & fullstack. Animation de formations pour 150+ ingénieurs. Taux de placement 94%.',
    descEn: 'DevOps & fullstack curriculum design. Training delivery for 150+ engineers. 94% job placement rate.',
    cardClass: 't',
    pillClass: 't',
  },
];

export const PENTA_VALS = [5, 4.5, 4, 4, 3.5];
