import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { DESTINATIONS } from '@/data/world';
import {
  CURB_WIDTH,
  ROAD_SAMPLES,
  ROAD_WIDTH,
  getNearestRoadSample,
} from './roadPath';

function createRibbonGeometry(
  halfInnerOffset: number,
  halfOuterOffset: number,
  yOffset: number,
): THREE.BufferGeometry {
  const count = ROAD_SAMPLES.length;
  const positions = new Float32Array(count * 2 * 3);
  const uvs = new Float32Array(count * 2 * 2);
  const indices: number[] = [];

  for (let i = 0; i < count; i += 1) {
    const s = ROAD_SAMPLES[i];
    const vCoord = s.t * 40;

    const lx = s.x + s.nx * halfInnerOffset;
    const lz = s.z + s.nz * halfInnerOffset;
    const rx = s.x + s.nx * halfOuterOffset;
    const rz = s.z + s.nz * halfOuterOffset;

    const basePos = i * 6;
    positions[basePos] = lx;
    positions[basePos + 1] = yOffset;
    positions[basePos + 2] = lz;
    positions[basePos + 3] = rx;
    positions[basePos + 4] = yOffset;
    positions[basePos + 5] = rz;

    const baseUv = i * 4;
    uvs[baseUv] = 0;
    uvs[baseUv + 1] = vCoord;
    uvs[baseUv + 2] = 1;
    uvs[baseUv + 3] = vCoord;

    if (i < count - 1) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

const DASH_STEP = 4;

export function WindingRoad() {
  const dashRef = useRef<THREE.InstancedMesh>(null);
  const halfWidth = ROAD_WIDTH * 0.5;

  const { roadGeom, leftCurbGeom, rightCurbGeom, dashGeom, dashMat } =
    useMemo(() => {
      return {
        roadGeom: createRibbonGeometry(-halfWidth, halfWidth, 0.03),
        leftCurbGeom: createRibbonGeometry(
          -halfWidth - CURB_WIDTH,
          -halfWidth,
          0.055,
        ),
        rightCurbGeom: createRibbonGeometry(
          halfWidth,
          halfWidth + CURB_WIDTH,
          0.055,
        ),
        dashGeom: new THREE.BoxGeometry(0.18, 0.02, 1.05),
        dashMat: new THREE.MeshStandardMaterial({
          color: '#e4e4e7',
          roughness: 0.7,
          metalness: 0.05,
        }),
      };
    }, [halfWidth]);

  const dashSamples = useMemo(
    () => ROAD_SAMPLES.filter((_, idx) => idx % DASH_STEP === 2),
    [],
  );

  const plazaConnectors = useMemo(() => {
    return DESTINATIONS.map((dest) => {
      const nearest = getNearestRoadSample(dest.position[0], dest.position[2]);
      const dx = dest.position[0] - nearest.x;
      const dz = dest.position[2] - nearest.z;
      const length = Math.hypot(dx, dz);
      const angle = Math.atan2(dx, dz);
      const midX = (dest.position[0] + nearest.x) * 0.5;
      const midZ = (dest.position[2] + nearest.z) * 0.5;

      return {
        id: dest.id,
        position: dest.position,
        radius: dest.interactionRadius * 0.72,
        themeColor: dest.themeColor,
        connectorX: midX,
        connectorZ: midZ,
        connectorLength: length,
        connectorAngle: angle,
      };
    });
  }, []);

  useEffect(() => {
    const mesh = dashRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    dashSamples.forEach((s, idx) => {
      dummy.position.set(s.x, 0.042, s.z);
      dummy.rotation.set(0, Math.atan2(s.tx, s.tz), 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [dashSamples]);

  useEffect(() => {
    return () => {
      roadGeom.dispose();
      leftCurbGeom.dispose();
      rightCurbGeom.dispose();
      dashGeom.dispose();
      dashMat.dispose();
    };
  }, [dashGeom, dashMat, leftCurbGeom, rightCurbGeom, roadGeom]);

  return (
    <group name="winding-road-system">
      {/* Main road surface */}
      <mesh geometry={roadGeom} receiveShadow>
        <meshStandardMaterial
          color="#27272a"
          roughness={0.88}
          metalness={0.08}
        />
      </mesh>

      {/* Road stone curbs */}
      <mesh geometry={leftCurbGeom} receiveShadow castShadow>
        <meshStandardMaterial color="#a1a1aa" roughness={0.82} metalness={0.06} />
      </mesh>
      <mesh geometry={rightCurbGeom} receiveShadow castShadow>
        <meshStandardMaterial color="#a1a1aa" roughness={0.82} metalness={0.06} />
      </mesh>

      {/* Center lane guide markers */}
      <instancedMesh
        ref={dashRef}
        args={[dashGeom, dashMat, dashSamples.length]}
        receiveShadow
      />

      {/* Destination plazas and spur paths */}
      {plazaConnectors.map((plaza) => (
        <group key={plaza.id}>
          {plaza.connectorLength > 0.5 && (
            <mesh
              position={[plaza.connectorX, 0.026, plaza.connectorZ]}
              rotation={[0, plaza.connectorAngle, 0]}
              receiveShadow
            >
              <boxGeometry args={[2.6, 0.04, plaza.connectorLength]} />
              <meshStandardMaterial color="#3f3f46" roughness={0.88} />
            </mesh>
          )}

          {/* Circular stone plaza foundation */}
          <mesh
            position={[plaza.position[0], 0.028, plaza.position[2]]}
            receiveShadow
          >
            <cylinderGeometry args={[plaza.radius, plaza.radius + 0.35, 0.06, 24]} />
            <meshStandardMaterial color="#3f3f46" roughness={0.85} metalness={0.08} />
          </mesh>

          {/* Destination accent ring */}
          <mesh
            position={[plaza.position[0], 0.062, plaza.position[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[plaza.radius - 0.35, plaza.radius - 0.12, 32]} />
            <meshStandardMaterial
              color={plaza.themeColor}
              emissive={plaza.themeColor}
              emissiveIntensity={0.48}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
