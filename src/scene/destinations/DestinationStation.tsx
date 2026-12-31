import { useEffect, useMemo, useRef, type ComponentType } from 'react';
import { useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { DestinationConfig } from '@/types';
import { selectByMood } from '@/utils/math';
import { AboutStudio } from './buildings/AboutStudio';
import { ContactBeacon } from './buildings/ContactBeacon';
import { EducationHall } from './buildings/EducationHall';
import { ExperienceOffice } from './buildings/ExperienceOffice';
import { ProjectsGallery } from './buildings/ProjectsGallery';
import { SkillsLab } from './buildings/SkillsLab';
import { WelcomePavilion } from './buildings/WelcomePavilion';

const BUILDING_REGISTRY: Record<
  DestinationConfig['buildingType'],
  ComponentType<{ accentColor: string }>
> = {
  pavilion: WelcomePavilion,
  'story-house': AboutStudio,
  office: ExperienceOffice,
  'tech-lab': SkillsLab,
  university: EducationHall,
  gallery: ProjectsGallery,
  beacon: ContactBeacon,
};

interface DestinationStationProps {
  destination: DestinationConfig;
}

export function DestinationStation({ destination }: DestinationStationProps) {
  const nearbyDestinationId = usePortfolioStore(
    (state) => state.nearbyDestinationId,
  );
  const visitedDestinations = usePortfolioStore(
    (state) => state.visitedDestinations,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const qualityPreset = usePortfolioStore((state) => state.qualityPreset);
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );

  const pulseRingRef = useRef<THREE.Mesh>(null);
  const buildingGroupRef = useRef<THREE.Group>(null);
  const isNearby = nearbyDestinationId === destination.id;
  const isVisited = visitedDestinations.includes(destination.id);
  const isEveningOrNight =
    atmosphereMood === 'night' || atmosphereMood === 'golden';

  useEffect(() => {
    const grp = buildingGroupRef.current;
    if (!grp) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(grp.scale, {
        x: isNearby ? 1.03 : 1,
        y: isNearby ? 1.035 : 1,
        z: isNearby ? 1.03 : 1,
        duration: 0.45,
        ease: 'back.out(1.7)',
      });
    });

    return () => ctx.revert();
  }, [isNearby]);

  const facingAngle = Math.atan2(
    destination.spawnOffset[0],
    destination.spawnOffset[2],
  );

  const plazaLamps = useMemo(() => {
    const len = Math.max(
      0.001,
      Math.hypot(destination.spawnOffset[0], destination.spawnOffset[2]),
    );
    const fx = destination.spawnOffset[0] / len;
    const fz = destination.spawnOffset[2] / len;
    const rx = -fz;
    const rz = fx;
    const dist = destination.interactionRadius * 0.62;
    const spread = destination.interactionRadius * 0.34;

    return [
      { x: fx * dist + rx * spread, z: fz * dist + rz * spread },
      { x: fx * dist - rx * spread, z: fz * dist - rz * spread },
    ];
  }, [destination.interactionRadius, destination.spawnOffset]);

  const entranceLightPos = useMemo<[number, number, number]>(() => {
    const len = Math.max(
      0.001,
      Math.hypot(destination.spawnOffset[0], destination.spawnOffset[2]),
    );
    const fx = destination.spawnOffset[0] / len;
    const fz = destination.spawnOffset[2] / len;
    return [fx * 2.5, 3.6, fz * 2.5];
  }, [destination.spawnOffset]);

  const BuildingComponent = BUILDING_REGISTRY[destination.buildingType];

  useFrame(({ clock }) => {
    if (isPaused || !pulseRingRef.current) return;
    const t = clock.getElapsedTime();
    const scale = isNearby ? 1 + Math.sin(t * 4.0) * 0.05 : 1;
    pulseRingRef.current.scale.set(scale, scale, 1);
  });

  return (
    <group
      name={`destination-${destination.id}`}
      position={destination.position}
    >
      {/* Themed Landmark Building */}
      <group ref={buildingGroupRef} rotation={[0, facingAngle, 0]}>
        <BuildingComponent accentColor={destination.themeColor} />
      </group>

      {/* Twin Plaza Entrance Streetlamps */}
      {plazaLamps.map((lamp) => (
        <group key={`plaza-lamp-${lamp.x}-${lamp.z}`} position={[lamp.x, 0, lamp.z]}>
          <mesh position={[0, 0.16, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.12, 0.16, 0.32, 8]} />
            <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.5} />
          </mesh>
          <mesh position={[0, 1.55, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.055, 0.085, 2.75, 8]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.6} />
          </mesh>
          <mesh position={[0, 2.98, 0]}>
            <dodecahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fb923c"
              emissiveIntensity={selectByMood(atmosphereMood, {
                night: 2.9,
                golden: 2.0,
                day: 0.4,
              })}
            />
          </mesh>
          <mesh position={[0, 3.16, 0]}>
            <coneGeometry args={[0.26, 0.18, 6]} />
            <meshStandardMaterial color="#18181b" roughness={0.5} metalness={0.5} />
          </mesh>
          {isEveningOrNight && (
            <>
              <mesh position={[0, 1.52, 0]}>
                <coneGeometry args={[1.45, 2.9, 14, 1, true]} />
                <meshBasicMaterial
                  color="#fed7aa"
                  transparent
                  opacity={atmosphereMood === 'night' ? 0.075 : 0.035}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[0, 0.068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.95, 16]} />
                <meshBasicMaterial
                  color="#fdba74"
                  transparent
                  opacity={atmosphereMood === 'night' ? 0.25 : 0.12}
                  depthWrite={false}
                />
              </mesh>
            </>
          )}
        </group>
      ))}

      {/* Warm Station Light at Night / Golden Hour */}
      {isEveningOrNight && qualityPreset !== 'low' && (
        <pointLight
          position={entranceLightPos}
          color="#fed7aa"
          intensity={atmosphereMood === 'night' ? 9.5 : 5.5}
          distance={16}
          decay={2}
        />
      )}

      {/* Interactive Activation Halo on Plaza Perimeter */}
      <mesh
        ref={pulseRingRef}
        position={[0, 0.075, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry
          args={[
            destination.interactionRadius * 0.72 - 0.12,
            destination.interactionRadius * 0.72 + 0.08,
            36,
          ]}
        />
        <meshStandardMaterial
          color={destination.themeColor}
          emissive={destination.themeColor}
          emissiveIntensity={isNearby ? 1.8 : isVisited ? 0.9 : 0.35}
          transparent
          opacity={isNearby ? 0.95 : 0.65}
        />
      </mesh>

      {/* Subtle Vertical Energy Beam when Character is Within Interaction Radius */}
      {isNearby && (
        <mesh position={[0, 2.4, 0]}>
          <cylinderGeometry
            args={[
              destination.interactionRadius * 0.71,
              destination.interactionRadius * 0.71,
              4.6,
              32,
              1,
              true,
            ]}
          />
          <meshBasicMaterial
            color={destination.themeColor}
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
