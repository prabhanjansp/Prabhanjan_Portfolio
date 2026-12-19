import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { DESTINATIONS } from '@/data/world';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getNearestRoadSample } from './roadPath';

interface SignSpec {
  id: string;
  label: string;
  order: number;
  themeColor: string;
  x: number;
  z: number;
  rotY: number;
}

function createSignTexture(
  order: number,
  label: string,
  accentColor: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

    ctx.fillStyle = accentColor;
    ctx.font = 'bold 22px "JetBrains Mono", monospace';
    ctx.fillText(`$~/0${order}`, 22, 44);

    ctx.fillStyle = '#fafafa';
    ctx.font = 'bold 28px "JetBrains Mono", monospace';
    ctx.fillText(label, 22, 88);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function DestinationSign({ spec }: { spec: SignSpec }) {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const beaconRef = useRef<THREE.Mesh>(null);

  const texture = useMemo(
    () => createSignTexture(spec.order, spec.label, spec.themeColor),
    [spec.label, spec.order, spec.themeColor],
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useEffect(() => {
    const mesh = beaconRef.current;
    if (!mesh || isPaused) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(mesh.position, {
        y: 2.86,
        duration: 1.4,
        delay: (spec.order % 4) * 0.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(mesh.rotation, {
        y: Math.PI * 2,
        duration: 5.5,
        repeat: -1,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, [isPaused, spec.order]);

  return (
    <group position={[spec.x, 0, spec.z]} rotation={[0, spec.rotY, 0]}>
      {/* Post */}
      <mesh position={[0, 1.1, 0]} castShadow={shadowsEnabled}>
        <cylinderGeometry args={[0.07, 0.09, 2.2, 6]} />
        <meshStandardMaterial color="#3f3f46" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* Signboard Backing */}
      <mesh position={[0, 1.95, 0]} castShadow={shadowsEnabled}>
        <boxGeometry args={[1.9, 0.95, 0.12]} />
        <meshStandardMaterial color="#27272a" roughness={0.5} metalness={0.3} />
      </mesh>

      {/* Front & Back Crisp Sign Faces */}
      <mesh position={[0, 1.95, 0.065]}>
        <planeGeometry args={[1.82, 0.88]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh position={[0, 1.95, -0.065]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[1.82, 0.88]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      {/* GSAP Animated Accent Diamond */}
      <mesh ref={beaconRef} position={[0, 2.68, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color={spec.themeColor}
          emissive={spec.themeColor}
          emissiveIntensity={1.1}
        />
      </mesh>
    </group>
  );
}

export function Signboards() {
  const signs = useMemo<SignSpec[]>(() => {
    return DESTINATIONS.map((dest) => {
      const roadPt = getNearestRoadSample(dest.position[0], dest.position[2]);
      const dx = dest.position[0] - roadPt.x;
      const dz = dest.position[2] - roadPt.z;
      const len = Math.max(0.001, Math.hypot(dx, dz));
      const dirX = dx / len;
      const dirZ = dz / len;

      const signX = roadPt.x + dirX * 2.2 - dirZ * 1.9;
      const signZ = roadPt.z + dirZ * 2.2 + dirX * 1.9;
      const rotY = Math.atan2(-roadPt.tx, -roadPt.tz) * 0.45;

      return {
        id: dest.id,
        label: dest.shortLabel,
        order: dest.order,
        themeColor: dest.themeColor,
        x: signX,
        z: signZ,
        rotY,
      };
    });
  }, []);

  return (
    <group name="world-signboards">
      {signs.map((spec) => (
        <DestinationSign key={spec.id} spec={spec} />
      ))}
    </group>
  );
}
