import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { clamp } from '@/utils/math';
import { getTerrainHeight } from './terrainHeight';

export function Terrain() {
  const geometry = useMemo(() => {
    const base = new THREE.PlaneGeometry(240, 260, 84, 92);
    base.rotateX(-Math.PI / 2);

    const pos = base.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);
    }

    const faceted = base.toNonIndexed();
    base.dispose();
    faceted.computeVertexNormals();

    const fPos = faceted.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(fPos.count * 3);

    const valleyColor = new THREE.Color('#4a7c52');
    const meadowColor = new THREE.Color('#5d915c');
    const slopeColor = new THREE.Color('#6f7d65');
    const peakColor = new THREE.Color('#80857e');
    const tempColor = new THREE.Color();

    for (let i = 0; i < fPos.count; i += 1) {
      const x = fPos.getX(i);
      const y = fPos.getY(i);
      const z = fPos.getZ(i);

      const subtleVariation = (Math.sin(x * 0.14) * Math.cos(z * 0.14) + 1) * 0.5;
      tempColor.copy(valleyColor).lerp(meadowColor, subtleVariation * 0.65);

      if (y > 0.6) {
        const slopeT = clamp((y - 0.6) / 4.5, 0, 1);
        tempColor.lerp(slopeColor, slopeT);
      }
      if (y > 4.8) {
        const peakT = clamp((y - 4.8) / 4.2, 0, 1);
        tempColor.lerp(peakColor, peakT);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    faceted.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return faceted;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return (
    <mesh name="world-terrain" geometry={geometry} receiveShadow>
      <meshStandardMaterial
        vertexColors
        roughness={0.92}
        metalness={0.04}
        flatShading
      />
    </mesh>
  );
}
