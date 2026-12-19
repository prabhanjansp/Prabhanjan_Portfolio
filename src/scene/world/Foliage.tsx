import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getDistanceToRoadOrPlaza } from './roadPath';

interface TreePlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  phase: number;
  color: string;
}

interface GrassPlacement {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
}

function seededRandom(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const MAX_PINES = 85;
const MAX_BROADLEAF = 45;
const MAX_GRASS = 180;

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
  const grassRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { pines, broadleafs, grasses } = useMemo(() => {
    const rand = seededRandom(4219);
    const pineColors = ['#2d6a4f', '#357a5b', '#275d45', '#3d8361'];
    const leafColors = ['#4d9058', '#5da165', '#427d4c', '#68ab6c'];

    const pineList: TreePlacement[] = [];
    const broadList: TreePlacement[] = [];
    const grassList: GrassPlacement[] = [];

    const minX = WORLD_BOUNDS.minX - 24;
    const maxX = WORLD_BOUNDS.maxX + 24;
    const minZ = WORLD_BOUNDS.minZ - 12;
    const maxZ = WORLD_BOUNDS.maxZ + 12;

    let attempts = 0;
    while (
      (pineList.length < MAX_PINES || broadList.length < MAX_BROADLEAF) &&
      attempts < 2500
    ) {
      attempts += 1;
      const x = minX + rand() * (maxX - minX);
      const z = minZ + rand() * (maxZ - minZ);
      const clearance = getDistanceToRoadOrPlaza(x, z);
      if (clearance < 4.8) continue;

      const y = getTerrainHeight(x, z);
      if (y > 8.2) continue;

      const scale = 0.8 + rand() * 0.65;
      const rotY = rand() * Math.PI * 2;
      const phase = rand() * Math.PI * 2;

      if (rand() > 0.36 && pineList.length < MAX_PINES) {
        pineList.push({
          x,
          y,
          z,
          scale,
          rotY,
          phase,
          color: pineColors[pineList.length % pineColors.length],
        });
      } else if (broadList.length < MAX_BROADLEAF) {
        broadList.push({
          x,
          y,
          z,
          scale,
          rotY,
          phase,
          color: leafColors[broadList.length % leafColors.length],
        });
      }
    }

    let grassAttempts = 0;
    while (grassList.length < MAX_GRASS && grassAttempts < 2000) {
      grassAttempts += 1;
      const x = WORLD_BOUNDS.minX + rand() * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX);
      const z = WORLD_BOUNDS.minZ + rand() * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ);
      const clearance = getDistanceToRoadOrPlaza(x, z);
      if (clearance < 3.0) continue;

      const y = getTerrainHeight(x, z);
      if (y > 4.5) continue;

      grassList.push({
        x,
        y,
        z,
        scale: 0.7 + rand() * 0.7,
        rotY: rand() * Math.PI * 2,
      });
    }

    return { pines: pineList, broadleafs: broadList, grasses: grassList };
  }, []);

  const activePineCount = Math.max(
    1,
    Math.floor(pines.length * foliageMultiplier),
  );
  const activeBroadCount = Math.max(
    1,
    Math.floor(broadleafs.length * foliageMultiplier),
  );
  const activeGrassCount = Math.max(
    1,
    Math.floor(grasses.length * foliageMultiplier),
  );

  const geometries = useMemo(() => {
    const trunk = new THREE.CylinderGeometry(0.16, 0.28, 1.8, 6);
    const coneLow = new THREE.ConeGeometry(1.35, 2.5, 7);
    const coneHigh = new THREE.ConeGeometry(1.0, 2.1, 7);
    const broadTrunk = new THREE.CylinderGeometry(0.18, 0.3, 1.6, 6);
    const broadCrown = new THREE.IcosahedronGeometry(1.35, 0);
    const grassTuft = new THREE.ConeGeometry(0.24, 0.65, 4);
    return { trunk, coneLow, coneHigh, broadTrunk, broadCrown, grassTuft };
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
    return { bark, foliage, grass };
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

    if (broadleafTrunkRef.current && broadleafCrownRef.current) {
      for (let i = 0; i < activeBroadCount; i += 1) {
        const t = broadleafs[i];
        dummy.position.set(t.x, t.y + 0.8 * t.scale, t.z);
        dummy.rotation.set(0, t.rotY, 0);
        dummy.scale.setScalar(t.scale);
        dummy.updateMatrix();
        broadleafTrunkRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(t.x, t.y + 2.4 * t.scale, t.z);
        dummy.scale.set(t.scale * 1.05, t.scale * 0.9, t.scale * 1.05);
        dummy.updateMatrix();
        broadleafCrownRef.current.setMatrixAt(i, dummy.matrix);
        broadleafCrownRef.current.setColorAt(i, color.set(t.color));
      }
      broadleafTrunkRef.current.instanceMatrix.needsUpdate = true;
      broadleafCrownRef.current.instanceMatrix.needsUpdate = true;
      if (broadleafCrownRef.current.instanceColor) {
        broadleafCrownRef.current.instanceColor.needsUpdate = true;
      }
      broadleafTrunkRef.current.computeBoundingSphere();
      broadleafCrownRef.current.computeBoundingSphere();
    }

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
  }, [
    activeBroadCount,
    activeGrassCount,
    activePineCount,
    broadleafs,
    dummy,
    grasses,
    pines,
  ]);

  useFrame(({ clock }) => {
    if (isPaused || qualityPreset === 'low') return;
    const crownLow = pineCrownLowRef.current;
    const crownHigh = pineCrownHighRef.current;
    const broadCrown = broadleafCrownRef.current;
    if (!crownLow || !crownHigh || !broadCrown) return;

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

    for (let i = 0; i < activeBroadCount; i += 1) {
      const t = broadleafs[i];
      const sway = Math.sin(time * 1.15 + t.phase) * 0.026;
      dummy.position.set(t.x, t.y + 2.4 * t.scale, t.z);
      dummy.rotation.set(sway * 0.5, t.rotY, sway);
      dummy.scale.set(t.scale * 1.05, t.scale * 0.9, t.scale * 1.05);
      dummy.updateMatrix();
      broadCrown.setMatrixAt(i, dummy.matrix);
    }

    crownLow.instanceMatrix.needsUpdate = true;
    crownHigh.instanceMatrix.needsUpdate = true;
    broadCrown.instanceMatrix.needsUpdate = true;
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
        key={`grass-${activeGrassCount}`}
        ref={grassRef}
        args={[geometries.grassTuft, materials.grass, activeGrassCount]}
      />
    </group>
  );
}
