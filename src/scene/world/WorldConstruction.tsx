import { Foliage } from './Foliage';
import { NatureHappeningWorld } from './NatureHappeningWorld';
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
      <NatureHappeningWorld />
      <Streetlights />
      <Signboards />
    </group>
  );
}
