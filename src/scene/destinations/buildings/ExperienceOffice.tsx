import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function ExperienceOffice({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const beaconRef = useRef<THREE.Mesh>(null);

  const windowGlow = selectByMood(atmosphereMood, {
    night: 1.45,
    golden: 1.05,
    day: 0.65,
  });

  useFrame(({ clock }) => {
    if (isPaused || !beaconRef.current) return;
    beaconRef.current.rotation.y = clock.getElapsedTime() * 1.1;
  });

  return (
    <group name="experience-office-tower">
      <mesh position={[0, 0.15, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.5, 0.3, 3.2]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.8} />
      </mesh>

      {/* Lower Office Block */}
      <mesh position={[0, 1.55, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[2.7, 2.5, 2.4]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} metalness={0.35} />
      </mesh>

      {/* Upper Stepped Tower */}
      <mesh position={[0, 3.4, -0.15]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[2.0, 1.4, 1.8]} />
        <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.4} />
      </mesh>

      {/* Illuminated Glass Office Window Bands */}
      {[1.55, 2.25].map((yPos, idx) => (
        <mesh key={idx} position={[0, yPos, 1.22]}>
          <boxGeometry args={[2.15, 0.32, 0.04]} />
          <meshStandardMaterial
            color="#c7d2fe"
            emissive={accentColor}
            emissiveIntensity={windowGlow}
            roughness={0.15}
            metalness={0.6}
          />
        </mesh>
      ))}
      <mesh position={[0, 3.4, 0.77]}>
        <boxGeometry args={[1.55, 0.36, 0.04]} />
        <meshStandardMaterial
          color="#c7d2fe"
          emissive={accentColor}
          emissiveIntensity={windowGlow * 1.15}
          roughness={0.15}
        />
      </mesh>

      {/* Glass Lobby Entrance & Canopy */}
      <mesh position={[0, 0.72, 1.21]}>
        <boxGeometry args={[1.2, 0.9, 0.05]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive="#f97316"
          emissiveIntensity={windowGlow * 0.7}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 1.2, 1.38]} castShadow={shadowsEnabled}>
        <boxGeometry args={[1.5, 0.14, 0.62]} />
        <meshStandardMaterial color={accentColor} roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Vertical Tower Accent Strips */}
      <mesh position={[-1.36, 1.55, 0]}>
        <boxGeometry args={[0.04, 2.2, 0.14]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={windowGlow}
        />
      </mesh>
      <mesh position={[1.36, 1.55, 0]}>
        <boxGeometry args={[0.04, 2.2, 0.14]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={windowGlow}
        />
      </mesh>

      {/* Rooftop Mast & Emblem */}
      <mesh position={[0, 4.45, -0.15]} castShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.05, 0.08, 0.8, 6]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={beaconRef} position={[0, 5.05, -0.15]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.25}
        />
      </mesh>
    </group>
  );
}
