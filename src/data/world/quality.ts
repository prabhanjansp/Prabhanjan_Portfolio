import type { CameraConfig, QualityPreset, QualitySettings } from '@/types';

export const QUALITY_PRESETS: Record<QualityPreset, QualitySettings> = {
  low: {
    preset: 'low',
    dpr: [1, 1],
    shadowsEnabled: false,
    shadowMapSize: 512,
    foliageMultiplier: 0.4,
    particleCount: 48,
    enableDayNightCycle: false,
    antialias: false,
  },
  medium: {
    preset: 'medium',
    dpr: [1, 1.5],
    shadowsEnabled: true,
    shadowMapSize: 1024,
    foliageMultiplier: 0.75,
    particleCount: 130,
    enableDayNightCycle: true,
    antialias: true,
  },
  high: {
    preset: 'high',
    dpr: [1, 2],
    shadowsEnabled: true,
    shadowMapSize: 2048,
    foliageMultiplier: 1.0,
    particleCount: 240,
    enableDayNightCycle: true,
    antialias: true,
  },
};

export const DEFAULT_CAMERA_CONFIG: CameraConfig = {
  distance: 9.5,
  minDistance: 5.5,
  maxDistance: 16,
  height: 4.8,
  minHeight: 2.5,
  maxHeight: 9.5,
  smoothness: 6.5,
  lookAheadDistance: 1.5,
};
