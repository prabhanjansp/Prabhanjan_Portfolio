import * as THREE from 'three';
import { DESTINATIONS, NATURE_CLEARINGS } from '@/data/world';

export const ROAD_WIDTH = 4.4;
export const CURB_WIDTH = 0.35;
export const ROAD_SEGMENT_COUNT = 160;

export interface RoadSample {
  x: number;
  z: number;
  tx: number;
  tz: number;
  nx: number;
  nz: number;
  t: number;
}

const ROAD_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0, 0, 54),
  new THREE.Vector3(0, 0, 44),
  new THREE.Vector3(-9, 0, 32),
  new THREE.Vector3(9.5, 0, 14),
  new THREE.Vector3(-10, 0, -4),
  new THREE.Vector3(10, 0, -22),
  new THREE.Vector3(-7.5, 0, -40),
  new THREE.Vector3(0, 0, -55.5),
];

export const ROAD_CURVE = new THREE.CatmullRomCurve3(
  ROAD_WAYPOINTS,
  false,
  'catmullrom',
  0.5,
);

export const ROAD_SAMPLES: RoadSample[] = Array.from(
  { length: ROAD_SEGMENT_COUNT + 1 },
  (_, index) => {
    const t = index / ROAD_SEGMENT_COUNT;
    const pt = ROAD_CURVE.getPointAt(t);
    const tangent = ROAD_CURVE.getTangentAt(t).normalize();
    const nx = -tangent.z;
    const nz = tangent.x;

    return {
      x: pt.x,
      z: pt.z,
      tx: tangent.x,
      tz: tangent.z,
      nx,
      nz,
      t,
    };
  },
);

/**
 * Computes minimum XZ distance from (x, z) to the road centerline or destination plazas.
 */
export function getDistanceToRoadOrPlaza(x: number, z: number): number {
  let minSq = Infinity;

  for (let i = 0; i < ROAD_SAMPLES.length; i += 1) {
    const s = ROAD_SAMPLES[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const dSq = dx * dx + dz * dz;
    if (dSq < minSq) {
      minSq = dSq;
    }
  }

  let minDist = Math.sqrt(minSq);

  for (let i = 0; i < DESTINATIONS.length; i += 1) {
    const dest = DESTINATIONS[i];
    const dx = x - dest.position[0];
    const dz = z - dest.position[2];
    const plazaDist = Math.hypot(dx, dz) - dest.interactionRadius * 0.72;
    if (plazaDist < minDist) {
      minDist = plazaDist;
    }
  }

  return minDist;
}

/**
 * Computes minimum clearance distance to the road, station plazas, and scenic nature clearings
 * (lakes, waterfall cliff, pine camp, and meadow windmill).
 */
export function getDistanceToNatureClearings(x: number, z: number): number {
  let minDist = getDistanceToRoadOrPlaza(x, z);

  for (let i = 0; i < NATURE_CLEARINGS.length; i += 1) {
    const clearing = NATURE_CLEARINGS[i];
    const d = Math.hypot(x - clearing.x, z - clearing.z) - clearing.clearingRadius;
    if (d < minDist) {
      minDist = d;
    }
  }

  return minDist;
}

/**
 * Finds the closest sample on the road spline to a given (x, z) point.
 */
export function getNearestRoadSample(x: number, z: number): RoadSample {
  let best = ROAD_SAMPLES[0];
  let bestSq = Infinity;

  for (let i = 0; i < ROAD_SAMPLES.length; i += 1) {
    const s = ROAD_SAMPLES[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const dSq = dx * dx + dz * dz;
    if (dSq < bestSq) {
      bestSq = dSq;
      best = s;
    }
  }

  return best;
}
