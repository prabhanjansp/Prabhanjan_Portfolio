import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface CloudPuff {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  speed: number;
}

const CLOUD_PUFF_COUNT = 28;
const WRAP_LIMIT = 140;

export function AtmosphereClouds() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const puffs = useMemo<CloudPuff[]>(() => {
    const list: CloudPuff[] = [];
    for (let i = 0; i < CLOUD_PUFF_COUNT; i += 1) {
      const clusterIndex = Math.floor(i / 2);
      const isSecondary = i % 2 === 1;
      const baseX = ((clusterIndex * 37) % 240) - 120;
      const baseZ = ((clusterIndex * 53) % 200) - 105;
      const baseY = 34 + (clusterIndex % 5) * 3.8;

      list.push({
        x: baseX + (isSecondary ? 4.2 : 0),
        y: baseY + (isSecondary ? -0.9 : 0),
        z: baseZ + (isSecondary ? 2.1 : 0),
        scaleX: isSecondary ? 5.2 : 7.5,
        scaleY: isSecondary ? 1.8 : 2.4,
        scaleZ: isSecondary ? 3.8 : 4.8,
        speed: 0.65 + (clusterIndex % 4) * 0.22,
      });
    }
    return list;
  }, []);

  const geometry = useMemo(() => new THREE.DodecahedronGeometry(1, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fafafa',
        roughness: 0.9,
        metalness: 0.0,
        flatShading: true,
        transparent: true,
        opacity: 0.88,
      }),
    [],
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    puffs.forEach((puff, idx) => {
      dummy.position.set(puff.x, puff.y, puff.z);
      dummy.scale.set(puff.scaleX, puff.scaleY, puff.scaleZ);
      dummy.rotation.set(0, idx * 0.5, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [dummy, puffs]);

  useFrame((_, delta) => {
    if (isPaused) return;
    const mesh = meshRef.current;
    if (!mesh) return;

    const clampedDelta = Math.min(delta, 0.05);

    for (let i = 0; i < puffs.length; i += 1) {
      const puff = puffs[i];
      puff.x += puff.speed * clampedDelta;
      if (puff.x > WRAP_LIMIT) {
        puff.x = -WRAP_LIMIT;
      }

      dummy.position.set(puff.x, puff.y, puff.z);
      dummy.scale.set(puff.scaleX, puff.scaleY, puff.scaleZ);
      dummy.rotation.set(0, i * 0.5, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <instancedMesh
      ref={meshRef}
      name="atmosphere-clouds"
      args={[geometry, material, CLOUD_PUFF_COUNT]}
      frustumCulled={false}
    />
  );
}
