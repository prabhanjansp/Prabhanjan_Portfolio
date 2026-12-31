import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function WelcomePavilion({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const crystalRef = useRef<THREE.Mesh>(null);

  const glowIntensity = selectByMood(atmosphereMood, {
    night: 1.75,
    golden: 1.35,
    day: 0.95,
  });

  useFrame(({ clock }) => {
    if (isPaused || !crystalRef.current) return;
    const t = clock.getElapsedTime();
    crystalRef.current.rotation.y = t * 0.85;
    crystalRef.current.position.y = 3.15 + Math.sin(t * 2.1) * 0.14;
  });

  return (
    <group name="welcome-pavilion">
      {/* Stepped Stone Archway Plinth */}
      <mesh position={[0, 0.18, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.3, 0.36, 2.5]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.08, 1.38]} receiveShadow>
        <boxGeometry args={[2.1, 0.16, 0.45]} />
        <meshStandardMaterial color="#52525b" roughness={0.82} />
      </mesh>

      {/* Twin Gateway Pillars */}
      <mesh position={[-1.2, 1.55, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[0.42, 2.4, 0.44]} />
        <meshStandardMaterial color="#27272a" roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[1.2, 1.55, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[0.42, 2.4, 0.44]} />
        <meshStandardMaterial color="#27272a" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Illuminated Pillar Strips */}
      <mesh position={[-1.2, 1.55, 0.23]}>
        <boxGeometry args={[0.1, 2.0, 0.04]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={glowIntensity}
        />
      </mesh>
      <mesh position={[1.2, 1.55, 0.23]}>
        <boxGeometry args={[0.1, 2.0, 0.04]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={glowIntensity}
        />
      </mesh>

      {/* Corner Gate Bollard Lanterns */}
      {[-1.35, 1.35].map((xPos, idx) => (
        <group key={idx} position={[xPos, 0.36, 0.95]}>
          <mesh position={[0, 0.24, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.09, 0.11, 0.48, 8]} />
            <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.54, 0]}>
            <sphereGeometry args={[0.11, 8, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive={accentColor}
              emissiveIntensity={glowIntensity * 1.15}
            />
          </mesh>
        </group>
      ))}

      {/* Modern Cantilevered Arch Canopy */}
      <mesh position={[0, 2.85, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.5, 0.28, 1.25]} />
        <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh position={[0, 2.71, 0]}>
        <boxGeometry args={[2.9, 0.05, 0.85]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={glowIntensity}
        />
      </mesh>

      {/* Floating Welcome Crystal */}
      <mesh ref={crystalRef} position={[0, 3.15, 0]} castShadow={shadowsEnabled}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={glowIntensity}
          roughness={0.18}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}
