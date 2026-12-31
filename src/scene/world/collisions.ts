import {
  DESTINATIONS,
  NATURE_LANDMARKS,
  WIND_TURBINE_SPECS,
  WORLD_BOUNDS,
} from '@/data/world';
import { clamp } from '@/utils/math';

export interface CircleCollider {
  x: number;
  z: number;
  radius: number;
}

const STATION_COLLIDER_RADIUS: Record<string, number> = {
  welcome: 1.9,
  skills: 2.45,
  projects: 2.45,
  contact: 2.45,
};

const WORLD_COLLIDERS: CircleCollider[] = [
  ...DESTINATIONS.map((dest) => ({
    x: dest.position[0],
    z: dest.position[2],
    radius: STATION_COLLIDER_RADIUS[dest.id] ?? 2.25,
  })),
  // Eastern scenic lake deep water + pier boat
  {
    x: NATURE_LANDMARKS.eastLake.x,
    z: NATURE_LANDMARKS.eastLake.z,
    radius: NATURE_LANDMARKS.eastLake.colliderRadius,
  },
  // Western waterfall lagoon deep water & granite cliff face
  {
    x: NATURE_LANDMARKS.westLagoon.x,
    z: NATURE_LANDMARKS.westLagoon.z,
    radius: NATURE_LANDMARKS.westLagoon.colliderRadius,
  },
  {
    x: NATURE_LANDMARKS.waterfallCliff.x,
    z: NATURE_LANDMARKS.waterfallCliff.z,
    radius: NATURE_LANDMARKS.waterfallCliff.colliderRadius,
  },
  // Pine-glade campfire core & tent
  {
    x: NATURE_LANDMARKS.pineCamp.x + 0.45,
    z: NATURE_LANDMARKS.pineCamp.z + 0.55,
    radius: 1.55,
  },
  {
    x: NATURE_LANDMARKS.pineCamp.x - 1.9,
    z: NATURE_LANDMARKS.pineCamp.z - 1.3,
    radius: 1.85,
  },
  // Countryside windmill base
  {
    x: NATURE_LANDMARKS.windmill.x,
    z: NATURE_LANDMARKS.windmill.z,
    radius: NATURE_LANDMARKS.windmill.colliderRadius,
  },
  // Clean-tech wind turbine bases
  ...WIND_TURBINE_SPECS.map((spec) => ({
    x: spec.x,
    z: spec.z,
    radius: 1.1,
  })),
];

/**
 * Clamps (x, z) inside playable WORLD_BOUNDS and pushes out of static colliders.
 * Mutates the provided output object to avoid per-frame allocations.
 */
export function resolveWorldCollisions(
  x: number,
  z: number,
  characterRadius: number,
  out: { x: number; z: number },
): void {
  let nextX = clamp(x, WORLD_BOUNDS.minX + 1.5, WORLD_BOUNDS.maxX - 1.5);
  let nextZ = clamp(z, WORLD_BOUNDS.minZ + 2.0, WORLD_BOUNDS.maxZ - 2.0);

  for (let i = 0; i < WORLD_COLLIDERS.length; i += 1) {
    const c = WORLD_COLLIDERS[i];
    const minDist = c.radius + characterRadius;
    const dx = nextX - c.x;
    const dz = nextZ - c.z;
    const distSq = dx * dx + dz * dz;

    if (distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = (minDist - dist) / dist;
        nextX += dx * push;
        nextZ += dz * push;
      } else {
        nextZ += minDist;
      }
    }
  }

  out.x = clamp(nextX, WORLD_BOUNDS.minX + 1.5, WORLD_BOUNDS.maxX - 1.5);
  out.z = clamp(nextZ, WORLD_BOUNDS.minZ + 2.0, WORLD_BOUNDS.maxZ - 2.0);
}
