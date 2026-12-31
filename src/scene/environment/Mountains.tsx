import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

interface MountainSpec {
  x: number;
  y: number;
  z: number;
  scaleXZ: number;
  scaleY: number;
  rotationY: number;
  color: string;
}

const MOUNTAIN_COUNT = 56;

export function Mountains() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const specs = useMemo<MountainSpec[]>(() => {
    const palette = ['#3f3f46', '#52525b', '#27272a', '#57534e', '#44403c'];
    const items: MountainSpec[] = [];

    for (let i = 0; i < MOUNTAIN_COUNT; i += 1) {
      const angle = (i / MOUNTAIN_COUNT) * Math.PI * 2;
      const radialWave = Math.sin(i * 2.37) * 28;
      const radius = 192 + radialWave;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius * 1.08 - 6;
      const scaleXZ = 24 + ((i * 7) % 18);
      const scaleY = 28 + ((i * 11) % 34);

      items.push({
        x,
        y: scaleY * 0.42,
        z,
        scaleXZ,
        scaleY,
        rotationY: (i * 0.91) % (Math.PI * 2),
        color: palette[i % palette.length],
      });
    }
    return items;
  }, []);

  const geometry = useMemo(() => new THREE.ConeGeometry(1, 1, 6, 1), []);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        roughness: 0.95,
        metalness: 0.05,
        flatShading: true,
      }),
    [],
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    specs.forEach((spec, index) => {
      dummy.position.set(spec.x, spec.y, spec.z);
      dummy.rotation.set(0, spec.rotationY, 0);
      dummy.scale.set(spec.scaleXZ, spec.scaleY, spec.scaleXZ);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, color.set(spec.color));
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [specs]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <instancedMesh
      ref={meshRef}
      name="distant-mountains"
      args={[geometry, material, MOUNTAIN_COUNT]}
      frustumCulled={false}
    />
  );
}
