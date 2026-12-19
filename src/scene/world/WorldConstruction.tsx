import { Foliage } from './Foliage';
import { Signboards } from './Signboards';
import { Streetlights } from './Streetlights';
import { WindingRoad } from './WindingRoad';
import { WorldProps } from './WorldProps';

export function WorldConstruction() {
  return (
    <group name="world-construction">
      <WindingRoad />
      <Foliage />
      <WorldProps />
      <Streetlights />
      <Signboards />
    </group>
  );
}
