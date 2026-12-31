import type { DestinationConfig, DestinationId, WorldBounds } from '@/types';

/**
 * Configuration-driven world destinations themed with distinct landmarks
 * (Gateway, Cottage, Tower, Factory, University, Farm, Post Office)
 * and the portfolio's orange, rose, indigo, emerald, and amber accent palette.
 */
export const DESTINATIONS: DestinationConfig[] = [
  {
    id: 'welcome',
    order: 1,
    title: 'Welcome Zone',
    shortLabel: 'Welcome',
    subtitle: 'Grand Gateway — Begin your walk through my developer journey',
    themeColor: '#f97316',
    position: [0, 0, 48],
    interactionRadius: 6.5,
    roadProgress: 0.0,
    spawnOffset: [0, 0, 3.5],
    buildingType: 'pavilion',
  },
  {
    id: 'about',
    order: 2,
    title: 'About Me',
    shortLabel: 'About',
    subtitle: 'Story Cottage — Personal story, mindset & currently building',
    themeColor: '#10b981',
    position: [-14, 0, 30],
    interactionRadius: 6.0,
    roadProgress: 0.17,
    spawnOffset: [4, 0, 2],
    buildingType: 'story-house',
  },
  {
    id: 'experience',
    order: 3,
    title: 'Experience',
    shortLabel: 'Experience',
    subtitle: 'Tech Tower — Professional roles, impact & architectural work',
    themeColor: '#6366f1',
    position: [14, 0, 12],
    interactionRadius: 6.5,
    roadProgress: 0.34,
    spawnOffset: [-4.5, 0, 2],
    buildingType: 'office',
  },
  {
    id: 'skills',
    order: 4,
    title: 'Skills Factory',
    shortLabel: 'Skills',
    subtitle: 'Engineering Factory — Frontend, MERN stack & tooling pipeline',
    themeColor: '#fb923c',
    position: [-15, 0, -6],
    interactionRadius: 6.5,
    roadProgress: 0.51,
    spawnOffset: [4.5, 0, 2],
    buildingType: 'tech-lab',
  },
  {
    id: 'education',
    order: 5,
    title: 'Education & Credentials',
    shortLabel: 'Education',
    subtitle: 'University Hall — MCA / BCA foundation & certifications',
    themeColor: '#f59e0b',
    position: [15, 0, -24],
    interactionRadius: 6.5,
    roadProgress: 0.68,
    spawnOffset: [-4.5, 0, 2],
    buildingType: 'university',
  },
  {
    id: 'projects',
    order: 6,
    title: 'Projects Farm',
    shortLabel: 'Projects',
    subtitle: 'Code Farm — Harvest of shipped web & mobile applications',
    themeColor: '#f43f5e',
    position: [-12, 0, -42],
    interactionRadius: 7.0,
    roadProgress: 0.85,
    spawnOffset: [4.5, 0, 2],
    buildingType: 'gallery',
  },
  {
    id: 'contact',
    order: 7,
    title: 'Contact Post Office',
    shortLabel: 'Contact',
    subtitle: 'Post Office — Send a message or start a collaboration',
    themeColor: '#818cf8',
    position: [0, 0, -60],
    interactionRadius: 6.5,
    roadProgress: 1.0,
    spawnOffset: [0, 0, 4.5],
    buildingType: 'beacon',
  },
];

export const DESTINATION_MAP: Record<DestinationId, DestinationConfig> =
  DESTINATIONS.reduce(
    (acc, destination) => {
      acc[destination.id] = destination;
      return acc;
    },
    {} as Record<DestinationId, DestinationConfig>,
  );

export const WORLD_BOUNDS: WorldBounds = {
  minX: -128,
  maxX: 128,
  minZ: -145,
  maxZ: 132,
};
