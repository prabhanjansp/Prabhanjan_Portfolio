import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { ROAD_SAMPLES, ROAD_WIDTH } from './roadPath';

interface LampPost {
  x: number;
  z: number;
  rotY: number;
  bulbX: number;
  bulbZ: number;
}

export function Streetlights() {
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const qualityPreset = usePortfolioStore((state) => state.qualityPreset);

  const baseRef = useRef<THREE.InstancedMesh>(null);
  const poleRef = useRef<THREE.InstancedMesh>(null);
  const armRef = useRef<THREE.InstancedMesh>(null);
  const capRef = useRef<THREE.InstancedMesh>(null);
  const lanternRef = useRef<THREE.InstancedMesh>(null);
  const lightConeRef = useRef<THREE.InstancedMesh>(null);
  const groundPoolRef = useRef<THREE.InstancedMesh>(null);

  const posts = useMemo<LampPost[]>(() => {
    const result: LampPost[] = [];
    const lateralOffset = ROAD_WIDTH * 0.5 + 0.9;

    for (let i = 6; i < ROAD_SAMPLES.length - 5; i += 9) {
      const s = ROAD_SAMPLES[i];
      const side = result.length % 2 === 0 ? 1 : -1;
      const x = s.x + s.nx * lateralOffset * side;
      const z = s.z + s.nz * lateralOffset * side;

      const inwardX = -s.nx * side;
      const inwardZ = -s.nz * side;
      const rotY = Math.atan2(inwardX, inwardZ);

      result.push({
        x,
        z,
        rotY,
        bulbX: x + inwardX * 0.78,
        bulbZ: z + inwardZ * 0.78,
      });
    }

    return result;
  }, []);

  const geometries = useMemo(() => {
    return {
      base: new THREE.CylinderGeometry(0.16, 0.22, 0.45, 8),
      pole: new THREE.CylinderGeometry(0.075, 0.12, 3.8, 8),
      arm: new THREE.BoxGeometry(0.1, 0.1, 0.95),
      cap: new THREE.ConeGeometry(0.32, 0.22, 6),
      lantern: new THREE.DodecahedronGeometry(0.24, 0),
      lightCone: new THREE.ConeGeometry(2.1, 3.45, 16, 1, true),
      groundPool: new THREE.CircleGeometry(2.85, 20),
    };
  }, []);

  const materials = useMemo(() => {
    return {
      metal: new THREE.MeshStandardMaterial({
        color: '#18181b',
        roughness: 0.45,
        metalness: 0.65,
      }),
      lantern: new THREE.MeshStandardMaterial({
        color: '#fef3c7',
        emissive: '#fb923c',
        emissiveIntensity: 0.55,
        roughness: 0.2,
      }),
      lightCone: new THREE.MeshBasicMaterial({
        color: '#fed7aa',
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      groundPool: new THREE.MeshBasicMaterial({
        color: '#fdba74',
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
      }),
    };
  }, []);

  useEffect(() => {
    materials.lantern.emissiveIntensity =
      atmosphereMood === 'night'
        ? 3.1
        : atmosphereMood === 'golden'
          ? 2.2
          : 0.45;
    materials.lightCone.opacity =
      atmosphereMood === 'night'
        ? 0.085
        : atmosphereMood === 'golden'
          ? 0.04
          : 0.0;
    materials.groundPool.opacity =
      atmosphereMood === 'night'
        ? 0.3
        : atmosphereMood === 'golden'
          ? 0.15
          : 0.0;
  }, [
    atmosphereMood,
    materials.groundPool,
    materials.lantern,
    materials.lightCone,
  ]);

  useEffect(() => {
    if (
      !baseRef.current ||
      !poleRef.current ||
      !armRef.current ||
      !capRef.current ||
      !lanternRef.current
    ) {
      return;
    }

    const dummy = new THREE.Object3D();

    posts.forEach((post, idx) => {
      dummy.position.set(post.x, 0.225, post.z);
      dummy.rotation.set(0, post.rotY, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      baseRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(post.x, 1.9, post.z);
      dummy.rotation.set(0, post.rotY, 0);
      dummy.updateMatrix();
      poleRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(
        (post.x + post.bulbX) * 0.5,
        3.78,
        (post.z + post.bulbZ) * 0.5,
      );
      dummy.rotation.set(0, post.rotY, 0);
      dummy.updateMatrix();
      armRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(post.bulbX, 3.72, post.bulbZ);
      dummy.rotation.set(0, post.rotY, 0);
      dummy.updateMatrix();
      capRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(post.bulbX, 3.52, post.bulbZ);
      dummy.rotation.set(0, post.rotY, 0);
      dummy.updateMatrix();
      lanternRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(post.bulbX, 1.76, post.bulbZ);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      lightConeRef.current?.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(post.bulbX, 0.048, post.bulbZ);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      groundPoolRef.current?.setMatrixAt(idx, dummy.matrix);
    });

    baseRef.current.instanceMatrix.needsUpdate = true;
    poleRef.current.instanceMatrix.needsUpdate = true;
    armRef.current.instanceMatrix.needsUpdate = true;
    capRef.current.instanceMatrix.needsUpdate = true;
    lanternRef.current.instanceMatrix.needsUpdate = true;
    baseRef.current.computeBoundingSphere();
    poleRef.current.computeBoundingSphere();
    armRef.current.computeBoundingSphere();
    capRef.current.computeBoundingSphere();
    lanternRef.current.computeBoundingSphere();

    if (lightConeRef.current) {
      lightConeRef.current.instanceMatrix.needsUpdate = true;
      lightConeRef.current.computeBoundingSphere();
    }
    if (groundPoolRef.current) {
      groundPoolRef.current.instanceMatrix.needsUpdate = true;
      groundPoolRef.current.computeBoundingSphere();
    }
  }, [posts]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  const maxLights =
    qualityPreset === 'high' ? 8 : qualityPreset === 'medium' ? 6 : 3;

  const keyLightPosts = useMemo(() => {
    if (atmosphereMood !== 'night' && atmosphereMood !== 'golden') {
      return [];
    }
    const step = Math.max(1, Math.floor(posts.length / maxLights));
    return posts.filter((_, idx) => idx % step === 0).slice(0, maxLights);
  }, [atmosphereMood, maxLights, posts]);

  return (
    <group name="road-streetlights">
      <instancedMesh
        ref={baseRef}
        args={[geometries.base, materials.metal, posts.length]}
        castShadow={shadowsEnabled}
      />
      <instancedMesh
        ref={poleRef}
        args={[geometries.pole, materials.metal, posts.length]}
        castShadow={shadowsEnabled}
      />
      <instancedMesh
        ref={armRef}
        args={[geometries.arm, materials.metal, posts.length]}
      />
      <instancedMesh
        ref={capRef}
        args={[geometries.cap, materials.metal, posts.length]}
      />
      <instancedMesh
        ref={lanternRef}
        args={[geometries.lantern, materials.lantern, posts.length]}
      />
      <instancedMesh
        ref={lightConeRef}
        args={[geometries.lightCone, materials.lightCone, posts.length]}
        visible={atmosphereMood !== 'day'}
      />
      <instancedMesh
        ref={groundPoolRef}
        args={[geometries.groundPool, materials.groundPool, posts.length]}
        visible={atmosphereMood !== 'day'}
      />

      {keyLightPosts.map((post, idx) => (
        <pointLight
          key={`lamp-glow-${idx}`}
          position={[post.bulbX, 3.35, post.bulbZ]}
          color="#fb923c"
          intensity={atmosphereMood === 'night' ? 11 : 7}
          distance={22}
          decay={2}
        />
      ))}
    </group>
  );
}
