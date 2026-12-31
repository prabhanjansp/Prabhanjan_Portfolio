import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { selectByMood } from '@/utils/math';

export function SkillsLab({ accentColor }: { accentColor: string }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);

  const gearARef = useRef<THREE.Group>(null);
  const gearBRef = useRef<THREE.Group>(null);
  const puffARef = useRef<THREE.Mesh>(null);
  const puffBRef = useRef<THREE.Mesh>(null);
  const puffCRef = useRef<THREE.Mesh>(null);
  const crateRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const windowGlow = selectByMood(atmosphereMood, {
    night: 1.5,
    golden: 1.1,
    day: 0.7,
  });

  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();

    if (gearARef.current) {
      gearARef.current.rotation.z = t * 1.1;
    }
    if (gearBRef.current) {
      gearBRef.current.rotation.z = -t * 1.55;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.95;
      coreRef.current.position.y = 3.65 + Math.sin(t * 2.0) * 0.1;
    }
    if (crateRef.current) {
      const cycle = ((t * 0.65) % 2) - 1;
      crateRef.current.position.x = cycle * 0.65;
    }

    const animatePuff = (
      mesh: THREE.Mesh | null,
      offset: number,
      baseY: number,
    ) => {
      if (!mesh) return;
      const p = (t * 0.55 + offset) % 1;
      mesh.position.y = baseY + p * 1.35;
      const s = 0.65 + p * 0.9;
      mesh.scale.setScalar(s);
    };

    animatePuff(puffARef.current, 0.0, 3.6);
    animatePuff(puffBRef.current, 0.45, 3.6);
    animatePuff(puffCRef.current, 0.25, 3.35);
  });

  return (
    <group name="skills-tech-factory">
      {/* Reinforced Concrete Factory Foundation */}
      <mesh position={[0, 0.14, 0]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[4.1, 0.28, 3.3]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.85} />
      </mesh>

      {/* Main Industrial Workshop Hull */}
      <mesh position={[0, 1.05, -0.15]} castShadow={shadowsEnabled} receiveShadow>
        <boxGeometry args={[3.4, 1.55, 2.3]} />
        <meshStandardMaterial color="#27272a" roughness={0.72} metalness={0.22} />
      </mesh>

      {/* Horizontal Accent Warning Band */}
      <mesh position={[0, 1.72, -0.15]}>
        <boxGeometry args={[3.44, 0.12, 2.34]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Sawtooth Factory Roof Bays with Illuminated Skylights */}
      {[-1.05, 0, 1.05].map((xPos, idx) => (
        <group key={idx} position={[xPos, 2.1, -0.15]}>
          <mesh
            rotation={[0, 0, 0.42]}
            castShadow={shadowsEnabled}
            receiveShadow
          >
            <boxGeometry args={[1.15, 0.52, 2.24]} />
            <meshStandardMaterial
              color="#18181b"
              roughness={0.55}
              metalness={0.35}
            />
          </mesh>
          <mesh position={[0.42, 0.08, 0]}>
            <boxGeometry args={[0.08, 0.36, 2.02]} />
            <meshStandardMaterial
              color="#fed7aa"
              emissive={accentColor}
              emissiveIntensity={windowGlow}
            />
          </mesh>
        </group>
      ))}

      {/* Twin Factory Smokestacks */}
      <group position={[-1.18, 2.55, -0.82]}>
        <mesh castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.2, 0.28, 1.9, 10]} />
          <meshStandardMaterial color="#18181b" roughness={0.6} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 10]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.85}
          />
        </mesh>
      </group>

      <group position={[-0.45, 2.38, -0.82]}>
        <mesh castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.17, 0.23, 1.55, 10]} />
          <meshStandardMaterial color="#27272a" roughness={0.6} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.19, 0.19, 0.14, 10]} />
          <meshStandardMaterial
            color="#f43f5e"
            emissive="#f43f5e"
            emissiveIntensity={0.75}
          />
        </mesh>
      </group>

      {/* Animated Rising Factory Steam Puffs */}
      <mesh ref={puffARef} position={[-1.18, 3.6, -0.82]}>
        <dodecahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#f4f4f5"
          transparent
          opacity={0.72}
          roughness={0.95}
        />
      </mesh>
      <mesh ref={puffBRef} position={[-1.18, 4.1, -0.82]}>
        <dodecahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#e4e4e7"
          transparent
          opacity={0.58}
          roughness={0.95}
        />
      </mesh>
      <mesh ref={puffCRef} position={[-0.45, 3.35, -0.82]}>
        <dodecahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#f4f4f5"
          transparent
          opacity={0.65}
          roughness={0.95}
        />
      </mesh>

      {/* Loading Bay Shutter Door & Glowing Factory Windows */}
      <mesh position={[-0.75, 0.88, 1.02]}>
        <boxGeometry args={[1.05, 1.2, 0.06]} />
        <meshStandardMaterial color="#52525b" roughness={0.5} metalness={0.45} />
      </mesh>
      <mesh position={[-0.75, 1.56, 1.04]}>
        <boxGeometry args={[1.15, 0.12, 0.1]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={windowGlow}
        />
      </mesh>

      {/* Furnace Glow Windows */}
      {[0.45, 1.1].map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.12, 1.02]}>
          <boxGeometry args={[0.46, 0.56, 0.05]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#f97316"
            emissiveIntensity={windowGlow}
          />
        </mesh>
      ))}

      {/* Exterior Conveyor Belt & Moving Tech Crate */}
      <group position={[0.72, 0.48, 1.28]}>
        <mesh castShadow={shadowsEnabled}>
          <boxGeometry args={[1.8, 0.16, 0.48]} />
          <meshStandardMaterial color="#18181b" roughness={0.55} metalness={0.4} />
        </mesh>
        <mesh ref={crateRef} position={[0, 0.22, 0]} castShadow={shadowsEnabled}>
          <boxGeometry args={[0.28, 0.28, 0.28]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.45}
            roughness={0.35}
          />
        </mesh>
      </group>

      {/* Rotating Side Gear Cogs */}
      <group ref={gearARef} position={[1.76, 1.15, -0.25]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <torusGeometry args={[0.45, 0.08, 6, 12]} />
          <meshStandardMaterial color="#a1a1aa" metalness={0.7} roughness={0.3} />
        </mesh>
        {[0, 1, 2, 3].map((spoke) => (
          <mesh key={spoke} rotation={[0, 0, (spoke * Math.PI) / 4]}>
            <boxGeometry args={[1.05, 0.1, 0.12]} />
            <meshStandardMaterial color={accentColor} metalness={0.5} roughness={0.35} />
          </mesh>
        ))}
      </group>

      <group ref={gearBRef} position={[1.76, 0.65, 0.32]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <torusGeometry args={[0.28, 0.06, 6, 10]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.7} roughness={0.3} />
        </mesh>
        {[0, 1, 2].map((spoke) => (
          <mesh key={spoke} rotation={[0, 0, (spoke * Math.PI) / 3]}>
            <boxGeometry args={[0.68, 0.08, 0.1]} />
            <meshStandardMaterial color="#6366f1" metalness={0.5} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Floating Factory Core Emblem */}
      <mesh ref={coreRef} position={[0.45, 3.65, 0]}>
        <icosahedronGeometry args={[0.34, 0]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.25}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}
