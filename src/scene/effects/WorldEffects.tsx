import { AmbientParticles } from './AmbientParticles';
import { NightStars } from './NightStars';

export function WorldEffects() {
  return (
    <group name="world-effects">
      <AmbientParticles />
      <NightStars />
    </group>
  );
}
