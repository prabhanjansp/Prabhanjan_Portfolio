import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function AmbientParticles() {
  const particleCount = usePortfolioStore(
    (state) => state.qualitySettings.particleCount,
  );
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const isPaused = usePortfolioStore((state) => state.isPaused);

  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, baseX, baseY, baseZ, phases } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const xBase = new Float32Array(particleCount);
    const yBase = new Float32Array(particleCount);
    const zBase = new Float32Array(particleCount);
    const phaseArr = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i += 1) {
      const s1 = Math.sin(i * 19.31 + 1.1) * 43758.5453;
      const s2 = Math.sin(i * 47.17 + 2.7) * 43758.5453;
      const s3 = Math.sin(i * 91.53 + 0.5) * 43758.5453;
      const fx = s1 - Math.floor(s1);
      const fy = s2 - Math.floor(s2);
      const fz = s3 - Math.floor(s3);

      const x =
        WORLD_BOUNDS.minX + 6 + fx * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX - 12);
      const z =
        WORLD_BOUNDS.minZ + 6 + fz * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ - 12);
      const ground = getTerrainHeight(x, z);
      const y = ground + 0.9 + fy * 5.2;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      xBase[i] = x;
      yBase[i] = y;
      zBase[i] = z;
      phaseArr[i] = (i * 0.73) % (Math.PI * 2);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return {
      geometry: geom,
      baseX: xBase,
      baseY: yBase,
      baseZ: zBase,
      phases: phaseArr,
    };
  }, [particleCount]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame(({ clock }) => {
    if (isPaused || !pointsRef.current) return;
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < particleCount; i += 1) {
      const phase = phases[i];
      posAttr.setXYZ(
        i,
        baseX[i] + Math.cos(t * 0.55 + phase) * 0.75,
        baseY[i] + Math.sin(t * 1.15 + phase) * 0.55,
        baseZ[i] + Math.sin(t * 0.45 + phase * 1.3) * 0.75,
      );
    }
    posAttr.needsUpdate = true;
  });

  const particleColor = selectByMood(atmosphereMood, {
    night: '#fde047',
    golden: '#fed7aa',
    day: '#fef3c7',
  });

  return (
    <points ref={pointsRef} geometry={geometry} name="ambient-particles">
      <pointsMaterial
        color={particleColor}
        size={atmosphereMood === 'night' ? 0.3 : 0.18}
        transparent
        opacity={atmosphereMood === 'night' ? 0.9 : 0.58}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
