export interface NatureLandmarkSpec {
  x: number;
  z: number;
  clearingRadius: number;
  colliderRadius?: number;
}

export interface WindTurbineSpec {
  x: number;
  z: number;
  yaw: number;
  phase: number;
}

/**
 * Single source of truth for major outer-nature landmarks so terrain flattening,
 * foliage clearings, props, animated wildlife, and collision circles stay synced.
 */
export const NATURE_LANDMARKS = {
  eastLake: { x: 38, z: 28, clearingRadius: 11.8, colliderRadius: 7.4 },
  westLagoon: { x: -56, z: -24, clearingRadius: 13.5, colliderRadius: 7.8 },
  waterfallCliff: { x: -68.5, z: -24, clearingRadius: 8.5, colliderRadius: 5.8 },
  pineCamp: { x: 48, z: -16, clearingRadius: 6.2 },
  windmill: { x: -68, z: 56, clearingRadius: 5.5, colliderRadius: 2.3 },
} as const satisfies Record<string, NatureLandmarkSpec>;

export const WIND_TURBINE_SPECS: readonly WindTurbineSpec[] = [
  { x: -76, z: 42, yaw: 0.65, phase: 0.0 },
  { x: -88, z: -2, yaw: 0.9, phase: 1.2 },
  { x: -74, z: -82, yaw: 0.55, phase: 2.4 },
  { x: 78, z: -68, yaw: -0.75, phase: 3.6 },
  { x: 88, z: 46, yaw: -0.85, phase: 4.8 },
];

export const NATURE_CLEARINGS: readonly NatureLandmarkSpec[] =
  Object.values(NATURE_LANDMARKS);
