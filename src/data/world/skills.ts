import type { SkillCategory } from '@/types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Architecture & UI',
    description:
      'Technologies for building type-safe, responsive, and high-performance user interfaces.',
    items: [
      {
        name: 'React & Next.js',
        badge: 'RE',
        description:
          'Component systems, hooks, lazy code splitting, SEO optimization, and scalable web architecture.',
      },
      {
        name: 'TypeScript & JavaScript',
        badge: 'TS',
        description:
          'Type-safe state management, modern ES6+ patterns, and maintainable frontend contracts.',
      },
      {
        name: 'HTML5, CSS3 & SASS',
        badge: 'UI',
        description:
          'Semantic accessible markup, responsive layouts, and modular stylesheet architecture.',
      },
      {
        name: 'Tailwind CSS',
        badge: 'TW',
        description:
          'Design tokens, dark/light theming, responsive grids, and utility-first UI craft.',
      },
      {
        name: 'Redux Toolkit & TanStack',
        badge: 'RTK',
        description:
          'Optimized state flows, structured API integration, caching, and offline/online sync.',
      },
      {
        name: 'Material UI, Radix & Shadcn/UI',
        badge: 'DS',
        description:
          'Accessible component primitives, custom theming, and open-source UI modernization.',
      },
      {
        name: 'ChakraUI & Storybook',
        badge: 'SB',
        description:
          'Isolated UI documentation, reusable component libraries, and Figma-to-code fidelity.',
      },
      {
        name: 'GraphQL (Apollo) & Axios',
        badge: 'API',
        description:
          'Client-side querying, RESTful integrations, debounced search, and caching strategies.',
      },
      {
        name: 'React Native & jQuery',
        badge: 'RN',
        description:
          'Cross-platform mobile experiences with gesture handling alongside legacy web support.',
      },
    ],
  },
  {
    id: 'backend-cloud',
    title: 'Backend, APIs & Databases',
    description:
      'Server-side frameworks, relational & NoSQL databases, and authentication for full-stack apps.',
    items: [
      {
        name: 'Node.js & Express.js',
        badge: 'ND',
        description:
          'REST API services, middleware workflows, and Strangler Fig incremental migrations.',
      },
      {
        name: 'Python & FastAPI',
        badge: 'PY',
        description:
          'Typed async APIs, Pydantic schema validation, OpenAPI docs, and high-throughput backend services.',
      },
      {
        name: 'PostgreSQL',
        badge: 'PG',
        description:
          'Relational schema modeling, SQL indexing, joins, and transactional data persistence.',
      },
      {
        name: 'MongoDB',
        badge: 'DB',
        description:
          'Document modeling, schema organization, and data persistence for full-stack web apps.',
      },
      {
        name: 'Firebase',
        badge: 'FB',
        description:
          'Firestore real-time databases, authentication, hosting, and analytics integration.',
      },
      {
        name: 'Java',
        badge: 'JV',
        description:
          'Object-oriented programming fundamentals and J2EE application foundations.',
      },
    ],
  },
  {
    id: 'workflow-testing',
    title: 'Tools & Professional Workflow',
    description:
      'Complementary tools and platforms for code quality, testing, deployment, and collaboration.',
    items: [
      {
        name: 'Vitest, Jest & Mocha',
        badge: 'UT',
        description:
          'Unit and integration testing pipelines with coverage reporting and fast feedback.',
      },
      {
        name: 'Playwright',
        badge: 'E2E',
        description:
          'End-to-end automated browser workflow validation across critical user journeys.',
      },
      {
        name: 'Git, GitHub & Husky',
        badge: 'GIT',
        description:
          'Version control, pre-commit quality gates, and collaborative release workflows.',
      },
      {
        name: 'SonarQube',
        badge: 'SQ',
        description:
          'Static code analysis, quality gates, vulnerability scanning, and code coverage tracking.',
      },
      {
        name: 'Postman, Insomnia & Swagger',
        badge: 'API',
        description:
          'API contract inspection, request debugging, and endpoint documentation.',
      },
      {
        name: 'Figma & E-Charts',
        badge: 'UX',
        description:
          'Design handoff fidelity and interactive performance analytics visualizations.',
      },
      {
        name: 'Vite, Webpack, Vercel & NPM',
        badge: 'OPS',
        description:
          'Module bundling, dependency audits, automated deployments, and Markdown documentation.',
      },
    ],
  },
];
