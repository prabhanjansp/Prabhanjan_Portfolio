import { DESTINATIONS, WORLD_BOUNDS } from '@/data/world';
import { clamp } from '@/utils/math';

export interface CircleCollider {
  x: number;
  z: number;
  radius: number;
}

const WORLD_COLLIDERS: CircleCollider[] = [
  ...DESTINATIONS.map((dest) => ({
    x: dest.position[0],
    z: dest.position[2],
    radius:
      dest.id === 'welcome'
        ? 1.9
        : dest.id === 'skills' || dest.id === 'projects' || dest.id === 'contact'
          ? 2.45
          : 2.25,
  })),
  { x: 22, z: 28, radius: 5.7 },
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
