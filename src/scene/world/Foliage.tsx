import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getDistanceToNatureClearings } from './roadPath';

interface TreePlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  phase: number;
  color: string;
}

interface MeadowPlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  color: string;
}

function seededRandom(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const MAX_PINES = 220;
const MAX_BROADLEAF = 115;
const MAX_AUTUMN = 68;
const MAX_GRASS = 420;
const MAX_FLOWERS = 260;

export function Foliage() {
  const foliageMultiplier = usePortfolioStore(
    (state) => state.qualitySettings.foliageMultiplier,
  );
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const qualityPreset = usePortfolioStore((state) => state.qualityPreset);

  const pineTrunkRef = useRef<THREE.InstancedMesh>(null);
  const pineCrownLowRef = useRef<THREE.InstancedMesh>(null);
  const pineCrownHighRef = useRef<THREE.InstancedMesh>(null);
  const broadleafTrunkRef = useRef<THREE.InstancedMesh>(null);
  const broadleafCrownRef = useRef<THREE.InstancedMesh>(null);
  const autumnTrunkRef = useRef<THREE.InstancedMesh>(null);
  const autumnCrownRef = useRef<THREE.InstancedMesh>(null);
  const grassRef = useRef<THREE.InstancedMesh>(null);
  const flowerStemRef = useRef<THREE.InstancedMesh>(null);
  const flowerBloomRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { pines, broadleafs, autumns, grasses, flowers } = useMemo(() => {
    const rand = seededRandom(4219);
    const pineColors = ['#2d6a4f', '#357a5b', '#275d45', '#3d8361', '#22543d'];
    const leafColors = ['#4d9058', '#5da165', '#427d4c', '#68ab6c'];
    const autumnColors = ['#f59e0b', '#fb923c', '#f97316', '#eab308', '#34d399'];
    const flowerColors = ['#fbbf24', '#f97316', '#f4f4f5', '#38bdf8', '#a7f3d0'];

    const pineList: TreePlacement[] = [];
    const broadList: TreePlacement[] = [];
    const autumnList: TreePlacement[] = [];
    const grassList: MeadowPlacement[] = [];
    const flowerList: MeadowPlacement[] = [];

    const minX = WORLD_BOUNDS.minX - 42;
    const maxX = WORLD_BOUNDS.maxX + 42;
    const minZ = WORLD_BOUNDS.minZ - 32;
    const maxZ = WORLD_BOUNDS.maxZ + 32;

    let attempts = 0;
    while (
      (pineList.length < MAX_PINES ||
        broadList.length < MAX_BROADLEAF ||
        autumnList.length < MAX_AUTUMN) &&
      attempts < 9000
    ) {
      attempts += 1;
      const x = minX + rand() * (maxX - minX);
      const z = minZ + rand() * (maxZ - minZ);
      const clearance = getDistanceToNatureClearings(x, z);
      if (clearance < 4.5) continue;

      const y = getTerrainHeight(x, z);
      if (y > 18) continue;

      const scale = 0.85 + rand() * 0.9;
      const rotY = rand() * Math.PI * 2;
      const phase = rand() * Math.PI * 2;
      const roll = rand();

      if (roll > 0.44 && pineList.length < MAX_PINES) {
        pineList.push({
          x,
          y,
          z,
          scale,
          rotY,
          phase,
          color: pineColors[pineList.length % pineColors.length],
        });
      } else if (roll > 0.16 && broadList.length < MAX_BROADLEAF) {
        broadList.push({
          x,
          y,
          z,
          scale,
          rotY,
          phase,
          color: leafColors[broadList.length % leafColors.length],
        });
      } else if (autumnList.length < MAX_AUTUMN) {
        autumnList.push({
          x,
          y,
          z,
          scale: scale * 0.95,
          rotY,
          phase,
          color: autumnColors[autumnList.length % autumnColors.length],
        });
      }
    }

    let grassAttempts = 0;
    while (grassList.length < MAX_GRASS && grassAttempts < 6000) {
      grassAttempts += 1;
      const x =
        WORLD_BOUNDS.minX - 18 + rand() * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX + 36);
      const z =
        WORLD_BOUNDS.minZ - 14 + rand() * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ + 28);
      const clearance = getDistanceToNatureClearings(x, z);
      if (clearance < 2.2) continue;

      const y = getTerrainHeight(x, z);
      if (y > 10) continue;

      grassList.push({
        x,
        y,
        z,
        scale: 0.72 + rand() * 0.8,
        rotY: rand() * Math.PI * 2,
        color: '#65a35d',
      });
    }

    let flowerAttempts = 0;
    while (flowerList.length < MAX_FLOWERS && flowerAttempts < 5000) {
      flowerAttempts += 1;
      const x =
        WORLD_BOUNDS.minX + rand() * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX);
      const z =
        WORLD_BOUNDS.minZ + rand() * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ);
      const clearance = getDistanceToNatureClearings(x, z);
      if (clearance < 1.8) continue;

      const y = getTerrainHeight(x, z);
      if (y > 7.5) continue;

      flowerList.push({
        x,
        y,
        z,
        scale: 0.8 + rand() * 0.65,
        rotY: rand() * Math.PI * 2,
        color: flowerColors[flowerList.length % flowerColors.length],
      });
    }

    return {
      pines: pineList,
      broadleafs: broadList,
      autumns: autumnList,
      grasses: grassList,
      flowers: flowerList,
    };
  }, []);

  const activePineCount = Math.max(
    1,
    Math.floor(pines.length * foliageMultiplier),
  );
  const activeBroadCount = Math.max(
    1,
    Math.floor(broadleafs.length * foliageMultiplier),
  );
  const activeAutumnCount = Math.max(
    1,
    Math.floor(autumns.length * foliageMultiplier),
  );
  const activeGrassCount = Math.max(
    1,
    Math.floor(grasses.length * foliageMultiplier),
  );
  const activeFlowerCount = Math.max(
    1,
    Math.floor(flowers.length * foliageMultiplier),
  );

  const geometries = useMemo(() => {
    const trunk = new THREE.CylinderGeometry(0.16, 0.28, 1.8, 6);
    const coneLow = new THREE.ConeGeometry(1.35, 2.5, 7);
    const coneHigh = new THREE.ConeGeometry(1.0, 2.1, 7);
    const broadTrunk = new THREE.CylinderGeometry(0.18, 0.3, 1.6, 6);
    const broadCrown = new THREE.IcosahedronGeometry(1.35, 0);
    const grassTuft = new THREE.ConeGeometry(0.24, 0.65, 4);
    const flowerStem = new THREE.CylinderGeometry(0.03, 0.04, 0.34, 5);
    const flowerBloom = new THREE.DodecahedronGeometry(0.14, 0);
    return {
      trunk,
      coneLow,
      coneHigh,
      broadTrunk,
      broadCrown,
      grassTuft,
      flowerStem,
      flowerBloom,
    };
  }, []);

  const materials = useMemo(() => {
    const bark = new THREE.MeshStandardMaterial({
      color: '#6b4f3b',
      roughness: 0.92,
      flatShading: true,
    });
    const foliage = new THREE.MeshStandardMaterial({
      roughness: 0.85,
      metalness: 0.02,
      flatShading: true,
    });
    const grass = new THREE.MeshStandardMaterial({
      color: '#65a35d',
      roughness: 0.88,
      flatShading: true,
    });
    const stem = new THREE.MeshStandardMaterial({
      color: '#4d7c0f',
      roughness: 0.86,
      flatShading: true,
    });
    const bloom = new THREE.MeshStandardMaterial({
      roughness: 0.65,
      metalness: 0.04,
      flatShading: true,
    });
    return { bark, foliage, grass, stem, bloom };
  }, []);

  useEffect(() => {
    const color = new THREE.Color();

    if (pineTrunkRef.current && pineCrownLowRef.current && pineCrownHighRef.current) {
      for (let i = 0; i < activePineCount; i += 1) {
        const t = pines[i];
        dummy.position.set(t.x, t.y + 0.9 * t.scale, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        pineTrunkRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, t.y + 2.5 * t.scale, t.z);
        dummy.updateMatrix();
        pineCrownLowRef.current.setMatrixAt(i, dummy.matrix);
        pineCrownLowRef.current.setColorAt(i, color.set(t.color));

        dummy.position.set(t.x, t.y + 3.85 * t.scale, t.z);
        dummy.updateMatrix();
        pineCrownHighRef.current.setMatrixAt(i, dummy.matrix);
        pineCrownHighRef.current.setColorAt(i, color.set(t.color));
      }
      pineTrunkRef.current.instanceMatrix.needsUpdate = true;
      pineCrownLowRef.current.instanceMatrix.needsUpdate = true;
      pineCrownHighRef.current.instanceMatrix.needsUpdate = true;
      if (pineCrownLowRef.current.instanceColor) {
        pineCrownLowRef.current.instanceColor.needsUpdate = true;
      }
      if (pineCrownHighRef.current.instanceColor) {
        pineCrownHighRef.current.instanceColor.needsUpdate = true;
      }
      pineTrunkRef.current.computeBoundingSphere();
      pineCrownLowRef.current.computeBoundingSphere();
      pineCrownHighRef.current.computeBoundingSphere();
    }

    const populateRoundTrees = (
      trunkMesh: THREE.InstancedMesh | null,
      crownMesh: THREE.InstancedMesh | null,
      items: TreePlacement[],
      count: number,
    ) => {
      if (!trunkMesh || !crownMesh) return;
      for (let i = 0; i < count; i += 1) {
        const t = items[i];
        dummy.position.set(t.x, t.y + 0.8 * t.scale, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        trunkMesh.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, t.y + 2.4 * t.scale, t.z);
        dummy.scale.set(t.scale * 1.05, t.scale * 0.9, t.scale * 1.05);
        dummy.updateMatrix();
        crownMesh.setMatrixAt(i, dummy.matrix);
        crownMesh.setColorAt(i, color.set(t.color));
      }
      trunkMesh.instanceMatrix.needsUpdate = true;
      crownMesh.instanceMatrix.needsUpdate = true;
      if (crownMesh.instanceColor) {
        crownMesh.instanceColor.needsUpdate = true;
      }
      trunkMesh.computeBoundingSphere();
      crownMesh.computeBoundingSphere();
    };

    populateRoundTrees(
      broadleafTrunkRef.current,
      broadleafCrownRef.current,
      broadleafs,
      activeBroadCount,
    );
    populateRoundTrees(
      autumnTrunkRef.current,
      autumnCrownRef.current,
      autumns,
      activeAutumnCount,
    );

    if (grassRef.current) {
      for (let i = 0; i < activeGrassCount; i += 1) {
        const g = grasses[i];
        dummy.position.set(g.x, g.y + 0.25 * g.scale, g.z);
        dummy.rotation.set(0, g.rotY, 0);
        dummy.scale.setScalar(g.scale);
        dummy.updateMatrix();
        grassRef.current.setMatrixAt(i, dummy.matrix);
      }
      grassRef.current.instanceMatrix.needsUpdate = true;
      grassRef.current.computeBoundingSphere();
    }

    if (flowerStemRef.current && flowerBloomRef.current) {
      for (let i = 0; i < activeFlowerCount; i += 1) {
        const f = flowers[i];
        dummy.position.set(f.x, f.y + 0.16 * f.scale, f.z);
        dummy.rotation.set(0, f.rotY, 0);
        dummy.scale.setScalar(f.scale);
        dummy.updateMatrix();
        flowerStemRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(f.x, f.y + 0.36 * f.scale, f.z);
        dummy.scale.set(f.scale * 1.15, f.scale * 0.72, f.scale * 1.15);
        dummy.updateMatrix();
        flowerBloomRef.current.setMatrixAt(i, dummy.matrix);
        flowerBloomRef.current.setColorAt(i, color.set(f.color));
      }
      flowerStemRef.current.instanceMatrix.needsUpdate = true;
      flowerBloomRef.current.instanceMatrix.needsUpdate = true;
      if (flowerBloomRef.current.instanceColor) {
        flowerBloomRef.current.instanceColor.needsUpdate = true;
      }
      flowerStemRef.current.computeBoundingSphere();
      flowerBloomRef.current.computeBoundingSphere();
    }
  }, [
    activeAutumnCount,
    activeBroadCount,
    activeFlowerCount,
    activeGrassCount,
    activePineCount,
    autumns,
    broadleafs,
    dummy,
    flowers,
    grasses,
    pines,
  ]);

  useFrame(({ clock }) => {
    if (isPaused || qualityPreset === 'low') return;
    const crownLow = pineCrownLowRef.current;
    const crownHigh = pineCrownHighRef.current;
    const broadCrown = broadleafCrownRef.current;
    const autumnCrown = autumnCrownRef.current;
    if (!crownLow || !crownHigh || !broadCrown || !autumnCrown) return;

    const time = clock.getElapsedTime();

    for (let i = 0; i < activePineCount; i += 1) {
      const t = pines[i];
      const sway = Math.sin(time * 1.35 + t.phase) * 0.032;

      dummy.position.set(t.x, t.y + 2.5 * t.scale, t.z);
      dummy.rotation.set(sway * 0.6, t.rotY, sway);
      dummy.scale.setScalar(t.scale);
      dummy.updateMatrix();
      crownLow.setMatrixAt(i, dummy.matrix);

      dummy.position.set(t.x, t.y + 3.85 * t.scale, t.z);
      dummy.rotation.set(sway * 0.8, t.rotY, sway * 1.25);
      dummy.updateMatrix();
      crownHigh.setMatrixAt(i, dummy.matrix);
    }

    const animateCanopy = (
      mesh: THREE.InstancedMesh,
      items: TreePlacement[],
      count: number,
    ) => {
      for (let i = 0; i < count; i += 1) {
        const t = items[i];
        const sway = Math.sin(time * 1.15 + t.phase) * 0.028;
        dummy.position.set(t.x, t.y + 2.4 * t.scale, t.z);
        dummy.rotation.set(sway * 0.5, t.rotY, sway);
        dummy.scale.set(t.scale * 1.05, t.scale * 0.9, t.scale * 1.05);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    animateCanopy(broadCrown, broadleafs, activeBroadCount);
    animateCanopy(autumnCrown, autumns, activeAutumnCount);

    crownLow.instanceMatrix.needsUpdate = true;
    crownHigh.instanceMatrix.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  return (
    <group name="world-foliage">
      <instancedMesh
        key={`pine-trunk-${activePineCount}`}
        ref={pineTrunkRef}
        args={[geometries.trunk, materials.bark, activePineCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />
      <instancedMesh
        key={`pine-low-${activePineCount}`}
        ref={pineCrownLowRef}
        args={[geometries.coneLow, materials.foliage, activePineCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />
      <instancedMesh
        key={`pine-high-${activePineCount}`}
        ref={pineCrownHighRef}
        args={[geometries.coneHigh, materials.foliage, activePineCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />

      <instancedMesh
        key={`broad-trunk-${activeBroadCount}`}
        ref={broadleafTrunkRef}
        args={[geometries.broadTrunk, materials.bark, activeBroadCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />
      <instancedMesh
        key={`broad-crown-${activeBroadCount}`}
        ref={broadleafCrownRef}
        args={[geometries.broadCrown, materials.foliage, activeBroadCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />

      <instancedMesh
        key={`autumn-trunk-${activeAutumnCount}`}
        ref={autumnTrunkRef}
        args={[geometries.broadTrunk, materials.bark, activeAutumnCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />
      <instancedMesh
        key={`autumn-crown-${activeAutumnCount}`}
        ref={autumnCrownRef}
        args={[geometries.broadCrown, materials.foliage, activeAutumnCount]}
        castShadow={shadowsEnabled}
        receiveShadow
      />

      <instancedMesh
        key={`grass-${activeGrassCount}`}
        ref={grassRef}
        args={[geometries.grassTuft, materials.grass, activeGrassCount]}
      />

      <instancedMesh
        key={`flower-stem-${activeFlowerCount}`}
        ref={flowerStemRef}
        args={[geometries.flowerStem, materials.stem, activeFlowerCount]}
      />
      <instancedMesh
        key={`flower-bloom-${activeFlowerCount}`}
        ref={flowerBloomRef}
        args={[geometries.flowerBloom, materials.bloom, activeFlowerCount]}
      />
    </group>
  );
}
