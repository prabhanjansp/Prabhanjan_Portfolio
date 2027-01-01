import type { ClassicProjectItem } from '@/types';

export const projectsData: ClassicProjectItem[] = [
  {
    title: 'FrontendPrep',
    description:
      'Built a strict TypeScript frontend engineering interview workspace featuring 262 curated questions across 16 tracks, an interactive landing sandbox, self-quiz answer reveal, countdown practice timer, and an 8-week study roadmap. Includes URL-synced filtering, natural ID and priority sorting, Recharts mastery analytics, localStorage streak and progress persistence with JSON export, offline PWA support via Workbox, Vitest integration tests, pre-push quality hooks, and automated GitHub Actions CI/CD deployment to GitHub Pages.',
    technologies: [
      'TypeScript',
      'React',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'Recharts',
      'Vite',
      'Vitest',
      'Workbox PWA',
      'GitHub Actions',
    ],
    github: 'https://github.com/prabhanjansp/frontend_interview-prep',
    live: 'https://prabhanjansp.github.io/frontend_interview-prep/',
    image: '/assets/project9.png',
  },
 
  {
    title: 'AuditGuard (DepGuard AI)',
    description:
      'Published an intelligent dependency auditing, 10-dimension health scoring, and automated AST package migration CLI and local web dashboard for JavaScript and TypeScript repos. Detects npm, pnpm, Yarn, and Bun without guessing, correlates OSV.dev, GitHub Advisories, deps.dev, and npm provenance across transitive graphs, analyzes real code reachability via the TypeScript Compiler API, and runs dry-run AST codemods with frozen-lockfile checks, test validation, and one-command rollback.',
    technologies: [
      'TypeScript',
      'Node.js',
      'React',
      'Tailwind CSS',
      'Fastify',
      'SQLite',
      'Vite',
      'Zod',
      'Commander.js',
    ],
    github: 'https://github.com/prabhanjansp/pachage_audit_project',
    live: 'https://www.npmjs.com/package/auditguard',
    image: '/assets/project8.png',
  },
    {
    title: 'WorkSpace 📝',
    description:
      'WorkSpace is a full-stack, Notion-inspired SaaS productivity and knowledge management platform. It features a 16-block Tiptap rich-text editor with autosave and optimistic concurrency, infinite nested pages, Table & Kanban databases, weighted PostgreSQL full-text search with Cmd+K palette, real-time Socket.IO + Yjs collaborative editing, RBAC workspaces with sharing ACLs, S3 presigned attachments, and permission-aware pgvector AI RAG search.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Tiptap',
      'TanStack Query',
      'Zustand',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'pgvector',
      'Socket.IO',
      'Yjs',
      'Docker',
      'Vitest',
      'Playwright',
      'GitHub Actions',
    ],
    github: 'https://github.com/prabhanjansp/workspace',
    live: 'https://github.com/prabhanjansp/workspace/releases/tag/v1.0.0', // Add your deployed URL once hosted (no live URL yet; release: https://github.com/prabhanjansp/workspace/releases/tag/v1.0.0)
    image: '/assets/project10.png',
  },


 
  {
    title: 'ChronoLogic: Smart Focus Timer ⏱️',
    description:
      'Boost productivity with ChronoLogic, an intelligent timer supporting Pomodoro, custom intervals, and auto-breaks. Track goals, streaks, and progress with visual analytics and AI-powered insights. Enjoy offline PWA support with push notifications and full privacy. Perfect for maintaining focus and building consistent work habits.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Framer Motion',
      'React Icons',
      'PWA',
      'Zustand',
      'Chart.js',
      'LocalStorage',
      'jsdom',
      'clsx',
      'Debounce',
    ],
    github: 'https://github.com/prabhanjansp/Prabhanjan_Portfolio',
    live: 'https://timerapp-snowy.vercel.app/',
    image: '/assets/fallback.svg',
  },
  {
    title: 'ClimaVue🌦️',
    description:
      'ClimaVue is a sleek, responsive weather application that delivers real-time weather data, detailed forecasts, and weather-related news in an intuitive interface. Built with React, Material-UI, and powered by OpenWeatherMap API, it offers.',
    technologies: [
      'React.js',
      'Material UI',
      'Axios',
      'LocalStorage',
      'OpenWeatherMap API',
      'React-Echarts',
      'Context API',
    ],
    github: 'https://github.com/prabhanjansp/weather-app',
    live: 'https://neon-capybara-b374b2.netlify.app/',
    image: '/assets/project3.png',
  },
  {
    title: 'YouTube Clone Application ▶️',
    description:
      'A YouTube Clone built using modern web technologies with seamless video browsing and searching.',
    technologies: ['React.js', 'Material UI', 'Axios', 'YouTube API'],
    github: 'https://github.com/prabhanjansp/youtubeclone/tree/main/youtubeclone',
    live: 'https://rococo-horse-9ef7de.netlify.app/',
    image: '/assets/project4.png',
  },
  {
    title: 'News Wave 📰',
    description:
      'NewsWave is a fully responsive, modern news web application that delivers real-time news from thousands of trusted sources worldwide. Built with cutting-edge React technologies, it offers a sleek, intuitive interface with personalized news consumption features.',
    technologies: [
      'React.js',
      'Material UI',
      'Axios',
      'Tailwindcss',
      'WebShare',
      'LocalStorage',
      'File Export',
      'Memoization',
      'Framer Motion',
      'DeBounce',
      'Context API',
    ],
    github: 'https://github.com/prabhanjansp/news-app',
    live: 'https://github.com/prabhanjansp/news-app',
    image: '/assets/project7.png',
  },
  {
    title: 'Portfolio Website 💼',
    description:
      'Personal portfolio website showcasing projects, skills, and contact information.',
    technologies: [
      'React',
      'Tailwind CSS',
      'Framer Motion',
      'React Icons',
      'Firebase',
    ],
    github: 'https://github.com/prabhanjansp/Prabhanjan_Portfolio',
    live: 'https://prabhanjansp.web.app/',
    image: '/assets/project5.png',
  },
  {
    title: 'CryptoPulse 💰',
    description:
      'CryptoPulse is a modern, responsive cryptocurrency dashboard built using React (with Vite) and Material UI. It offers real-time market data, intuitive charts, and advanced filtering options to help users stay up-to-date with the latest crypto trends. Designed for performance and user experience, CryptoPulse is a sleek and powerful tool for crypto enthusiasts and investors alike.',
    technologies: [
      'React.js',
      'Material UI',
      'Axios',
      'LocalStorage',
      'Crypto API',
      'News API',
      'Context API',
      'React-Echarts',
    ],
    github: 'https://github.com/prabhanjansp/crypto-dashboard',
    live: 'https://whimsical-lolly-fa9245.netlify.app/',
    image: '/assets/project6.png',
  },
  {
    title: 'Namma Mart Application 🛍️',
    description:
      'A quick commerce app designed for fast and convenient shopping, delivering essentials to your doorstep.',
    technologies: [
      'React Native',
      'React Native Elements',
      'React Native Firebase',
      'React Native Paper',
    ],
    github: 'https://github.com/Raorakshith/NammaMartNew',
    image: '/assets/fallback.svg',
  },
];
