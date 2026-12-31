import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NATURE_LANDMARKS, WIND_TURBINE_SPECS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface BalloonSpec {
  centerX: number;
  centerZ: number;
  altitude: number;
  orbitRadius: number;
  speed: number;
  phase: number;
  primaryColor: string;
  accentColor: string;
}

interface BirdSpec {
  centerX: number;
  centerZ: number;
  altitude: number;
  orbitRadius: number;
  speed: number;
  phase: number;
  flapSpeed: number;
}

interface ButterflySpec {
  baseX: number;
  baseZ: number;
  color: string;
  phase: number;
  radius: number;
}

interface DeerSpec {
  x: number;
  z: number;
  yaw: number;
  phase: number;
}

const BALLOON_SPECS: BalloonSpec[] = [
  {
    centerX: -76,
    centerZ: 34,
    altitude: 28,
    orbitRadius: 12,
    speed: 0.14,
    phase: 0.3,
    primaryColor: '#f97316',
    accentColor: '#fef3c7',
  },
  {
    centerX: 68,
    centerZ: 44,
    altitude: 31,
    orbitRadius: 14,
    speed: 0.11,
    phase: 1.9,
    primaryColor: '#10b981',
    accentColor: '#f4f4f5',
  },
  {
    centerX: -66,
    centerZ: -78,
    altitude: 34,
    orbitRadius: 15,
    speed: 0.13,
    phase: 3.1,
    primaryColor: '#f59e0b',
    accentColor: '#ffffff',
  },
  {
    centerX: 72,
    centerZ: -54,
    altitude: 29,
    orbitRadius: 11,
    speed: 0.16,
    phase: 4.4,
    primaryColor: '#0ea5e9',
    accentColor: '#fbbf24',
  },
  {
    centerX: 16,
    centerZ: -108,
    altitude: 36,
    orbitRadius: 16,
    speed: 0.1,
    phase: 5.5,
    primaryColor: '#f4f4f5',
    accentColor: '#f59e0b',
  },
];

const BIRD_SPECS: BirdSpec[] = Array.from({ length: 14 }, (_, idx) => {
  const flock = idx < 5 ? 0 : idx < 10 ? 1 : 2;
  const memberIdx = idx < 5 ? idx : idx < 10 ? idx - 5 : idx - 10;
  const flockCenters = [
    { x: -34, z: 18, alt: 21, rad: 22 },
    { x: 48, z: -32, alt: 25, rad: 26 },
    { x: 8, z: -88, alt: 29, rad: 24 },
  ];
  const fc = flockCenters[flock];
  return {
    centerX: fc.x,
    centerZ: fc.z,
    altitude: fc.alt + (memberIdx % 3) * 1.4,
    orbitRadius: fc.rad + memberIdx * 1.8,
    speed: 0.34 - memberIdx * 0.015,
    phase: flock * 2.1 + memberIdx * 0.22,
    flapSpeed: 7.2 + (memberIdx % 3) * 0.9,
  };
});

const BUTTERFLY_SPECS: ButterflySpec[] = [
  { baseX: 29, baseZ: 27, color: '#fbbf24', phase: 0.2, radius: 2.4 },
  { baseX: 33, baseZ: 34, color: '#38bdf8', phase: 1.4, radius: 2.1 },
  { baseX: -46, baseZ: -19, color: '#f97316', phase: 2.5, radius: 2.6 },
  { baseX: -43, baseZ: -28, color: '#fde047', phase: 3.3, radius: 2.0 },
  { baseX: 43, baseZ: -14, color: '#34d399', phase: 4.1, radius: 2.3 },
  { baseX: -32, baseZ: 38, color: '#fbbf24', phase: 5.0, radius: 2.8 },
  { baseX: 36, baseZ: 62, color: '#f97316', phase: 0.9, radius: 2.5 },
  { baseX: -38, baseZ: -64, color: '#38bdf8', phase: 2.1, radius: 2.2 },
  { baseX: 54, baseZ: 12, color: '#fde047', phase: 3.9, radius: 2.7 },
  { baseX: -54, baseZ: 14, color: '#34d399', phase: 4.8, radius: 2.4 },
];

const DEER_SPECS: DeerSpec[] = [
  { x: -48, z: 42, yaw: 0.9, phase: 0.4 },
  { x: 60, z: -36, yaw: -1.1, phase: 1.9 },
  { x: 48, z: 68, yaw: 2.3, phase: 3.4 },
];

function PineCampGlade({
  shadowsEnabled,
  isNight,
  isPaused,
}: {
  shadowsEnabled: boolean;
  isNight: boolean;
  isPaused: boolean;
}) {
  const flamesRef = useRef<THREE.Group>(null);
  const embersRef = useRef<THREE.Group>(null);
  const { pineCamp } = NATURE_LANDMARKS;
  const campY = useMemo(
    () => getTerrainHeight(pineCamp.x, pineCamp.z),
    [pineCamp.x, pineCamp.z],
  );

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    if (flamesRef.current) {
      flamesRef.current.children.forEach((cone, idx) => {
        const flicker = 0.82 + Math.sin(t * (10 + idx * 3) + idx) * 0.24;
        cone.scale.set(1, flicker, 1);
      });
    }
    if (embersRef.current) {
      embersRef.current.children.forEach((ember, idx) => {
        const progress = ((t * 0.75 + idx * 0.22) % 1);
        ember.position.y = 0.45 + progress * 1.65;
        ember.position.x = Math.sin(t * 2.4 + idx) * 0.16;
        const s = Math.max(0.15, 1 - progress * 0.85);
        ember.scale.setScalar(s);
      });
    }
  });

  return (
    <group position={[pineCamp.x, campY, pineCamp.z]} name="pine-camp-glade">
      {/* A-Frame Orange Expedition Tent */}
      <group position={[-1.9, 0, -1.3]} rotation={[0, 0.55, 0]}>
        <mesh position={[0, 0.95, 0]} castShadow={shadowsEnabled} receiveShadow>
          <coneGeometry args={[1.65, 1.9, 4]} />
          <meshStandardMaterial color="#f97316" roughness={0.78} flatShading />
        </mesh>
        <mesh position={[0, 0.48, 0.72]}>
          <boxGeometry args={[0.72, 0.86, 0.12]} />
          <meshStandardMaterial color="#18181b" roughness={0.9} />
        </mesh>
      </group>

      {/* Stone Campfire Ring & Crossed Logs */}
      <group position={[0.45, 0, 0.55]}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
          const angle = (idx / 8) * Math.PI * 2;
          return (
            <mesh
              key={`camp-stone-${angle}`}
              position={[Math.cos(angle) * 0.72, 0.12, Math.sin(angle) * 0.72]}
            >
              <dodecahedronGeometry args={[0.18, 0]} />
              <meshStandardMaterial color="#57534e" roughness={0.95} flatShading />
            </mesh>
          );
        })}
        <mesh position={[0, 0.12, 0]} rotation={[0, 0.4, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.1, 0.95, 6]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.12, 0]} rotation={[0, -0.7, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.1, 0.95, 6]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </mesh>

        {/* Animated Flame Cones */}
        <group ref={flamesRef}>
          <mesh position={[0, 0.42, 0]}>
            <coneGeometry args={[0.3, 0.72, 6]} />
            <meshStandardMaterial
              color="#fb923c"
              emissive="#f97316"
              emissiveIntensity={2.2}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.09, 0.36, -0.06]}>
            <coneGeometry args={[0.19, 0.52, 5]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#fbbf24"
              emissiveIntensity={2.6}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Rising Glowing Embers */}
        <group ref={embersRef}>
          {[-0.12, -0.06, 0, 0.06, 0.12].map((zOff) => (
            <mesh key={`ember-${zOff}`} position={[0, 0.6, zOff]}>
              <octahedronGeometry args={[0.055, 0]} />
              <meshStandardMaterial
                color="#fde047"
                emissive="#fb923c"
                emissiveIntensity={2.5}
              />
            </mesh>
          ))}
        </group>

        <pointLight
          position={[0, 1.1, 0]}
          color="#fb923c"
          intensity={isNight ? 4.2 : 1.6}
          distance={12}
          decay={2}
        />
      </group>

      {/* Hewn Log Benches */}
      <mesh
        position={[2.0, 0.22, 0.4]}
        rotation={[0, 0.25, Math.PI / 2]}
        castShadow={shadowsEnabled}
      >
        <cylinderGeometry args={[0.2, 0.22, 1.6, 7]} />
        <meshStandardMaterial color="#92400e" roughness={0.88} />
      </mesh>
      <mesh
        position={[0.45, 0.22, 2.2]}
        rotation={[Math.PI / 2, 0, Math.PI / 2]}
        castShadow={shadowsEnabled}
      >
        <cylinderGeometry args={[0.2, 0.22, 1.5, 7]} />
        <meshStandardMaterial color="#92400e" roughness={0.88} />
      </mesh>

      {/* Trail Lantern Post */}
      <group position={[2.2, 0, -1.6]}>
        <mesh position={[0, 1.0, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.06, 0.08, 2.0, 6]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </mesh>
        <mesh position={[0, 2.05, 0]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={isNight ? 2.4 : 0.9}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Dynamic outer-nature attractions: drifting hot-air balloons, soaring bird flocks,
 * spinning hillside wind turbines, cozy pine campfire glade, grazing deer,
 * fluttering butterflies, and a rotating countryside windmill.
 */
export function NatureHappeningWorld() {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const qualityPreset = usePortfolioStore((state) => state.qualityPreset);

  const balloonRefs = useRef<Array<THREE.Group | null>>([]);
  const turbineBladeRefs = useRef<Array<THREE.Group | null>>([]);
  const birdRefs = useRef<Array<THREE.Group | null>>([]);
  const leftWingRefs = useRef<Array<THREE.Mesh | null>>([]);
  const rightWingRefs = useRef<Array<THREE.Mesh | null>>([]);
  const butterflyRefs = useRef<Array<THREE.Group | null>>([]);
  const deerHeadRefs = useRef<Array<THREE.Group | null>>([]);
  const windmillSailRef = useRef<THREE.Group>(null);

  const turbineGroundY = useMemo(
    () => WIND_TURBINE_SPECS.map((spec) => getTerrainHeight(spec.x, spec.z)),
    [],
  );
  const deerGroundY = useMemo(
    () => DEER_SPECS.map((spec) => getTerrainHeight(spec.x, spec.z)),
    [],
  );
  const butterflyGroundY = useMemo(
    () => BUTTERFLY_SPECS.map((spec) => getTerrainHeight(spec.baseX, spec.baseZ)),
    [],
  );
  const { windmill } = NATURE_LANDMARKS;
  const windmillGroundY = useMemo(
    () => getTerrainHeight(windmill.x, windmill.z),
    [windmill.x, windmill.z],
  );

  const isNight = atmosphereMood === 'night';
  const showButterflies = atmosphereMood !== 'night' && qualityPreset !== 'low';

  useFrame(({ clock }, delta) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    balloonRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      const spec = BALLOON_SPECS[idx];
      const angle = t * spec.speed + spec.phase;
      grp.position.set(
        spec.centerX + Math.cos(angle) * spec.orbitRadius,
        spec.altitude + Math.sin(t * 0.65 + spec.phase) * 1.4,
        spec.centerZ + Math.sin(angle) * spec.orbitRadius * 0.85,
      );
      grp.rotation.y = angle * 0.4;
    });

    turbineBladeRefs.current.forEach((hub, idx) => {
      if (!hub) return;
      const speed = 1.4 + (idx % 3) * 0.28;
      hub.rotation.z -= speed * dt;
    });

    if (windmillSailRef.current) {
      windmillSailRef.current.rotation.z -= 0.72 * dt;
    }

    birdRefs.current.forEach((bird, idx) => {
      if (!bird) return;
      const spec = BIRD_SPECS[idx];
      const angle = t * spec.speed + spec.phase;
      const x = spec.centerX + Math.cos(angle) * spec.orbitRadius;
      const z = spec.centerZ + Math.sin(angle) * spec.orbitRadius;
      const tx = -Math.sin(angle) * spec.orbitRadius;
      const tz = Math.cos(angle) * spec.orbitRadius;
      bird.position.set(
        x,
        spec.altitude + Math.sin(t * 1.8 + spec.phase) * 0.7,
        z,
      );
      bird.rotation.y = Math.atan2(tx, tz);
      bird.rotation.z = -0.18;

      const flap = Math.sin(t * spec.flapSpeed + spec.phase) * 0.55;
      const leftWing = leftWingRefs.current[idx];
      const rightWing = rightWingRefs.current[idx];
      if (leftWing) leftWing.rotation.z = flap;
      if (rightWing) rightWing.rotation.z = -flap;
    });

    if (showButterflies) {
      butterflyRefs.current.forEach((bf, idx) => {
        if (!bf) return;
        const spec = BUTTERFLY_SPECS[idx];
        const a = t * 1.8 + spec.phase;
        const x = spec.baseX + Math.cos(a) * spec.radius;
        const z = spec.baseZ + Math.sin(a * 1.3) * spec.radius;
        const groundY = butterflyGroundY[idx];
        bf.position.set(x, groundY + 0.95 + Math.sin(t * 4.2 + idx) * 0.32, z);
        bf.rotation.y = a + Math.PI * 0.5;
        const wingScale = 0.45 + Math.abs(Math.sin(t * 15 + idx)) * 0.65;
        bf.scale.set(wingScale, 1, 1);
      });
    }

    deerHeadRefs.current.forEach((head, idx) => {
      if (!head) return;
      const wave = Math.sin(t * 0.9 + DEER_SPECS[idx].phase);
      head.rotation.x = wave > 0.15 ? 0.58 : -0.08;
      head.rotation.y = Math.sin(t * 0.45 + idx) * 0.25;
    });
  });

  return (
    <group name="nature-happening-world">
      {/* Drifting Hot-Air Balloons */}
      {BALLOON_SPECS.map((spec, idx) => (
        <group
          key={`balloon-${spec.centerX}-${spec.centerZ}`}
          ref={(el) => {
            balloonRefs.current[idx] = el;
          }}
          position={[spec.centerX, spec.altitude, spec.centerZ]}
        >
          <mesh position={[0, 2.2, 0]} castShadow={shadowsEnabled}>
            <dodecahedronGeometry args={[2.35, 1]} />
            <meshStandardMaterial
              color={spec.primaryColor}
              roughness={0.55}
              flatShading
            />
          </mesh>
          <mesh position={[0, 2.15, 0]}>
            <cylinderGeometry args={[2.32, 2.2, 0.72, 10]} />
            <meshStandardMaterial color={spec.accentColor} roughness={0.55} />
          </mesh>
          {/* Burner Glow & Wicker Gondola */}
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.32, 8, 8]} />
            <meshStandardMaterial
              color="#fde047"
              emissive="#f97316"
              emissiveIntensity={isNight ? 2.4 : 0.7}
            />
          </mesh>
          <mesh position={[0, -0.75, 0]}>
            <boxGeometry args={[0.92, 0.72, 0.92]} />
            <meshStandardMaterial color="#92400e" roughness={0.88} />
          </mesh>
        </group>
      ))}

      {/* Clean-Tech Spinning Wind Turbines Across Outer Ridges */}
      {WIND_TURBINE_SPECS.map((spec, idx) => (
        <group
          key={`turbine-${spec.x}-${spec.z}`}
          position={[spec.x, turbineGroundY[idx], spec.z]}
          rotation={[0, spec.yaw, 0]}
        >
          <mesh position={[0, 7.5, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.24, 0.48, 15, 10]} />
            <meshStandardMaterial color="#f4f4f5" roughness={0.35} />
          </mesh>
          <mesh position={[0, 15.1, 0.15]}>
            <boxGeometry args={[0.72, 0.68, 1.45]} />
            <meshStandardMaterial color="#e4e4e7" roughness={0.35} />
          </mesh>
          {isNight && (
            <mesh position={[0, 15.6, 0]}>
              <sphereGeometry args={[0.14, 8, 8]} />
              <meshStandardMaterial
                color="#fb923c"
                emissive="#f97316"
                emissiveIntensity={2.2}
              />
            </mesh>
          )}
          <group
            ref={(el) => {
              turbineBladeRefs.current[idx] = el;
            }}
            position={[0, 15.1, 0.95]}
            rotation={[0, 0, spec.phase]}
          >
            {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
              <group key={angle} rotation={[0, 0, angle]}>
                <mesh position={[0, 2.75, 0]}>
                  <boxGeometry args={[0.24, 5.4, 0.08]} />
                  <meshStandardMaterial color="#fafafa" roughness={0.32} />
                </mesh>
              </group>
            ))}
          </group>
        </group>
      ))}

      {/* Soaring Bird Flocks */}
      {BIRD_SPECS.map((spec, idx) => (
        <group
          key={`bird-${spec.centerX}-${spec.orbitRadius}`}
          ref={(el) => {
            birdRefs.current[idx] = el;
          }}
          position={[spec.centerX, spec.altitude, spec.centerZ]}
        >
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.14, 0.62, 5]} />
            <meshStandardMaterial color="#f4f4f5" roughness={0.7} flatShading />
          </mesh>
          <mesh
            ref={(el) => {
              leftWingRefs.current[idx] = el;
            }}
            position={[0.28, 0.02, 0]}
          >
            <boxGeometry args={[0.56, 0.04, 0.24]} />
            <meshStandardMaterial color="#e4e4e7" roughness={0.72} />
          </mesh>
          <mesh
            ref={(el) => {
              rightWingRefs.current[idx] = el;
            }}
            position={[-0.28, 0.02, 0]}
          >
            <boxGeometry args={[0.56, 0.04, 0.24]} />
            <meshStandardMaterial color="#e4e4e7" roughness={0.72} />
          </mesh>
        </group>
      ))}

      {/* Pine-Glade Explorer Campfire Clearing */}
      <PineCampGlade
        shadowsEnabled={shadowsEnabled}
        isNight={isNight}
        isPaused={isPaused}
      />

      {/* Grazing Stylized Meadow Deer */}
      {DEER_SPECS.map((spec, idx) => (
        <group
          key={`deer-${spec.x}-${spec.z}`}
          position={[spec.x, deerGroundY[idx], spec.z]}
          rotation={[0, spec.yaw, 0]}
        >
          <mesh position={[0, 0.88, 0]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.48, 0.44, 0.96]} />
            <meshStandardMaterial color="#b45309" roughness={0.85} flatShading />
          </mesh>
          {[
            [-0.15, 0.34],
            [0.15, 0.34],
            [-0.15, -0.34],
            [0.15, -0.34],
          ].map(([lx, lz]) => (
            <mesh key={`leg-${lx}-${lz}`} position={[lx, 0.35, lz]}>
              <cylinderGeometry args={[0.055, 0.045, 0.7, 5]} />
              <meshStandardMaterial color="#92400e" roughness={0.88} />
            </mesh>
          ))}
          <group
            ref={(el) => {
              deerHeadRefs.current[idx] = el;
            }}
            position={[0, 1.05, 0.42]}
          >
            <mesh position={[0, 0.24, 0.14]} rotation={[-0.35, 0, 0]}>
              <boxGeometry args={[0.24, 0.46, 0.24]} />
              <meshStandardMaterial color="#b45309" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.46, 0.28]}>
              <boxGeometry args={[0.22, 0.22, 0.34]} />
              <meshStandardMaterial color="#d97706" roughness={0.82} />
            </mesh>
            {/* Antlers */}
            {[-0.1, 0.1].map((ax) => (
              <mesh
                key={`antler-${ax}`}
                position={[ax, 0.72, 0.2]}
                rotation={[0, 0, -ax * 2.2]}
              >
                <cylinderGeometry args={[0.025, 0.03, 0.38, 5]} />
                <meshStandardMaterial color="#fef3c7" roughness={0.7} />
              </mesh>
            ))}
          </group>
        </group>
      ))}

      {/* Daytime / Golden-Hour Fluttering Meadow Butterflies */}
      {showButterflies &&
        BUTTERFLY_SPECS.map((spec, idx) => (
          <group
            key={`butterfly-${spec.baseX}-${spec.baseZ}`}
            ref={(el) => {
              butterflyRefs.current[idx] = el;
            }}
            position={[spec.baseX, butterflyGroundY[idx] + 1.0, spec.baseZ]}
          >
            <mesh position={[0.14, 0, 0]}>
              <boxGeometry args={[0.24, 0.02, 0.2]} />
              <meshStandardMaterial
                color={spec.color}
                emissive={spec.color}
                emissiveIntensity={0.25}
              />
            </mesh>
            <mesh position={[-0.14, 0, 0]}>
              <boxGeometry args={[0.24, 0.02, 0.2]} />
              <meshStandardMaterial
                color={spec.color}
                emissive={spec.color}
                emissiveIntensity={0.25}
              />
            </mesh>
          </group>
        ))}

      {/* Countryside Rotating Wooden Windmill Overlooking Western Hills */}
      <group
        position={[windmill.x, windmillGroundY, windmill.z]}
        rotation={[0, 0.55, 0]}
        name="countryside-windmill"
      >
        <mesh position={[0, 2.2, 0]} castShadow={shadowsEnabled} receiveShadow>
          <cylinderGeometry args={[1.15, 1.65, 4.4, 8]} />
          <meshStandardMaterial color="#e4e4e7" roughness={0.86} flatShading />
        </mesh>
        <mesh position={[0, 5.1, 0]} castShadow={shadowsEnabled}>
          <coneGeometry args={[1.4, 1.8, 8]} />
          <meshStandardMaterial color="#d97706" roughness={0.75} flatShading />
        </mesh>
        <group ref={windmillSailRef} position={[0, 3.85, 1.38]}>
          {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((angle) => (
            <group key={angle} rotation={[0, 0, angle]}>
              <mesh position={[0, 1.65, 0]}>
                <boxGeometry args={[0.14, 3.3, 0.08]} />
                <meshStandardMaterial color="#78350f" roughness={0.88} />
              </mesh>
              <mesh position={[0.22, 1.9, 0.02]}>
                <boxGeometry args={[0.42, 2.3, 0.04]} />
                <meshStandardMaterial color="#fef3c7" roughness={0.85} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}
