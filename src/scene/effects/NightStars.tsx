import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const STAR_COUNT = 420;

export function NightStars() {
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  const geometry = useMemo(() => {
    const positions = new Float32Array(STAR_COUNT * 3);

    for (let i = 0; i < STAR_COUNT; i += 1) {
      const u = ((i * 73) % 1000) / 1000;
      const v = ((i * 197) % 1000) / 1000;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(0.15 + v * 0.85);
      const radius = 395;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  if (atmosphereMood !== 'night') return null;

  return (
    <points geometry={geometry} name="night-stars" frustumCulled={false}>
      <pointsMaterial
        color="#f4f4f5"
        size={1.25}
        transparent
        opacity={0.88}
        sizeAttenuation
        depthWrite={false}
        fog={false}
      />
    </points>
  );
}
