import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NATURE_LANDMARKS, WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getDistanceToNatureClearings } from './roadPath';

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

interface MushroomSpec {
  x: number;
  y: number;
  z: number;
  scale: number;
  color: string;
}

const ROCK_COUNT = 125;
const MUSHROOM_COUNT = 48;
const KOI_COLORS = ['#f97316', '#f4f4f5', '#f59e0b', '#fb923c'];

export function WorldProps() {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const isPaused = usePortfolioStore((state) => state.isPaused);

  const rockRef = useRef<THREE.InstancedMesh>(null);
  const mushroomStemRef = useRef<THREE.InstancedMesh>(null);
  const mushroomCapRef = useRef<THREE.InstancedMesh>(null);
  const boatRef = useRef<THREE.Group>(null);
  const koiRefs = useRef<Array<THREE.Group | null>>([]);
  const waterfallStreamRef = useRef<THREE.Mesh>(null);
  const waterfallFoamRef = useRef<THREE.Group>(null);
  const splashRingRef = useRef<THREE.Mesh>(null);

  const rocks = useMemo<RockSpec[]>(() => {
    const palette = ['#52525b', '#78716c', '#57534e', '#71717a', '#6b7280'];
    const items: RockSpec[] = [];

    for (let i = 0; i < ROCK_COUNT * 5 && items.length < ROCK_COUNT; i += 1) {
      const rxSeed = Math.sin(i * 12.9898) * 43758.5453;
      const rzSeed = Math.sin(i * 78.233) * 43758.5453;
      const fx = rxSeed - Math.floor(rxSeed);
      const fz = rzSeed - Math.floor(rzSeed);

      const x =
        WORLD_BOUNDS.minX -
        20 +
        fx * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX + 40);
      const z =
        WORLD_BOUNDS.minZ -
        16 +
        fz * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ + 32);

      if (getDistanceToNatureClearings(x, z) < 3.4) continue;

      const y = getTerrainHeight(x, z);
      const baseScale = 0.48 + (i % 6) * 0.3;

      items.push({
        x,
        y: y + baseScale * 0.3,
        z,
        sx: baseScale * (1 + (i % 3) * 0.22),
        sy: baseScale * 0.72,
        sz: baseScale * (0.9 + ((i + 1) % 3) * 0.18),
        rx: (i * 0.4) % Math.PI,
        ry: (i * 1.1) % (Math.PI * 2),
        color: palette[items.length % palette.length],
      });
    }

    return items;
  }, []);

  const mushrooms = useMemo<MushroomSpec[]>(() => {
    const palette = ['#f59e0b', '#fb923c', '#34d399', '#fde047'];
    const list: MushroomSpec[] = [];
    for (let i = 0; i < MUSHROOM_COUNT * 4 && list.length < MUSHROOM_COUNT; i += 1) {
      const sx = Math.sin(i * 31.7 + 0.4) * 43758.5453;
      const sz = Math.sin(i * 63.1 + 1.9) * 43758.5453;
      const fx = sx - Math.floor(sx);
      const fz = sz - Math.floor(sz);

      const x =
        WORLD_BOUNDS.minX + 12 + fx * (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX - 24);
      const z =
        WORLD_BOUNDS.minZ + 12 + fz * (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ - 24);

      if (getDistanceToNatureClearings(x, z) < 3.5) continue;
      const y = getTerrainHeight(x, z);
      if (y > 8) continue;

      list.push({
        x,
        y,
        z,
        scale: 0.75 + (i % 4) * 0.25,
        color: palette[list.length % palette.length],
      });
    }
    return list;
  }, []);

  const geometries = useMemo(
    () => ({
      rock: new THREE.DodecahedronGeometry(1, 0),
      mushStem: new THREE.CylinderGeometry(0.055, 0.08, 0.26, 6),
      mushCap: new THREE.ConeGeometry(0.22, 0.18, 7),
    }),
    [],
  );

  const materials = useMemo(
    () => ({
      rock: new THREE.MeshStandardMaterial({
        roughness: 0.92,
        metalness: 0.05,
        flatShading: true,
      }),
      mushStem: new THREE.MeshStandardMaterial({
        color: '#fef3c7',
        roughness: 0.8,
        flatShading: true,
      }),
      mushCap: new THREE.MeshStandardMaterial({
        roughness: 0.45,
        emissive: '#f59e0b',
        emissiveIntensity: 0.12,
        flatShading: true,
      }),
    }),
    [],
  );

  useEffect(() => {
    materials.mushCap.emissiveIntensity =
      atmosphereMood === 'night' ? 0.55 : 0.08;
  }, [atmosphereMood, materials]);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    const rockMesh = rockRef.current;
    if (rockMesh) {
      rocks.forEach((r, idx) => {
        dummy.position.set(r.x, r.y, r.z);
        dummy.rotation.set(r.rx, r.ry, 0);
        dummy.scale.set(r.sx, r.sy, r.sz);
        dummy.updateMatrix();
        rockMesh.setMatrixAt(idx, dummy.matrix);
        rockMesh.setColorAt(idx, color.set(r.color));
      });
      rockMesh.instanceMatrix.needsUpdate = true;
      if (rockMesh.instanceColor) {
        rockMesh.instanceColor.needsUpdate = true;
      }
      rockMesh.computeBoundingSphere();
    }

    const stemMesh = mushroomStemRef.current;
    const capMesh = mushroomCapRef.current;
    if (stemMesh && capMesh) {
      mushrooms.forEach((m, idx) => {
        dummy.position.set(m.x, m.y + 0.13 * m.scale, m.z);
        dummy.rotation.set(0, idx * 0.7, 0);
        dummy.scale.setScalar(m.scale);
        dummy.updateMatrix();
        stemMesh.setMatrixAt(idx, dummy.matrix);

        dummy.position.set(m.x, m.y + 0.28 * m.scale, m.z);
        dummy.updateMatrix();
        capMesh.setMatrixAt(idx, dummy.matrix);
        capMesh.setColorAt(idx, color.set(m.color));
      });
      stemMesh.instanceMatrix.needsUpdate = true;
      capMesh.instanceMatrix.needsUpdate = true;
      if (capMesh.instanceColor) {
        capMesh.instanceColor.needsUpdate = true;
      }
      stemMesh.computeBoundingSphere();
      capMesh.computeBoundingSphere();
    }
  }, [mushrooms, rocks]);

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();

    if (boatRef.current) {
      boatRef.current.position.y = 0.22 + Math.sin(t * 1.4) * 0.045;
      boatRef.current.rotation.z = Math.sin(t * 1.1) * 0.045;
      boatRef.current.rotation.x = Math.cos(t * 0.9) * 0.03;
    }

    koiRefs.current.forEach((fish, idx) => {
      if (!fish) return;
      const angle = t * (0.52 + idx * 0.08) + idx * (Math.PI * 0.5);
      const radius = 2.1 + (idx % 2) * 1.4;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius * 0.82;
      const tangentX = -Math.sin(angle) * radius;
      const tangentZ = Math.cos(angle) * radius * 0.82;
      fish.position.set(x, 0.055, z);
      fish.rotation.y = Math.atan2(tangentX, tangentZ);
      fish.rotation.z = Math.sin(t * 6 + idx) * 0.08;
    });

    if (waterfallStreamRef.current) {
      const pulse = 0.94 + Math.sin(t * 8) * 0.06;
      waterfallStreamRef.current.scale.set(pulse, 1, 1);
    }

    if (waterfallFoamRef.current) {
      waterfallFoamRef.current.children.forEach((child, idx) => {
        const lift = ((t * 1.4 + idx * 0.4) % 1.0) * 0.9;
        child.position.y = 0.18 + lift;
        const s = 0.8 + Math.sin(t * 4 + idx) * 0.25;
        child.scale.setScalar(s);
      });
    }

    if (splashRingRef.current) {
      const ringProgress = (t * 0.75) % 1;
      const ringScale = 0.65 + ringProgress * 1.6;
      splashRingRef.current.scale.set(ringScale, ringScale, 1);
    }
  });

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  return (
    <group name="world-props">
      {/* Instanced low-poly boulders */}
      <instancedMesh
        ref={rockRef}
        args={[geometries.rock, materials.rock, rocks.length]}
        castShadow={shadowsEnabled}
        receiveShadow
      />

      {/* Glowing Fairy-Ring Forest Mushrooms */}
      <instancedMesh
        ref={mushroomStemRef}
        args={[geometries.mushStem, materials.mushStem, mushrooms.length]}
      />
      <instancedMesh
        ref={mushroomCapRef}
        args={[geometries.mushCap, materials.mushCap, mushrooms.length]}
      />

      {/* Eastern Scenic Lake, Wooden Dock, Moored Rowboat & Swimming Koi Fish */}
      <group
        position={[NATURE_LANDMARKS.eastLake.x, 0.03, NATURE_LANDMARKS.eastLake.z]}
        name="eastern-scenic-lake"
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[9.4, 24]} />
          <meshStandardMaterial color="#78716c" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[8.3, 24]} />
          <meshStandardMaterial
            color="#0ea5e9"
            roughness={0.16}
            metalness={0.28}
            transparent
            opacity={0.86}
          />
        </mesh>

        {/* Swimming Koi Fish */}
        {KOI_COLORS.map((color, idx) => (
          <group
            key={color}
            ref={(el) => {
              koiRefs.current[idx] = el;
            }}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.7, 1.3, 0.6]}>
              <coneGeometry args={[0.16, 0.45, 5]} />
              <meshStandardMaterial color={color} roughness={0.35} />
            </mesh>
          </group>
        ))}

        {/* Wooden Lakeside Pier */}
        <group position={[-7.8, 0.24, 0]}>
          <mesh castShadow={shadowsEnabled} receiveShadow>
            <boxGeometry args={[3.6, 0.14, 1.9]} />
            <meshStandardMaterial color="#92400e" roughness={0.86} />
          </mesh>
          {[-1.3, 1.2].map((px) =>
            [-0.75, 0.75].map((pz) => (
              <mesh key={`${px}-${pz}`} position={[px, -0.22, pz]}>
                <cylinderGeometry args={[0.09, 0.1, 0.65, 6]} />
                <meshStandardMaterial color="#78350f" roughness={0.9} />
              </mesh>
            )),
          )}
          {/* Warm Dock Lantern */}
          <mesh position={[1.5, 0.42, 0.75]}>
            <cylinderGeometry args={[0.05, 0.06, 0.72, 6]} />
            <meshStandardMaterial color="#78350f" roughness={0.9} />
          </mesh>
          <mesh position={[1.5, 0.82, 0.75]}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={atmosphereMood === 'night' ? 2.4 : 0.85}
            />
          </mesh>
        </group>

        {/* Gently Bobbing Moored Rowboat */}
        <group ref={boatRef} position={[-3.4, 0.22, 2.2]} rotation={[0, 0.42, 0]}>
          <mesh castShadow={shadowsEnabled}>
            <boxGeometry args={[1.15, 0.34, 2.25]} />
            <meshStandardMaterial color="#b45309" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[0.92, 0.08, 0.26]} />
            <meshStandardMaterial color="#d97706" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.16, -0.58]}>
            <boxGeometry args={[0.82, 0.08, 0.24]} />
            <meshStandardMaterial color="#d97706" roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Western Cascading Waterfall Cliff, Lagoon & Arched Timber Bridge */}
      <group
        position={[NATURE_LANDMARKS.westLagoon.x, 0.03, NATURE_LANDMARKS.westLagoon.z]}
        name="western-waterfall-cove"
      >
        {/* Lagoon Stone Embankment & Shimmering Pool */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[10.2, 24]} />
          <meshStandardMaterial color="#78716c" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.028, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[9.0, 24]} />
          <meshStandardMaterial
            color="#0284c7"
            roughness={0.14}
            metalness={0.3}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Animated Expanding Waterfall Impact Ripple */}
        <mesh
          ref={splashRingRef}
          position={[-4.8, 0.055, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[1.1, 1.38, 20]} />
          <meshBasicMaterial
            color="#e0f2fe"
            transparent
            opacity={0.55}
            depthWrite={false}
          />
        </mesh>

        {/* Multi-Tier Granite Waterfall Cliff Face */}
        <group
          position={[
            NATURE_LANDMARKS.waterfallCliff.x - NATURE_LANDMARKS.westLagoon.x,
            0,
            NATURE_LANDMARKS.waterfallCliff.z - NATURE_LANDMARKS.westLagoon.z,
          ]}
        >
          <mesh position={[0, 5.2, 0]} castShadow={shadowsEnabled} receiveShadow>
            <dodecahedronGeometry args={[6.8, 0]} />
            <meshStandardMaterial
              color="#52525b"
              roughness={0.94}
              flatShading
            />
          </mesh>
          <mesh position={[1.2, 3.8, -4.4]} castShadow={shadowsEnabled} receiveShadow>
            <dodecahedronGeometry args={[5.2, 0]} />
            <meshStandardMaterial
              color="#57534e"
              roughness={0.94}
              flatShading
            />
          </mesh>
          <mesh position={[1.4, 3.6, 4.5]} castShadow={shadowsEnabled} receiveShadow>
            <dodecahedronGeometry args={[5.0, 0]} />
            <meshStandardMaterial
              color="#3f3f46"
              roughness={0.94}
              flatShading
            />
          </mesh>
          {/* Mossy Cliff Cap */}
          <mesh position={[0.4, 9.6, 0]}>
            <cylinderGeometry args={[3.4, 4.2, 1.1, 7]} />
            <meshStandardMaterial color="#3f7d4c" roughness={0.9} flatShading />
          </mesh>

          {/* Animated Falling Cascade Water Sheet */}
          <mesh
            ref={waterfallStreamRef}
            position={[5.6, 4.8, 0]}
            rotation={[0, 0, 0.22]}
          >
            <boxGeometry args={[0.48, 9.6, 2.5]} />
            <meshStandardMaterial
              color="#7dd3fc"
              emissive="#38bdf8"
              emissiveIntensity={atmosphereMood === 'night' ? 0.55 : 0.2}
              roughness={0.18}
              transparent
              opacity={0.84}
            />
          </mesh>
        </group>

        {/* Animated Rising Spray Mist at Plunge Base */}
        <group ref={waterfallFoamRef} position={[-5.2, 0, 0]}>
          {[-0.9, -0.3, 0.35, 0.95].map((zOff) => (
            <mesh key={`foam-${zOff}`} position={[0, 0.35, zOff]}>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshStandardMaterial
                color="#f0f9ff"
                roughness={0.6}
                transparent
                opacity={0.78}
              />
            </mesh>
          ))}
        </group>

        {/* Arched Wooden Foot/Bike Viewing Deck on East Side of Lagoon */}
        <group position={[9.8, 0.22, 0]}>
          <mesh castShadow={shadowsEnabled} receiveShadow>
            <boxGeometry args={[3.4, 0.16, 2.4]} />
            <meshStandardMaterial color="#92400e" roughness={0.86} />
          </mesh>
          {[-1.3, 1.3].map((px) =>
            [-1.05, 1.05].map((pz) => (
              <mesh key={`${px}-${pz}`} position={[px, 0.48, pz]}>
                <cylinderGeometry args={[0.07, 0.08, 0.95, 6]} />
                <meshStandardMaterial color="#78350f" roughness={0.9} />
              </mesh>
            )),
          )}
          <mesh position={[0, 0.88, 1.05]}>
            <boxGeometry args={[3.0, 0.1, 0.1]} />
            <meshStandardMaterial color="#b45309" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.88, -1.05]}>
            <boxGeometry args={[3.0, 0.1, 0.1]} />
            <meshStandardMaterial color="#b45309" roughness={0.85} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
