import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function AboutStudio({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  const emblemRef = useRef<THREE.Mesh>(null);
  const smokeRef = useRef<THREE.Mesh>(null);

  const windowGlow = selectByMood(atmosphereMood, {
    night: 1.55,
    golden: 1.15,
    day: 0.7,
  });

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    if (emblemRef.current) {
      emblemRef.current.rotation.y = t * 0.7;
      emblemRef.current.rotation.x = Math.sin(t * 1.1) * 0.2;
    }
    if (smokeRef.current) {
      const p = (t * 0.45) % 1;
      smokeRef.current.position.y = 3.1 + p * 0.85;
      smokeRef.current.scale.setScalar(0.75 + p * 0.75);
    }
  });

  return (
    <group name="about-story-cottage">
      {/* Timber/Stone Terrace Deck */}
      <mesh position={[0, 0.14, 0.15]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.6, 0.28, 3.2]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.85} />
      </mesh>

      {/* Main Cottage Body */}
      <mesh position={[0, 1.25, -0.1]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[2.8, 2.0, 2.2]} />
        <meshStandardMaterial color="#e4e4e7" roughness={0.78} />
      </mesh>

      {/* Warm Timber Accent Wall */}
      <mesh position={[0, 1.25, 1.01]} castShadow={shadowsEnabled}>
        <boxGeometry args={[1.95, 1.65, 0.06]} />
        <meshStandardMaterial color="#9a3412" roughness={0.82} />
      </mesh>

      {/* Cottage Door & Porch Awning */}
      <mesh position={[-0.44, 0.92, 1.05]}>
        <boxGeometry args={[0.62, 1.3, 0.05]} />
        <meshStandardMaterial color="#18181b" roughness={0.6} />
      </mesh>
      <mesh position={[-0.44, 1.68, 1.22]} rotation={[0.25, 0, 0]} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.92, 0.08, 0.44]} />
        <meshStandardMaterial color={accentColor} roughness={0.6} />
      </mesh>

      {/* Warm Illuminated Cottage Window + Planter Box */}
      <mesh position={[0.48, 1.3, 1.05]}>
        <boxGeometry args={[0.74, 0.68, 0.05]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fbbf24"
          emissiveIntensity={windowGlow}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0.48, 0.88, 1.12]} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.8, 0.16, 0.2]} />
        <meshStandardMaterial color="#78350f" roughness={0.85} />
      </mesh>
      <mesh position={[0.48, 0.99, 1.12]}>
        <boxGeometry args={[0.72, 0.1, 0.16]} />
        <meshStandardMaterial color="#10b981" roughness={0.85} />
      </mesh>

      {/* Sloped Cottage Roof + Brick Chimney */}
      <mesh
        position={[0, 2.55, -0.1]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow={shadowsEnabled}
      >
        <coneGeometry args={[2.35, 1.15, 4]} />
        <meshStandardMaterial color="#18181b" roughness={0.7} metalness={0.15} />
      </mesh>
      <mesh position={[0.85, 2.65, -0.45]} castShadow={shadowsEnabled}>
        <boxGeometry args={[0.34, 0.85, 0.34]} />
        <meshStandardMaterial color="#78350f" roughness={0.88} />
      </mesh>
      <mesh ref={smokeRef} position={[0.85, 3.15, -0.45]}>
        <dodecahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color="#e4e4e7"
          transparent
          opacity={0.62}
          roughness={0.95}
        />
      </mesh>

      {/* Floating Emerald Story Cube */}
      <mesh ref={emblemRef} position={[0, 3.6, 0]}>
        <boxGeometry args={[0.42, 0.42, 0.42]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.0}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}
