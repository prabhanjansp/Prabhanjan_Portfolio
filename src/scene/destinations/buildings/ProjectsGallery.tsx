import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function ProjectsGallery({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  const bladesRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);

  const barnGlow = selectByMood(atmosphereMood, {
    night: 1.55,
    golden: 1.1,
    day: 0.6,
  });

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    if (bladesRef.current) {
      bladesRef.current.rotation.z = -t * 1.15;
    }
    if (prismRef.current) {
      prismRef.current.rotation.y = t * 0.85;
      prismRef.current.position.y = 3.75 + Math.sin(t * 1.9) * 0.12;
    }
  });

  return (
    <group name="projects-code-farm">
      {/* Farm Stone & Timber Base Pad */}
      <mesh position={[0, 0.14, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[4.2, 0.28, 3.6]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.85} />
      </mesh>

      {/* Main Red-Rose Farm Barn */}
      <group position={[-0.35, 0, -0.35]}>
        <mesh position={[0, 1.05, 0]} castShadow={shadowsEnabled} receiveShadow>
          <boxGeometry args={[2.2, 1.65, 1.9]} />
          <meshStandardMaterial color={accentColor} roughness={0.74} />
        </mesh>

        {/* Pitched Barn Roof */}
        <mesh
          position={[0, 2.25, 0]}
          rotation={[0, Math.PI / 4, 0]}
          castShadow={shadowsEnabled}
        >
          <coneGeometry args={[1.82, 1.05, 4]} />
          <meshStandardMaterial color="#18181b" roughness={0.65} metalness={0.18} />
        </mesh>

        {/* White Trim & Double Barn Doors */}
        <mesh position={[0, 0.72, 0.96]}>
          <boxGeometry args={[1.1, 1.05, 0.05]} />
          <meshStandardMaterial color="#fafafa" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.72, 0.985]} rotation={[0, 0, 0.68]}>
          <boxGeometry args={[0.09, 1.28, 0.03]} />
          <meshStandardMaterial color="#9f1239" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.72, 0.985]} rotation={[0, 0, -0.68]}>
          <boxGeometry args={[0.09, 1.28, 0.03]} />
          <meshStandardMaterial color="#9f1239" roughness={0.7} />
        </mesh>

        {/* Warm Hayloft Window */}
        <mesh position={[0, 1.5, 0.96]}>
          <boxGeometry args={[0.5, 0.36, 0.05]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={barnGlow}
          />
        </mesh>

        {/* Barn Porch Lantern */}
        <mesh position={[0.72, 1.25, 1.02]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fb923c"
            emissiveIntensity={barnGlow * 1.2}
          />
        </mesh>
      </group>

      {/* Grain Silo Beside Barn */}
      <group position={[1.28, 0, -0.62]}>
        <mesh position={[0, 1.25, 0]} castShadow={shadowsEnabled} receiveShadow>
          <cylinderGeometry args={[0.48, 0.5, 2.0, 12]} />
          <meshStandardMaterial color="#d4d4d8" roughness={0.42} metalness={0.45} />
        </mesh>
        <mesh position={[0, 2.05, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.14, 12]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh position={[0, 2.26, 0]} castShadow={shadowsEnabled}>
          <sphereGeometry args={[0.48, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#a1a1aa" roughness={0.35} metalness={0.55} />
        </mesh>
      </group>

      {/* Animated Spinning Farm Windmill */}
      <group position={[1.45, 0, 0.58]}>
        <mesh position={[0, 1.4, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.12, 0.28, 2.35, 6]} />
          <meshStandardMaterial color="#52525b" roughness={0.68} metalness={0.3} />
        </mesh>
        <mesh position={[0, 2.55, 0.08]}>
          <boxGeometry args={[0.24, 0.24, 0.28]} />
          <meshStandardMaterial color="#27272a" roughness={0.55} />
        </mesh>
        <group ref={bladesRef} position={[0, 2.55, 0.25]}>
          {[0, 1, 2, 3].map((blade) => (
            <group key={blade} rotation={[0, 0, (blade * Math.PI) / 2]}>
              <mesh position={[0, 0.44, 0]}>
                <boxGeometry args={[0.11, 0.85, 0.03]} />
                <meshStandardMaterial color="#fafafa" roughness={0.6} />
              </mesh>
              <mesh position={[0.04, 0.52, 0.01]}>
                <boxGeometry args={[0.16, 0.62, 0.015]} />
                <meshStandardMaterial color="#f97316" roughness={0.65} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* Neat Crop Rows & Wooden Ranch Fence */}
      {[-0.95, 0.1].map((xPos, rowIdx) => (
        <group key={rowIdx} position={[xPos, 0.28, 1.16]}>
          {/* Raised Soil Bed */}
          <mesh receiveShadow>
            <boxGeometry args={[0.88, 0.12, 0.72]} />
            <meshStandardMaterial color="#451a03" roughness={0.95} />
          </mesh>
          {/* Sprouting Crops */}
          {[-0.26, 0, 0.26].map((cx, cIdx) => (
            <group key={cIdx} position={[cx, 0.16, 0]}>
              <mesh castShadow={shadowsEnabled}>
                <coneGeometry args={[0.11, 0.28, 5]} />
                <meshStandardMaterial color="#10b981" roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.15, 0]}>
                <sphereGeometry args={[0.065, 6, 6]} />
                <meshStandardMaterial
                  color={cIdx % 2 === 0 ? '#fbbf24' : '#f97316'}
                  emissive={cIdx % 2 === 0 ? '#fbbf24' : '#f97316'}
                  emissiveIntensity={0.35}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Fence Posts */}
      {[-1.75, -0.5, 0.75].map((fx, fIdx) => (
        <mesh key={fIdx} position={[fx, 0.45, 1.65]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.09, 0.42, 0.09]} />
          <meshStandardMaterial color="#92400e" roughness={0.88} />
        </mesh>
      ))}
      <mesh position={[-0.5, 0.54, 1.65]}>
        <boxGeometry args={[2.6, 0.06, 0.05]} />
        <meshStandardMaterial color="#b45309" roughness={0.88} />
      </mesh>

      {/* Floating Harvest Emblem */}
      <mesh ref={prismRef} position={[-0.35, 3.75, -0.35]}>
        <octahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.2}
        />
      </mesh>
    </group>
  );
}
