import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function EducationHall({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const crestRef = useRef<THREE.Mesh>(null);

  const libraryGlow = selectByMood(atmosphereMood, {
    night: 1.5,
    golden: 1.1,
    day: 0.55,
  });

  useFrame(({ clock }) => {
    if (isPaused || !crestRef.current) return;
    crestRef.current.rotation.y = clock.getElapsedTime() * 0.6;
  });

  return (
    <group name="education-university-hall">
      <mesh position={[0, 0.16, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.5, 0.32, 2.9]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.85} />
      </mesh>

      <mesh position={[0, 1.32, -0.18]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[2.9, 2.0, 2.0]} />
        <meshStandardMaterial color="#fafafa" roughness={0.78} />
      </mesh>

      {/* Warm Library Study Hall Windows & Entrance */}
      {[-0.82, 0.82].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.32, 0.83]}>
          <boxGeometry args={[0.48, 0.92, 0.04]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={libraryGlow}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.95, 0.83]}>
        <boxGeometry args={[0.62, 1.25, 0.04]} />
        <meshStandardMaterial color="#78350f" roughness={0.7} />
      </mesh>

      {/* Colonnade Pillars */}
      {[-1.15, -0.45, 0.45, 1.15].map((xPos, idx) => (
        <mesh
          key={idx}
          position={[xPos, 1.25, 0.96]}
          castShadow={shadowsEnabled}
          receiveShadow
        >
          <cylinderGeometry args={[0.13, 0.16, 1.85, 8]} />
          <meshStandardMaterial color="#e4e4e7" roughness={0.72} />
        </mesh>
      ))}

      <mesh position={[0, 2.28, 0.36]} castShadow={shadowsEnabled}>
        <boxGeometry args={[3.25, 0.24, 1.65]} />
        <meshStandardMaterial color="#27272a" roughness={0.7} />
      </mesh>

      <mesh
        position={[0, 2.95, 0.0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow={shadowsEnabled}
      >
        <coneGeometry args={[2.35, 1.2, 4]} />
        <meshStandardMaterial color="#78350f" roughness={0.78} />
      </mesh>

      <mesh position={[0, 2.28, 1.2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.08, 16]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={libraryGlow}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={crestRef} position={[0, 3.85, 0]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.15}
        />
      </mesh>
    </group>
  );
}
