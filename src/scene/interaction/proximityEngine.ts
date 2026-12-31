import type { DestinationConfig, DestinationId } from '@/types';
import { distanceXZ } from '@/utils/math';

export interface ProximityDetectionResult {
  destination: DestinationConfig;
  distance: number;
}

const EXIT_HYSTERESIS = 0.45;

/**
 * Reusable proximity detector over a configuration array of destinations.
 * Applies a small exit hysteresis to prevent UI prompt flicker at zone edges.
 */
export function findNearestDestination(
  x: number,
  z: number,
  destinations: readonly DestinationConfig[],
  currentNearbyId: DestinationId | null = null,
): ProximityDetectionResult | null {
  let bestMatch: ProximityDetectionResult | null = null;

  for (let i = 0; i < destinations.length; i += 1) {
    const dest = destinations[i];
    const dist = distanceXZ(x, z, dest.position[0], dest.position[2]);
    const effectiveRadius =
      dest.id === currentNearbyId
        ? dest.interactionRadius + EXIT_HYSTERESIS
        : dest.interactionRadius;

    if (dist <= effectiveRadius) {
      if (!bestMatch || dist < bestMatch.distance) {
        bestMatch = { destination: dest, distance: dist };
      }
    }
  }

  return bestMatch;
}
