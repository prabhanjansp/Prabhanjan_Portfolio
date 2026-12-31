import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function ContactBeacon({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  const ringRef = useRef<THREE.Mesh>(null);
  const crystalRef = useRef<THREE.Mesh>(null);

  const lampGlow = selectByMood(atmosphereMood, {
    night: 1.6,
    golden: 1.15,
    day: 0.65,
  });

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.9;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 1.3) * 0.25;
    }
    if (crystalRef.current) {
      crystalRef.current.rotation.y = -t * 1.1;
      crystalRef.current.position.y = 3.9 + Math.sin(t * 2.0) * 0.14;
    }
  });

  return (
    <group name="contact-post-office">
      {/* Post Office Stone Platform & Steps */}
      <mesh position={[0, 0.15, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.9, 0.3, 3.3]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.08, 1.72]} receiveShadow>
        <boxGeometry args={[1.6, 0.16, 0.4]} />
        <meshStandardMaterial color="#52525b" roughness={0.82} />
      </mesh>

      {/* Main Post Office Building */}
      <mesh position={[0, 1.2, -0.2]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.1, 1.85, 2.2]} />
        <meshStandardMaterial color="#e4e4e7" roughness={0.75} />
      </mesh>

      {/* Indigo & Orange Accent Cornice Trim */}
      <mesh position={[0, 2.18, -0.2]} castShadow={shadowsEnabled}>
        <boxGeometry args={[3.35, 0.24, 2.45]} />
        <meshStandardMaterial color="#18181b" roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh position={[0, 2.12, 1.04]}>
        <boxGeometry args={[3.36, 0.09, 0.05]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Stepped Roof Crown */}
      <mesh position={[0, 2.52, -0.2]} castShadow={shadowsEnabled}>
        <boxGeometry args={[2.5, 0.45, 1.75]} />
        <meshStandardMaterial color="#27272a" roughness={0.6} metalness={0.25} />
      </mesh>

      {/* Entrance Canopy & Glass Doors */}
      <mesh position={[0, 1.38, 1.12]} castShadow={shadowsEnabled}>
        <boxGeometry args={[1.55, 0.14, 0.6]} />
        <meshStandardMaterial color={accentColor} roughness={0.45} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.85, 0.91]}>
        <boxGeometry args={[0.92, 1.15, 0.05]} />
        <meshStandardMaterial
          color="#c7d2fe"
          emissive={accentColor}
          emissiveIntensity={lampGlow * 0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Side Service Windows */}
      {[-1.02, 1.02].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.1, 0.91]}>
          <boxGeometry args={[0.64, 0.72, 0.05]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={lampGlow}
          />
        </mesh>
      ))}

      {/* Iconic 3D Envelope Emblem Mounted on Facade */}
      <group position={[0, 1.8, 0.94]}>
        <mesh>
          <boxGeometry args={[0.92, 0.56, 0.06]} />
          <meshStandardMaterial color="#fafafa" roughness={0.4} />
        </mesh>
        {/* Wax Seal */}
        <mesh position={[0, -0.02, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.03, 12]} />
          <meshStandardMaterial
            color="#f43f5e"
            emissive="#f43f5e"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>

      {/* Classic Street Postbox Out Front */}
      <group position={[1.25, 0.3, 1.18]}>
        <mesh position={[0, 0.35, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.18, 0.2, 0.65, 10]} />
          <meshStandardMaterial color="#f97316" roughness={0.45} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.68, 0]} castShadow={shadowsEnabled}>
          <sphereGeometry args={[0.18, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#18181b" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.5, 0.175]}>
          <boxGeometry args={[0.18, 0.045, 0.03]} />
          <meshStandardMaterial color="#fafafa" />
        </mesh>
      </group>

      {/* Rooftop Dispatch Tower, Halo & Communication Crystal */}
      <mesh position={[0, 3.05, -0.2]} castShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.06, 0.12, 0.75, 6]} />
        <meshStandardMaterial color="#a1a1aa" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh ref={ringRef} position={[0, 3.9, -0.2]}>
        <torusGeometry args={[0.78, 0.045, 8, 28]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.1}
        />
      </mesh>
      <mesh ref={crystalRef} position={[0, 3.9, -0.2]} castShadow={shadowsEnabled}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#fed7aa"
          emissive={accentColor}
          emissiveIntensity={1.45}
          roughness={0.15}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
}
