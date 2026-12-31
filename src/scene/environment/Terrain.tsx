import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { NATURE_LANDMARKS } from '@/data/world';
import { clamp } from '@/utils/math';
import { getTerrainHeight } from './terrainHeight';

export function Terrain() {
  const geometry = useMemo(() => {
    const base = new THREE.PlaneGeometry(480, 500, 128, 134);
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
    const sunlitMeadow = new THREE.Color('#6ea159');
    const shoreSand = new THREE.Color('#8c826b');
    const slopeColor = new THREE.Color('#6f7d65');
    const peakColor = new THREE.Color('#80857e');
    const tempColor = new THREE.Color();

    for (let i = 0; i < fPos.count; i += 1) {
      const x = fPos.getX(i);
      const y = fPos.getY(i);
      const z = fPos.getZ(i);

      const meadowNoise =
        (Math.sin(x * 0.08) * Math.cos(z * 0.08) + 1) * 0.5;
      const warmPatch =
        (Math.sin(x * 0.045 + 1.4) * Math.sin(z * 0.052 - 0.7) + 1) * 0.5;

      tempColor.copy(valleyColor).lerp(meadowColor, meadowNoise * 0.7);
      if (warmPatch > 0.58) {
        tempColor.lerp(sunlitMeadow, (warmPatch - 0.58) * 1.4);
      }

      // Subtle warm pebble shore halo around lakes & meandering stream
      const { eastLake, westLagoon } = NATURE_LANDMARKS;
      const eastShore = Math.hypot(x - eastLake.x, z - eastLake.z);
      const westShore = Math.hypot(x - westLagoon.x, z - westLagoon.z);
      const minShore = Math.min(eastShore, westShore);
      if (minShore < 13.5 && y < 0.35) {
        const shoreT = clamp(1 - (minShore - 8.5) / 5.0, 0, 1);
        tempColor.lerp(shoreSand, shoreT * 0.72);
      }

      if (y > 1.4) {
        const slopeT = clamp((y - 1.4) / 5.5, 0, 1);
        tempColor.lerp(slopeColor, slopeT);
      }
      if (y > 6.8) {
        const peakT = clamp((y - 6.8) / 6.2, 0, 1);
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
