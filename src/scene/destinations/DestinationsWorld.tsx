import { DESTINATIONS } from '@/data/world';
import { DestinationStation } from './DestinationStation';

export function DestinationsWorld() {
  return (
    <group name="destinations-world">
      {DESTINATIONS.map((destination) => (
        <DestinationStation key={destination.id} destination={destination} />
      ))}
    </group>
  );
}
