export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Company', href: '#company' },
  { label: 'Service', href: '#service' },
  { label: 'Skills', href: '#skills' },
  { label: 'Tools', href: '#tools' },
  { label: 'Works', href: '#works' },
  { label: 'Quote', href: '#quote' },
];

export type ErpTabId = 'Overview' | 'Modules' | 'Clients' | 'Analytics';

export interface ErpTabState {
  id: ErpTabId;
  kpi1Label: string;
  kpi1Value: number;
  kpi1Decimals?: number;
  kpi1Suffix?: string;
  kpi1Tag: string;
  kpi2Label: string;
  kpi2Value: number;
  kpi2Decimals?: number;
  kpi2Suffix?: string;
  kpi2Tag: string;
  chartTitle: string;
  chartPeriod: string;
  bars: number[];
  peakIndex: number;
  secondaryIndices: number[];
  statusText: string;
  statusRight: string;
}

export const ERP_TABS: Record<ErpTabId, ErpTabState> = {
  Overview: {
    id: 'Overview',
    kpi1Label: 'Active Modules',
    kpi1Value: 24,
    kpi1Tag: '+18%',
    kpi2Label: 'System Uptime',
    kpi2Value: 99.9,
    kpi2Decimals: 1,
    kpi2Suffix: '%',
    kpi2Tag: 'SLA',
    chartTitle: 'System Throughput',
    chartPeriod: 'Last 10 sprints',
    bars: [28, 44, 34, 58, 46, 72, 62, 84, 66, 76],
    peakIndex: 7,
    secondaryIndices: [5, 9],
    statusText: 'Laravel API · Production',
    statusRight: 'Synced',
  },
  Modules: {
    id: 'Modules',
    kpi1Label: 'Core Packages',
    kpi1Value: 16,
    kpi1Tag: 'v2.4',
    kpi2Label: 'API Endpoints',
    kpi2Value: 142,
    kpi2Tag: 'REST',
    chartTitle: 'Module Usage Load',
    chartPeriod: 'Active workspaces',
    bars: [40, 52, 64, 48, 70, 56, 84, 68, 74, 60],
    peakIndex: 6,
    secondaryIndices: [4, 8],
    statusText: 'Inventory · Finance · HR',
    statusRight: 'Online',
  },
  Clients: {
    id: 'Clients',
    kpi1Label: 'Active Tenants',
    kpi1Value: 38,
    kpi1Tag: 'Bali',
    kpi2Label: 'Retention Rate',
    kpi2Value: 96.5,
    kpi2Decimals: 1,
    kpi2Suffix: '%',
    kpi2Tag: 'YTD',
    chartTitle: 'Onboarding Velocity',
    chartPeriod: 'Quarterly growth',
    bars: [24, 32, 42, 46, 54, 60, 68, 72, 84, 78],
    peakIndex: 8,
    secondaryIndices: [6, 9],
    statusText: 'R.E.D. Group Ecosystem',
    statusRight: 'Verified',
  },
  Analytics: {
    id: 'Analytics',
    kpi1Label: 'Avg Response',
    kpi1Value: 48,
    kpi1Suffix: 'ms',
    kpi1Tag: 'P95',
    kpi2Label: 'Tests Passing',
    kpi2Value: 100,
    kpi2Suffix: '%',
    kpi2Tag: 'CI/CD',
    chartTitle: 'Query Performance',
    chartPeriod: 'Last 10 deploys',
    bars: [58, 62, 54, 70, 66, 76, 72, 80, 74, 84],
    peakIndex: 9,
    secondaryIndices: [5, 7],
    statusText: 'Automated QA Pipeline',
    statusRight: 'Healthy',
  },
};

export interface SkillItem {
  title: string;
  description: string;
}

export const SKILLS_LIST: SkillItem[] = [
  {
    title: '- Full-Stack Web Development',
    description:
      'Built and maintained dynamic web applications using Laravel and PHP, covering MVC architecture, database design, routing, authentication, and clean RESTful integrations tailored for real business operations.',
  },
  {
    title: '- Web & User Interface Design',
    description:
      'Designed clean, responsive, and user-focused web interfaces in Figma and Tailwind CSS—translating business requirements into cohesive design systems, clear visual hierarchy, and smooth user flows.',
  },
  {
    title: '- Application Testing & QA',
    description:
      'Practiced structured functional and end-to-end application testing to catch edge cases early, validate user flows, document bug reports clearly, and ensure reliable production releases.',
  },
];

export type ToolIconKey = 'laravel' | 'react' | 'figma' | 'database' | 'qa';

export interface ToolItem {
  id: string;
  label: string;
  subtitle: string;
  tags: string[];
  iconKey: ToolIconKey;
}

export const TOOLS_LIST: ToolItem[] = [
  {
    id: 'laravel',
    label: 'Laravel & PHP',
    subtitle: 'Full-Stack Backend & MVC',
    tags: ['Laravel 11', 'PHP 8', 'Eloquent ORM', 'RESTful APIs'],
    iconKey: 'laravel',
  },
  {
    id: 'react',
    label: 'React & Tailwind',
    subtitle: 'Interactive Modern Frontend',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion UI'],
    iconKey: 'react',
  },
  {
    id: 'figma',
    label: 'Figma',
    subtitle: 'UI/UX & Design Systems',
    tags: ['Design Tokens', 'Auto Layout', 'Prototyping', 'Wireframes'],
    iconKey: 'figma',
  },
  {
    id: 'mysql',
    label: 'MySQL & API',
    subtitle: 'Database & Integration',
    tags: ['Schema Design', 'Migrations', 'Postman', 'JSON APIs'],
    iconKey: 'database',
  },
  {
    id: 'qa',
    label: 'QA & Git Flow',
    subtitle: 'Testing & Version Control',
    tags: ['E2E Testing', 'Bug Reports', 'Git & GitHub', 'Release QA'],
    iconKey: 'qa',
  },
];

export type ProjectFilter = 'All' | 'Web' | 'UI' | 'QA';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filter: Exclude<ProjectFilter, 'All'>;
  tallOnDesktop: boolean;
  year: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Web', 'UI', 'QA'];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'red-erp',
    title: 'RED ERP © WEB APP',
    category: 'Full-Stack, Laravel',
    filter: 'Web',
    tallOnDesktop: true,
    year: '2026',
    summary:
      'Modular enterprise resource planning platform engineered with Laravel & relational database schemas to streamline multi-department inventory, finance, and reporting workflows.',
    deliverables: [
      'Role-based access control & auth workflows',
      'Clean MVC backend modules & REST APIs',
      'Responsive operational dashboard views',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
  },
  {
    id: 'forstaff-ui',
    title: 'FORSTAFF © HR UI',
    category: 'UI/UX, Web Design',
    filter: 'UI',
    tallOnDesktop: false,
    year: '2026',
    summary:
      'Modern workforce management & attendance interface crafted in Figma with crisp monochrome hierarchy, component properties, and mobile-first ergonomics.',
    deliverables: [
      'Design tokens & reusable Figma component library',
      'Mobile attendance & payroll user flows',
      'High-contrast responsive UI prototypes',
    ],
    stack: ['Figma', 'Design Systems', 'Tailwind CSS', 'React'],
  },
  {
    id: 'qa-suite',
    title: 'QA SUITE © TESTING',
    category: 'QA, Application Testing',
    filter: 'QA',
    tallOnDesktop: true,
    year: '2026',
    summary:
      'End-to-end functional validation and regression testing workflows ensuring rock-solid production releases across business-critical web features.',
    deliverables: [
      'Structured test scenarios & edge-case checklists',
      'Cross-browser & responsive viewport validation',
      'Clear bug reproduction reports & release sign-off',
    ],
    stack: ['Manual QA', 'E2E Testing', 'Bug Tracking', 'Git'],
  },
];
