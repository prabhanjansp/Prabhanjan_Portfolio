import { usePortfolioStore } from '@/store/usePortfolioStore';
import { AtmosphereClouds } from './AtmosphereClouds';
import { LightingAndSky } from './LightingAndSky';
import { Mountains } from './Mountains';
import { Terrain } from './Terrain';

export function WorldEnvironment() {
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  return (
    <group name="world-environment">
      <LightingAndSky mood={atmosphereMood} />
      <Terrain />
      <Mountains />
      <AtmosphereClouds />
    </group>
  );
}
