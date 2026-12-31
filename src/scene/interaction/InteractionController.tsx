import { useFrame } from '@react-three/fiber';
import { DESTINATIONS } from '@/data/world';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { findNearestDestination } from './proximityEngine';

/**
 * Evaluates character proximity against all configured DESTINATIONS
 * inside the 3D frame loop and updates Zustand only on zone transitions.
 */
export function InteractionController() {
  useFrame(() => {
    const { isPaused, nearbyDestinationId, setNearbyDestination } =
      usePortfolioStore.getState();

    if (isPaused) return;

    const [cx, , cz] = worldRuntime.character.position;
    const match = findNearestDestination(
      cx,
      cz,
      DESTINATIONS,
      nearbyDestinationId,
    );

    const nextId = match ? match.destination.id : null;
    if (nextId !== nearbyDestinationId) {
      setNearbyDestination(nextId);
    }
  });

  return null;
}
