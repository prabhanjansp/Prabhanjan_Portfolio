import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getDistanceToRoadOrPlaza } from './roadPath';

interface RockSpec {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rx: number;
  ry: number;
  color: string;
}

const ROCK_COUNT = 54;

export function WorldProps() {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const rockRef = useRef<THREE.InstancedMesh>(null);

  const rocks = useMemo<RockSpec[]>(() => {
    const palette = ['#52525b', '#78716c', '#57534e', '#71717a'];
    const items: RockSpec[] = [];

    for (let i = 0; i < ROCK_COUNT * 4 && items.length < ROCK_COUNT; i += 1) {
      const rxSeed = Math.sin(i * 12.9898) * 43758.5453;
      const rzSeed = Math.sin(i * 78.233) * 43758.5453;
      const fx = rxSeed - Math.floor(rxSeed);
      const fz = rzSeed - Math.floor(rzSeed);

      const x =
        WORLD_BOUNDS.minX -
        8 +
        fx * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX + 16);
      const z =
        WORLD_BOUNDS.minZ -
        4 +
        fz * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ + 8);

      if (getDistanceToRoadOrPlaza(x, z) < 3.6) continue;

      const y = getTerrainHeight(x, z);
      const baseScale = 0.45 + (i % 5) * 0.28;

      items.push({
        x,
        y: y + baseScale * 0.3,
        z,
        sx: baseScale * (1 + (i % 3) * 0.2),
        sy: baseScale * 0.72,
        sz: baseScale * (0.9 + ((i + 1) % 3) * 0.18),
        rx: (i * 0.4) % Math.PI,
        ry: (i * 1.1) % (Math.PI * 2),
        color: palette[items.length % palette.length],
      });
    }

    return items;
  }, []);

  const rockGeometry = useMemo(() => new THREE.DodecahedronGeometry(1, 0), []);
  const rockMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        roughness: 0.92,
        metalness: 0.05,
        flatShading: true,
      }),
    [],
  );

  useEffect(() => {
    const mesh = rockRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    rocks.forEach((r, idx) => {
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(r.rx, r.ry, 0);
      dummy.scale.set(r.sx, r.sy, r.sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, color.set(r.color));
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
    mesh.computeBoundingSphere();
  }, [rocks]);

  useEffect(() => {
    return () => {
      rockGeometry.dispose();
      rockMaterial.dispose();
    };
  }, [rockGeometry, rockMaterial]);

  return (
    <group name="world-props">
      {/* Instanced low-poly boulders */}
      <instancedMesh
        ref={rockRef}
        args={[rockGeometry, rockMaterial, rocks.length]}
        castShadow={shadowsEnabled}
        receiveShadow
      />

      {/* Scenic tranquil pond tucked off the eastern meadow */}
      <group position={[22, 0.03, 28]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[6.4, 18]} />
          <meshStandardMaterial color="#78716c" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[5.5, 18]} />
          <meshStandardMaterial
            color="#0ea5e9"
            roughness={0.18}
            metalness={0.25}
            transparent
            opacity={0.86}
          />
        </mesh>
      </group>
    </group>
  );
}
