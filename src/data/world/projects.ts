import { projectsData } from '@/data/ProjectsData';
import type { ClassicProjectItem, ProjectItem } from '@/types';

interface ProjectWorldMeta {
  summary: string;
  featured: boolean;
}

const PROJECT_WORLD_META: Record<string, ProjectWorldMeta> = {
  frontendprep: {
    summary:
      '262-question interactive frontend interview prep PWA with analytics & roadmap.',
    featured: true,
  },
  'cine-verse': {
    summary: 'Trending movies, TV shows & watchlist app powered by TMDB API.',
    featured: true,
  },
  'auditguard-depguard-ai': {
    summary:
      'Intelligent dependency audit, 10D health scoring & AST migration CLI + dashboard.',
    featured: true,
  },
  'chronologic-smart-focus-timer': {
    summary: 'Intelligent Pomodoro & custom interval PWA timer with analytics.',
    featured: true,
  },
  climavue: {
    summary: 'Real-time weather dashboard, forecasts & E-Charts visualizations.',
    featured: true,
  },
  'youtube-clone-application': {
    summary: 'Video browsing & search experience powered by YouTube API.',
    featured: false,
  },
  'news-wave': {
    summary: 'Real-time personalized news reader with export & WebShare.',
    featured: false,
  },
  'portfolio-website': {
    summary: 'Interactive developer portfolio with 3D & terminal experiences.',
    featured: false,
  },
  cryptopulse: {
    summary: 'Real-time cryptocurrency dashboard with market charts & news.',
    featured: false,
  },
  'namma-mart-application': {
    summary: 'Quick-commerce mobile shopping app built with React Native.',
    featured: false,
  },
};

function stripDecorations(title: string): string {
  return title
    .replace(/\p{Extended_Pictographic}\uFE0F?/gu, '')
    .trim();
}

function toProjectId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function deriveSummary(description: string): string {
  const firstSentence = description.split(/(?<=[.!?])\s+/)[0] ?? description;
  if (firstSentence.length <= 96) {
    return firstSentence;
  }
  return `${firstSentence.slice(0, 93).trimEnd()}...`;
}

function toWorldProjectItem(
  item: ClassicProjectItem,
  index: number,
): ProjectItem {
  const name = stripDecorations(item.title);
  const id = toProjectId(name) || `project-${index + 1}`;
  const meta = PROJECT_WORLD_META[id];

  return {
    id,
    name,
    summary: meta?.summary ?? deriveSummary(item.description),
    description: item.description,
    techStack: item.technologies.map((tech) => tech.trim()).filter(Boolean),
    screenshotUrls: [item.image || '/assets/fallback.svg'],
    githubUrl: item.github ?? '',
    liveDemoUrl: item.live ?? item.github ?? '',
    featured: meta?.featured ?? index < 3,
  };
}

/**
 * 3D Projects Farm data synced directly from classic `projectsData`
 * so updates to `src/data/ProjectsData.ts` appear automatically in both views.
 */
export const PROJECT_ITEMS: ProjectItem[] = projectsData.map(toWorldProjectItem);
