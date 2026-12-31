import type {
  BikePaintId,
  BikePaintPreset,
  BikeRideMode,
  BikeRideSpec,
} from '@/types';

export const BIKE_RIDE_MODES: BikeRideMode[] = ['eco', 'sport', 'track'];

export const BIKE_RIDE_SPECS: Record<BikeRideMode, BikeRideSpec> = {
  eco: {
    id: 'eco',
    label: 'Eco',
    maxSpeed: 11.5,
    boostMultiplier: 1.2,
    acceleration: 18,
    deceleration: 16,
    turnSpeed: 9.0,
    maxLeanRad: 0.24,
    topDisplayKmh: 98,
    engineBaseHz: 54,
  },
  sport: {
    id: 'sport',
    label: 'Sport',
    maxSpeed: 17.5,
    boostMultiplier: 1.26,
    acceleration: 24,
    deceleration: 20,
    turnSpeed: 10.5,
    maxLeanRad: 0.44,
    topDisplayKmh: 168,
    engineBaseHz: 68,
  },
  track: {
    id: 'track',
    label: 'Track',
    maxSpeed: 23.0,
    boostMultiplier: 1.32,
    acceleration: 30,
    deceleration: 24,
    turnSpeed: 11.5,
    maxLeanRad: 0.6,
    topDisplayKmh: 224,
    engineBaseHz: 82,
  },
};

export const BIKE_PAINT_PRESETS: BikePaintPreset[] = [
  {
    id: 'orange',
    label: 'Factory GP Orange',
    primary: '#f97316',
    accent: '#fb923c',
    rim: '#fdba74',
    glow: '#f97316',
  },
  {
    id: 'emerald',
    label: 'KRT Racing Green',
    primary: '#10b981',
    accent: '#34d399',
    rim: '#6ee7b7',
    glow: '#10b981',
  },
  {
    id: 'blue',
    label: 'Team Blue GP',
    primary: '#0284c7',
    accent: '#38bdf8',
    rim: '#7dd3fc',
    glow: '#0ea5e9',
  },
  {
    id: 'white',
    label: 'Championship White',
    primary: '#f4f4f5',
    accent: '#f59e0b',
    rim: '#fbbf24',
    glow: '#f59e0b',
  },
  {
    id: 'carbon',
    label: 'Stealth Carbon',
    primary: '#27272a',
    accent: '#22d3ee',
    rim: '#22d3ee',
    glow: '#06b6d4',
  },
];

export const BIKE_PAINT_MAP: Record<BikePaintId, BikePaintPreset> =
  Object.fromEntries(
    BIKE_PAINT_PRESETS.map((preset) => [preset.id, preset]),
  ) as Record<BikePaintId, BikePaintPreset>;
