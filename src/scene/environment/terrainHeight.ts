import { WORLD_BOUNDS } from '@/data/world';
import { clamp } from '@/utils/math';

/**
 * Deterministic terrain height function shared by terrain geometry,
 * road/world construction, and character/camera grounding.
 * Keeps the central playable valley flat (y = 0) across all 7 destinations
 * and rises smoothly into rolling hills along the outer flanks.
 */
export function getTerrainHeight(x: number, z: number): number {
  const distX = Math.abs(x);

  const zMin = WORLD_BOUNDS.minZ + 12;
  const zMax = WORLD_BOUNDS.maxZ - 8;
  const zOverflow = z < zMin ? zMin - z : z > zMax ? z - zMax : 0;

  const flatHalfWidth = 23;
  const blendWidth = 18;

  const radialOverflow = Math.max(distX - flatHalfWidth, zOverflow * 0.85);
  const t = clamp(radialOverflow / blendWidth, 0, 1);
  const edgeWeight = t * t * (3 - 2 * t);

  if (edgeWeight <= 0.0001) {
    return 0;
  }

  const macroHills =
    Math.sin(x * 0.042 + 0.6) * Math.cos(z * 0.038 - 0.3) * 5.2 +
    Math.sin(x * 0.09 - z * 0.07) * 1.9;
  const microUndulation = Math.cos(x * 0.19 + z * 0.16) * 0.45;

  const rawHeight = Math.max(0.25, macroHills + 2.4 + microUndulation);
  return rawHeight * edgeWeight;
}
