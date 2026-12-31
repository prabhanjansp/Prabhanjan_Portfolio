import { NATURE_LANDMARKS } from '@/data/world';
import { clamp } from '@/utils/math';

function smoothStep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Deterministic terrain height function shared by terrain geometry,
 * road/world construction, and character/camera grounding.
 * Keeps the central portfolio corridor flat (y = 0) across all 7 destinations
 * and scenic lake basins level, while rising into expansive rolling nature hills.
 */
export function getTerrainHeight(x: number, z: number): number {
  const distX = Math.abs(x);

  const zMin = -68;
  const zMax = 58;
  const zOverflow = z < zMin ? zMin - z : z > zMax ? z - zMax : 0;

  const flatHalfWidth = 26;
  const blendWidth = 34;

  const radialOverflow = Math.max(distX - flatHalfWidth, zOverflow * 0.9);
  const edgeWeight = smoothStep(0, blendWidth, radialOverflow);

  if (edgeWeight <= 0.0001) {
    return 0;
  }

  const { eastLake, westLagoon, pineCamp } = NATURE_LANDMARKS;
  const eastLakeDist = Math.hypot(x - eastLake.x, z - eastLake.z);
  const westLagoonDist = Math.hypot(x - westLagoon.x, z - westLagoon.z);
  const campDist = Math.hypot(x - pineCamp.x, z - pineCamp.z);

  const basinFactor =
    smoothStep(11, 24, eastLakeDist) *
    smoothStep(12, 26, westLagoonDist) *
    smoothStep(7, 17, campDist);

  if (basinFactor <= 0.0001) {
    return 0;
  }

  const macroHills =
    Math.sin(x * 0.028 + 0.6) * Math.cos(z * 0.026 - 0.3) * 6.8 +
    Math.sin(x * 0.062 - z * 0.052) * 2.4;
  const microUndulation = Math.cos(x * 0.14 + z * 0.12) * 0.55;

  // Dramatic outer foothill boost beyond the explorable ring
  const outerRimDist = Math.max(Math.abs(x) - 108, Math.abs(z + 6) - 120, 0);
  const rimLift = smoothStep(0, 55, outerRimDist) * 14.5;

  const rawHeight = Math.max(0.25, macroHills + 2.8 + microUndulation + rimLift);
  return rawHeight * edgeWeight * basinFactor;
}
