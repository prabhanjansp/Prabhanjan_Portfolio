import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { BIKE_PAINT_MAP, DESTINATION_MAP } from '@/data/world';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { damp } from '@/utils/math';
import { SportsBikeModel } from './SportsBikeModel';

const MAX_RUN_SPEED = 12.2;
const WHEEL_RADIUS = 0.38;
const REAR_AXLE_Z = -0.92;

export function CharacterModel() {
  const shadowsEnabled = usePortfolioStore(
    (state) => state.qualitySettings.shadowsEnabled,
  );
  const isPaused = usePortfolioStore((state) => state.isPaused);
  const atmosphereMood = usePortfolioStore((state) => state.atmosphereMood);
  const nearbyDestinationId = usePortfolioStore(
    (state) => state.nearbyDestinationId,
  );
  const isMountedOnBike = usePortfolioStore((state) => state.isMountedOnBike);
  const paintId = usePortfolioStore((state) => state.paintId);

  const nearbyAccent = nearbyDestinationId
    ? DESTINATION_MAP[nearbyDestinationId].themeColor
    : BIKE_PAINT_MAP[paintId].accent;

  const vehicleLeanRef = useRef<THREE.Group>(null);
  const wheeliePivotRef = useRef<THREE.Group>(null);
  const rigRef = useRef<THREE.Group>(null);
  const shadowDiscRef = useRef<THREE.Mesh>(null);
  const strideAuraRef = useRef<THREE.Mesh>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const chestBreathRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);
  const leftFootRef = useRef<THREE.Group>(null);
  const rightFootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const holoRingRef = useRef<THREE.Mesh>(null);
  const antennaTipRef = useRef<THREE.Mesh>(null);

  const walkPhaseRef = useRef(0);
  const idlePhaseRef = useRef(0);
  const blinkTimerRef = useRef(0);
  const waveTimerRef = useRef(0);
  const prevNearbyRef = useRef(nearbyDestinationId);

  useEffect(() => {
    if (nearbyDestinationId && nearbyDestinationId !== prevNearbyRef.current) {
      waveTimerRef.current = 1.4;
    }
    prevNearbyRef.current = nearbyDestinationId;
  }, [nearbyDestinationId]);

  useFrame((_, delta) => {
    if (isPaused) return;

    const dt = Math.min(delta, 0.05);
    const speed = worldRuntime.character.speed;
    const speedRatio = Math.min(1, speed / MAX_RUN_SPEED);
    const isMoving = speedRatio > 0.04;

    if (isMoving) {
      walkPhaseRef.current += dt * (7.2 + speedRatio * 6.0);
    } else {
      idlePhaseRef.current += dt * 2.1;
    }

    if (waveTimerRef.current > 0) {
      waveTimerRef.current = Math.max(0, waveTimerRef.current - dt);
    }

    blinkTimerRef.current += dt;
    if (blinkTimerRef.current > 4.2) {
      blinkTimerRef.current = 0;
    }
    const isBlinking =
      blinkTimerRef.current > 3.95 && blinkTimerRef.current < 4.12;

    const phase = walkPhaseRef.current;

    if (isMountedOnBike) {
      const { leanAngle, wheeliePitch, suspensionOffset, steerInput, isBoosting } =
        worldRuntime.bike;

      if (vehicleLeanRef.current) {
        vehicleLeanRef.current.rotation.z = damp(
          vehicleLeanRef.current.rotation.z,
          leanAngle,
          12,
          dt,
        );
      }

      if (wheeliePivotRef.current) {
        wheeliePivotRef.current.rotation.x = damp(
          wheeliePivotRef.current.rotation.x,
          -wheeliePitch,
          12,
          dt,
        );
      }

      if (rigRef.current) {
        rigRef.current.position.y = damp(
          rigRef.current.position.y,
          0.22 + suspensionOffset,
          14,
          dt,
        );
        rigRef.current.position.z = damp(rigRef.current.position.z, -0.28, 14, dt);
        rigRef.current.rotation.z = damp(rigRef.current.rotation.z, 0, 14, dt);
      }

      const boostTuck = isBoosting ? 0.1 : 0;
      const riderLean = 0.62 + Math.min(0.1, speedRatio * 0.08) + boostTuck;

      if (torsoRef.current) {
        torsoRef.current.rotation.x = damp(
          torsoRef.current.rotation.x,
          riderLean,
          12,
          dt,
        );
        torsoRef.current.rotation.y = damp(
          torsoRef.current.rotation.y,
          -steerInput * 0.08,
          12,
          dt,
        );
        torsoRef.current.rotation.z = damp(
          torsoRef.current.rotation.z,
          -leanAngle * 0.25,
          12,
          dt,
        );
      }

      if (chestBreathRef.current) {
        const breath = 1 + Math.sin(idlePhaseRef.current * 1.4) * 0.015;
        chestBreathRef.current.scale.set(breath, 1, breath);
      }

      if (headRef.current) {
        headRef.current.rotation.x = damp(
          headRef.current.rotation.x,
          -riderLean * 0.82,
          12,
          dt,
        );
        headRef.current.rotation.y = damp(
          headRef.current.rotation.y,
          -steerInput * 0.22,
          12,
          dt,
        );
        headRef.current.rotation.z = damp(
          headRef.current.rotation.z,
          -leanAngle * 0.35,
          12,
          dt,
        );
      }

      if (leftEyeRef.current && rightEyeRef.current) {
        const eyeScaleY = isBlinking ? 0.14 : 1;
        leftEyeRef.current.scale.y = damp(
          leftEyeRef.current.scale.y,
          eyeScaleY,
          28,
          dt,
        );
        rightEyeRef.current.scale.y = damp(
          rightEyeRef.current.scale.y,
          eyeScaleY,
          28,
          dt,
        );
      }

      if (
        leftLegRef.current &&
        rightLegRef.current &&
        leftKneeRef.current &&
        rightKneeRef.current &&
        leftFootRef.current &&
        rightFootRef.current
      ) {
        // Straddle muscular fuel tank & rest boots on rearset sportbike pegs
        leftLegRef.current.position.x = damp(
          leftLegRef.current.position.x,
          0.205,
          14,
          dt,
        );
        rightLegRef.current.position.x = damp(
          rightLegRef.current.position.x,
          -0.205,
          14,
          dt,
        );
        leftLegRef.current.rotation.x = damp(
          leftLegRef.current.rotation.x,
          -1.1,
          14,
          dt,
        );
        rightLegRef.current.rotation.x = damp(
          rightLegRef.current.rotation.x,
          -1.1,
          14,
          dt,
        );
        leftLegRef.current.rotation.z = damp(
          leftLegRef.current.rotation.z,
          0.18,
          14,
          dt,
        );
        rightLegRef.current.rotation.z = damp(
          rightLegRef.current.rotation.z,
          -0.18,
          14,
          dt,
        );
        leftKneeRef.current.rotation.x = damp(
          leftKneeRef.current.rotation.x,
          1.74,
          14,
          dt,
        );
        rightKneeRef.current.rotation.x = damp(
          rightKneeRef.current.rotation.x,
          1.74,
          14,
          dt,
        );
        leftFootRef.current.rotation.x = damp(
          leftFootRef.current.rotation.x,
          -0.38,
          14,
          dt,
        );
        rightFootRef.current.rotation.x = damp(
          rightFootRef.current.rotation.x,
          -0.38,
          14,
          dt,
        );
      }

      if (
        leftArmRef.current &&
        rightArmRef.current &&
        leftElbowRef.current &&
        rightElbowRef.current
      ) {
        const steerReach = steerInput * 0.14;
        leftArmRef.current.rotation.x = damp(
          leftArmRef.current.rotation.x,
          -1.4 + steerReach,
          14,
          dt,
        );
        rightArmRef.current.rotation.x = damp(
          rightArmRef.current.rotation.x,
          -1.4 - steerReach,
          14,
          dt,
        );
        leftArmRef.current.rotation.z = damp(
          leftArmRef.current.rotation.z,
          -0.12,
          14,
          dt,
        );
        rightArmRef.current.rotation.z = damp(
          rightArmRef.current.rotation.z,
          0.12,
          14,
          dt,
        );
        leftElbowRef.current.rotation.x = damp(
          leftElbowRef.current.rotation.x,
          -0.35,
          14,
          dt,
        );
        rightElbowRef.current.rotation.x = damp(
          rightElbowRef.current.rotation.x,
          -0.35,
          14,
          dt,
        );
      }

      if (coreRef.current) {
        const pulse =
          1 + Math.sin(idlePhaseRef.current * 2 + phase * 0.5) * 0.14;
        coreRef.current.scale.setScalar(pulse);
        coreRef.current.rotation.y += dt * (1.4 + speedRatio * 3.0);
        coreRef.current.rotation.z += dt * (1.4 + speedRatio * 2.2);
      }
      if (holoRingRef.current) {
        holoRingRef.current.rotation.z -= dt * (1.2 + speedRatio * 2.0);
      }
      if (antennaTipRef.current) {
        antennaTipRef.current.scale.setScalar(
          0.9 + Math.sin(idlePhaseRef.current * 3.2) * 0.22,
        );
      }
      return;
    }

    if (vehicleLeanRef.current) {
      vehicleLeanRef.current.rotation.z = damp(
        vehicleLeanRef.current.rotation.z,
        0,
        14,
        dt,
      );
    }
    if (wheeliePivotRef.current) {
      wheeliePivotRef.current.rotation.x = damp(
        wheeliePivotRef.current.rotation.x,
        0,
        14,
        dt,
      );
    }

    const swing = isMoving ? Math.sin(phase) * 0.76 * Math.min(1, speedRatio * 1.25) : 0;
    const bob = isMoving
      ? Math.abs(Math.sin(phase)) * 0.11 * Math.min(1, speedRatio * 1.2)
      : Math.sin(idlePhaseRef.current) * 0.022;
    const hipRoll = isMoving ? Math.cos(phase) * 0.032 * speedRatio : 0;
    const lean = isMoving ? 0.09 + 0.09 * speedRatio : 0.015;
    const torsoTwist = isMoving ? Math.sin(phase) * 0.095 * speedRatio : 0;

    if (rigRef.current) {
      rigRef.current.position.y = damp(rigRef.current.position.y, bob, 14, dt);
      rigRef.current.position.z = damp(rigRef.current.position.z, 0, 14, dt);
      rigRef.current.rotation.z = damp(rigRef.current.rotation.z, hipRoll, 12, dt);
    }

    if (shadowDiscRef.current) {
      const shadowScale = 1 - bob * 1.3;
      shadowDiscRef.current.scale.setScalar(shadowScale);
    }

    if (strideAuraRef.current) {
      const auraScale = isMoving
        ? 1 + Math.sin(phase * 2) * 0.09
        : 0.94 + Math.sin(idlePhaseRef.current * 1.6) * 0.04;
      strideAuraRef.current.scale.setScalar(auraScale);
      strideAuraRef.current.rotation.z += dt * (isMoving ? 1.8 : 0.35);
    }

    if (torsoRef.current) {
      torsoRef.current.rotation.x = damp(torsoRef.current.rotation.x, lean, 12, dt);
      torsoRef.current.rotation.y = damp(
        torsoRef.current.rotation.y,
        torsoTwist,
        12,
        dt,
      );
      torsoRef.current.rotation.z = damp(
        torsoRef.current.rotation.z,
        -hipRoll * 0.7,
        12,
        dt,
      );
    }

    if (chestBreathRef.current) {
      const breath = 1 + Math.sin(idlePhaseRef.current * 1.35) * 0.018;
      chestBreathRef.current.scale.set(breath, 1, breath);
    }

    if (headRef.current) {
      const isWaving = waveTimerRef.current > 0 && !isMoving;
      const targetHeadYaw = isMoving
        ? -torsoTwist * 0.78
        : Math.sin(idlePhaseRef.current * 0.55) * 0.14;
      const idlePitch = isWaving
        ? -0.08
        : Math.sin(idlePhaseRef.current * 0.9) * 0.035;
      const targetHeadPitch = isMoving ? -lean * 0.42 : idlePitch;
      const targetHeadRoll = isWaving
        ? Math.sin(idlePhaseRef.current * 2) * 0.06
        : 0;

      headRef.current.rotation.y = damp(
        headRef.current.rotation.y,
        targetHeadYaw,
        9,
        dt,
      );
      headRef.current.rotation.x = damp(
        headRef.current.rotation.x,
        targetHeadPitch,
        9,
        dt,
      );
      headRef.current.rotation.z = damp(
        headRef.current.rotation.z,
        targetHeadRoll,
        9,
        dt,
      );
    }

    if (leftEyeRef.current && rightEyeRef.current) {
      const eyeScaleY = isBlinking ? 0.14 : 1;
      leftEyeRef.current.scale.y = damp(leftEyeRef.current.scale.y, eyeScaleY, 28, dt);
      rightEyeRef.current.scale.y = damp(rightEyeRef.current.scale.y, eyeScaleY, 28, dt);
    }

    if (
      leftLegRef.current &&
      rightLegRef.current &&
      leftKneeRef.current &&
      rightKneeRef.current &&
      leftFootRef.current &&
      rightFootRef.current
    ) {
      leftLegRef.current.position.x = damp(
        leftLegRef.current.position.x,
        0.135,
        14,
        dt,
      );
      rightLegRef.current.position.x = damp(
        rightLegRef.current.position.x,
        -0.135,
        14,
        dt,
      );
      leftLegRef.current.rotation.x = damp(
        leftLegRef.current.rotation.x,
        swing,
        16,
        dt,
      );
      rightLegRef.current.rotation.x = damp(
        rightLegRef.current.rotation.x,
        -swing,
        16,
        dt,
      );
      leftLegRef.current.rotation.z = damp(leftLegRef.current.rotation.z, 0, 14, dt);
      rightLegRef.current.rotation.z = damp(rightLegRef.current.rotation.z, 0, 14, dt);

      const leftKneeBend = isMoving
        ? Math.max(0, -Math.sin(phase)) * 0.68 * Math.min(1, speedRatio * 1.25)
        : 0;
      const rightKneeBend = isMoving
        ? Math.max(0, Math.sin(phase)) * 0.68 * Math.min(1, speedRatio * 1.25)
        : 0;

      leftKneeRef.current.rotation.x = damp(
        leftKneeRef.current.rotation.x,
        leftKneeBend,
        15,
        dt,
      );
      rightKneeRef.current.rotation.x = damp(
        rightKneeRef.current.rotation.x,
        rightKneeBend,
        15,
        dt,
      );

      const leftAnkleTilt = isMoving
        ? Math.cos(phase) * 0.28 * Math.min(1, speedRatio * 1.2)
        : 0;
      const rightAnkleTilt = isMoving
        ? -Math.cos(phase) * 0.28 * Math.min(1, speedRatio * 1.2)
        : 0;

      leftFootRef.current.rotation.x = damp(
        leftFootRef.current.rotation.x,
        leftAnkleTilt,
        14,
        dt,
      );
      rightFootRef.current.rotation.x = damp(
        rightFootRef.current.rotation.x,
        rightAnkleTilt,
        14,
        dt,
      );
    }

    if (
      leftArmRef.current &&
      rightArmRef.current &&
      leftElbowRef.current &&
      rightElbowRef.current
    ) {
      const idleArmSway = Math.sin(idlePhaseRef.current) * 0.035;
      const isWaving = waveTimerRef.current > 0 && !isMoving;

      leftArmRef.current.rotation.x = damp(
        leftArmRef.current.rotation.x,
        isMoving ? -swing * 0.85 : idleArmSway,
        16,
        dt,
      );
      leftArmRef.current.rotation.z = damp(
        leftArmRef.current.rotation.z,
        0.08,
        12,
        dt,
      );

      if (isWaving) {
        const waveOsc = Math.sin(waveTimerRef.current * 11) * 0.34;
        rightArmRef.current.rotation.x = damp(
          rightArmRef.current.rotation.x,
          -1.85,
          12,
          dt,
        );
        rightArmRef.current.rotation.z = damp(
          rightArmRef.current.rotation.z,
          -0.42 + waveOsc,
          14,
          dt,
        );
        rightElbowRef.current.rotation.x = damp(
          rightElbowRef.current.rotation.x,
          -0.65,
          14,
          dt,
        );
      } else {
        rightArmRef.current.rotation.x = damp(
          rightArmRef.current.rotation.x,
          isMoving ? swing * 0.85 : -idleArmSway,
          16,
          dt,
        );
        rightArmRef.current.rotation.z = damp(
          rightArmRef.current.rotation.z,
          -0.08,
          12,
          dt,
        );
        const rightElbowBend = isMoving
          ? -0.3 - Math.max(0, -Math.sin(phase)) * 0.36 * speedRatio
          : -0.15;
        rightElbowRef.current.rotation.x = damp(
          rightElbowRef.current.rotation.x,
          rightElbowBend,
          14,
          dt,
        );
      }

      const leftElbowBend = isMoving
        ? -0.3 - Math.max(0, Math.sin(phase)) * 0.36 * speedRatio
        : -0.15;
      leftElbowRef.current.rotation.x = damp(
        leftElbowRef.current.rotation.x,
        leftElbowBend,
        14,
        dt,
      );
    }

    if (coreRef.current) {
      const pulse =
        1 + Math.sin(idlePhaseRef.current * 2 + phase * 0.5) * 0.14;
      coreRef.current.scale.setScalar(pulse);
      coreRef.current.rotation.y += dt * (1.2 + speedRatio * 2.4);
      coreRef.current.rotation.z += dt * (1.4 + speedRatio * 1.8);
    }

    if (holoRingRef.current) {
      holoRingRef.current.rotation.z -= dt * (1.1 + speedRatio * 1.6);
    }

    if (antennaTipRef.current) {
      const tipScale = 0.9 + Math.sin(idlePhaseRef.current * 3.2) * 0.22;
      antennaTipRef.current.scale.setScalar(tipScale);
    }
  });

  const visorEmissive = atmosphereMood === 'night' ? 1.1 : 0.6;
  const headphoneGlow = atmosphereMood === 'night' ? 1.35 : 0.85;

  return (
    <group name="character-visual">
      {/* Ground Contact Shadow (Walk Mode) */}
      {!isMountedOnBike && (
        <>
          <mesh
            ref={shadowDiscRef}
            position={[0, 0.036, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[0.56, 24]} />
            <meshBasicMaterial
              color="#09090b"
              transparent
              opacity={0.36}
              depthWrite={false}
            />
          </mesh>

          <mesh
            ref={strideAuraRef}
            position={[0, 0.042, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.58, 0.65, 24]} />
            <meshBasicMaterial
              color={nearbyAccent}
              transparent
              opacity={nearbyDestinationId ? 0.55 : 0.22}
              depthWrite={false}
            />
          </mesh>
        </>
      )}

      <group ref={vehicleLeanRef}>
        <group
          ref={wheeliePivotRef}
          position={[0, WHEEL_RADIUS, REAR_AXLE_Z]}
        >
          <group position={[0, -WHEEL_RADIUS, -REAR_AXLE_Z]}>
            {isMountedOnBike && <SportsBikeModel />}

            <group ref={rigRef}>
        {/* Pelvis / Hip Band */}
        <mesh position={[0, 0.78, 0]} castShadow={shadowsEnabled}>
          <cylinderGeometry args={[0.21, 0.2, 0.14, 10]} />
          <meshStandardMaterial color="#27272a" roughness={0.75} />
        </mesh>

        {/* Upper Body Rig */}
        <group ref={torsoRef} position={[0, 1.1, 0]}>
          {/* Breathing Chest & Layered Tech Streetwear Jacket */}
          <group ref={chestBreathRef}>
            {/* Core Jacket Torso */}
            <mesh
              scale={[1.18, 1, 0.74]}
              castShadow={shadowsEnabled}
              receiveShadow
            >
              <cylinderGeometry args={[0.265, 0.225, 0.64, 10]} />
              <meshStandardMaterial
                color="#18181b"
                roughness={0.58}
                metalness={0.2}
              />
            </mesh>

            {/* Inner Crew Tee Trim */}
            <mesh position={[0, 0.27, 0.14]} castShadow={shadowsEnabled}>
              <boxGeometry args={[0.22, 0.1, 0.07]} />
              <meshStandardMaterial color="#e4e4e7" roughness={0.85} />
            </mesh>

            {/* Orange-Rose Layered Front Zip & Accent Stripe */}
            <mesh position={[0, 0.03, 0.18]} castShadow={shadowsEnabled}>
              <boxGeometry args={[0.23, 0.44, 0.045]} />
              <meshStandardMaterial
                color="#f97316"
                roughness={0.42}
                metalness={0.18}
              />
            </mesh>
            <mesh position={[0, 0.03, 0.205]}>
              <boxGeometry args={[0.035, 0.44, 0.015]} />
              <meshStandardMaterial
                color="#f43f5e"
                emissive="#f43f5e"
                emissiveIntensity={0.35}
                roughness={0.35}
              />
            </mesh>

            {/* Chest Tech Pocket Badge */}
            <mesh position={[-0.14, 0.12, 0.19]}>
              <boxGeometry args={[0.075, 0.055, 0.02]} />
              <meshStandardMaterial
                color="#fb923c"
                emissive="#f97316"
                emissiveIntensity={0.5}
                roughness={0.25}
              />
            </mesh>

            {/* Raised Tech Collar & Rolled Hoodie Hood */}
            <mesh position={[0, 0.31, 0.01]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.145, 0.185, 0.11, 10]} />
              <meshStandardMaterial color="#27272a" roughness={0.65} />
            </mesh>
            <mesh
              position={[0, 0.29, -0.15]}
              rotation={[0.45, 0, 0]}
              castShadow={shadowsEnabled}
            >
              <torusGeometry args={[0.16, 0.055, 8, 14, Math.PI * 1.15]} />
              <meshStandardMaterial color="#27272a" roughness={0.7} />
            </mesh>
          </group>

          {/* Utility Belt, Buckle & Side Tech Pouch */}
          <mesh position={[0, -0.27, 0]} scale={[1.15, 1, 0.78]}>
            <cylinderGeometry args={[0.23, 0.23, 0.085, 10]} />
            <meshStandardMaterial color="#3f3f46" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.27, 0.19]}>
            <boxGeometry args={[0.11, 0.09, 0.03]} />
            <meshStandardMaterial
              color="#d4d4d8"
              metalness={0.82}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[-0.27, -0.26, 0.02]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.08, 0.12, 0.13]} />
            <meshStandardMaterial color="#27272a" roughness={0.65} />
          </mesh>

          {/* Dual Backpack Shoulder Straps & Orange Clips */}
          <mesh position={[0.15, 0.08, 0.01]} scale={[1, 1, 2.2]}>
            <boxGeometry args={[0.06, 0.48, 0.16]} />
            <meshStandardMaterial color="#27272a" roughness={0.75} />
          </mesh>
          <mesh position={[-0.15, 0.08, 0.01]} scale={[1, 1, 2.2]}>
            <boxGeometry args={[0.06, 0.48, 0.16]} />
            <meshStandardMaterial color="#27272a" roughness={0.75} />
          </mesh>
          <mesh position={[0.15, 0.06, 0.185]}>
            <boxGeometry args={[0.068, 0.045, 0.025]} />
            <meshStandardMaterial color="#f97316" roughness={0.4} />
          </mesh>
          <mesh position={[-0.15, 0.06, 0.185]}>
            <boxGeometry args={[0.068, 0.045, 0.025]} />
            <meshStandardMaterial color="#f97316" roughness={0.4} />
          </mesh>

          {/* Sculpted Explorer Tech Backpack */}
          <mesh position={[0, 0.03, -0.25]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.38, 0.46, 0.19]} />
            <meshStandardMaterial
              color="#27272a"
              roughness={0.55}
              metalness={0.28}
            />
          </mesh>
          <mesh position={[0, 0.24, -0.24]} castShadow={shadowsEnabled}>
            <boxGeometry args={[0.35, 0.09, 0.21]} />
            <meshStandardMaterial color="#18181b" roughness={0.6} />
          </mesh>
          {/* Side Sensor Canister */}
          <mesh position={[-0.21, 0.02, -0.25]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.045, 0.045, 0.24, 8]} />
            <meshStandardMaterial color="#52525b" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh position={[-0.21, 0.08, -0.25]}>
            <cylinderGeometry args={[0.048, 0.048, 0.035, 8]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#6366f1"
              emissiveIntensity={0.85}
            />
          </mesh>

          {/* Glowing Backpack Telemetry Core & Holo Ring */}
          <mesh ref={coreRef} position={[0, 0.03, -0.36]}>
            <octahedronGeometry args={[0.072, 0]} />
            <meshStandardMaterial
              color={nearbyAccent}
              emissive={nearbyAccent}
              emissiveIntensity={1.6}
              roughness={0.18}
            />
          </mesh>
          <mesh ref={holoRingRef} position={[0, 0.03, -0.355]}>
            <torusGeometry args={[0.115, 0.012, 6, 20]} />
            <meshStandardMaterial
              color="#fb923c"
              emissive="#f97316"
              emissiveIntensity={1.25}
            />
          </mesh>

          {/* Backpack Micro Antenna */}
          <mesh position={[0.14, 0.36, -0.26]}>
            <cylinderGeometry args={[0.012, 0.016, 0.21, 6]} />
            <meshStandardMaterial color="#a1a1aa" metalness={0.75} />
          </mesh>
          <mesh ref={antennaTipRef} position={[0.14, 0.48, -0.26]}>
            <sphereGeometry args={[0.028, 8, 8]} />
            <meshStandardMaterial
              color="#10b981"
              emissive="#34d399"
              emissiveIntensity={1.85}
            />
          </mesh>

          {/* Neck */}
          <mesh position={[0, 0.36, 0.01]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.08, 0.095, 0.14, 10]} />
            <meshStandardMaterial color="#e5af86" roughness={0.75} />
          </mesh>

          {/* Expressive Head, Hair, Eyes, Glasses & Studio Headphones */}
          <group ref={headRef} position={[0, 0.56, 0.02]}>
            {/* Sculpted Head */}
            <mesh
              scale={[0.92, 1.04, 0.94]}
              castShadow={shadowsEnabled}
              receiveShadow
            >
              <dodecahedronGeometry args={[0.22, 1]} />
              <meshStandardMaterial color="#eab68d" roughness={0.7} />
            </mesh>

            {/* Ears */}
            <mesh position={[0.195, -0.02, 0]}>
              <sphereGeometry args={[0.044, 8, 8]} />
              <meshStandardMaterial color="#e0a87e" roughness={0.75} />
            </mesh>
            <mesh position={[-0.195, -0.02, 0]}>
              <sphereGeometry args={[0.044, 8, 8]} />
              <meshStandardMaterial color="#e0a87e" roughness={0.75} />
            </mesh>

            {/* Full-Face Aero Moto Helmet while riding; classic hair/headphones/glasses while walking */}
            {isMountedOnBike ? (
              <group name="racing-helmet">
                {/* Main Glossy Composite Shell Matched to Bike Livery */}
                <mesh
                  position={[0, 0.04, -0.01]}
                  scale={[1.08, 1.08, 1.18]}
                  castShadow={shadowsEnabled}
                >
                  <sphereGeometry args={[0.25, 18, 16]} />
                  <meshStandardMaterial
                    color={BIKE_PAINT_MAP[paintId].primary}
                    roughness={0.18}
                    metalness={0.5}
                  />
                </mesh>

                {/* Center Racing Crown Stripe */}
                <mesh
                  position={[0, 0.17, -0.02]}
                  rotation={[0.08, 0, 0]}
                >
                  <boxGeometry args={[0.09, 0.18, 0.42]} />
                  <meshStandardMaterial
                    color="#18181b"
                    roughness={0.32}
                    metalness={0.4}
                  />
                </mesh>
                <mesh position={[0, 0.275, -0.04]}>
                  <boxGeometry args={[0.032, 0.022, 0.34]} />
                  <meshStandardMaterial
                    color={BIKE_PAINT_MAP[paintId].accent}
                    emissive={BIKE_PAINT_MAP[paintId].accent}
                    emissiveIntensity={0.45}
                  />
                </mesh>

                {/* Rear Aero Spoiler Wing */}
                <mesh
                  position={[0, 0.14, -0.27]}
                  rotation={[-0.25, 0, 0]}
                  castShadow={shadowsEnabled}
                >
                  <boxGeometry args={[0.24, 0.055, 0.14]} />
                  <meshStandardMaterial
                    color="#18181b"
                    roughness={0.3}
                    metalness={0.55}
                  />
                </mesh>

                {/* Full-Face Chin Guard Bar */}
                <mesh
                  position={[0, -0.1, 0.14]}
                  rotation={[0.16, 0, 0]}
                  castShadow={shadowsEnabled}
                >
                  <boxGeometry args={[0.38, 0.14, 0.26]} />
                  <meshStandardMaterial
                    color="#18181b"
                    roughness={0.35}
                    metalness={0.45}
                  />
                </mesh>
                {/* Chin Air Intake Vent */}
                <mesh position={[0, -0.11, 0.275]}>
                  <boxGeometry args={[0.16, 0.055, 0.024]} />
                  <meshStandardMaterial
                    color={BIKE_PAINT_MAP[paintId].accent}
                    roughness={0.4}
                  />
                </mesh>

                {/* Curved Smoked Tinted Racing Visor */}
                <mesh position={[0, 0.03, 0.045]}>
                  <cylinderGeometry
                    args={[0.252, 0.252, 0.145, 20, 1, true, -Math.PI * 0.36, Math.PI * 0.72]}
                  />
                  <meshStandardMaterial
                    color="#09090b"
                    emissive={BIKE_PAINT_MAP[paintId].glow}
                    emissiveIntensity={atmosphereMood === 'night' ? 0.32 : 0.14}
                    roughness={0.08}
                    metalness={0.85}
                    transparent
                    opacity={0.88}
                  />
                </mesh>

                {/* Side Visor Hinge Pivot Discs */}
                {[-1, 1].map((side) => (
                  <mesh
                    key={side}
                    position={[side * 0.255, 0.03, 0.02]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[0.042, 0.042, 0.02, 12]} />
                    <meshStandardMaterial color="#71717a" metalness={0.8} roughness={0.25} />
                  </mesh>
                ))}
              </group>
            ) : (
              <>
                {/* Multi-Layered Stylized Hair */}
                <mesh
                  position={[0, 0.12, -0.025]}
                  scale={[1.03, 0.72, 1.05]}
                  castShadow={shadowsEnabled}
                >
                  <dodecahedronGeometry args={[0.215, 1]} />
                  <meshStandardMaterial color="#18181b" roughness={0.82} />
                </mesh>
                {/* Back Hair Taper */}
                <mesh
                  position={[0, 0.02, -0.15]}
                  scale={[0.95, 0.88, 0.5]}
                  castShadow={shadowsEnabled}
                >
                  <sphereGeometry args={[0.2, 10, 8]} />
                  <meshStandardMaterial color="#18181b" roughness={0.84} />
                </mesh>
                {/* Front Swept Bangs */}
                <mesh
                  position={[0.03, 0.165, 0.12]}
                  rotation={[-0.25, 0.18, -0.22]}
                  castShadow={shadowsEnabled}
                >
                  <boxGeometry args={[0.25, 0.085, 0.14]} />
                  <meshStandardMaterial color="#18181b" roughness={0.82} />
                </mesh>
                <mesh
                  position={[-0.08, 0.145, 0.13]}
                  rotation={[-0.2, -0.2, 0.25]}
                  castShadow={shadowsEnabled}
                >
                  <boxGeometry args={[0.14, 0.065, 0.11]} />
                  <meshStandardMaterial color="#27272a" roughness={0.82} />
                </mesh>

                {/* Over-Ear Developer Headphones */}
                <mesh position={[0, 0.06, -0.01]} rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[0.225, 0.024, 8, 20, Math.PI]} />
                  <meshStandardMaterial color="#18181b" roughness={0.4} metalness={0.45} />
                </mesh>
                {/* Left Earcup */}
                <group position={[0.215, -0.01, -0.01]}>
                  <mesh rotation={[0, 0, Math.PI / 2]} castShadow={shadowsEnabled}>
                    <cylinderGeometry args={[0.075, 0.075, 0.055, 12]} />
                    <meshStandardMaterial color="#27272a" roughness={0.42} metalness={0.4} />
                  </mesh>
                  <mesh position={[0.03, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <torusGeometry args={[0.052, 0.009, 6, 16]} />
                    <meshStandardMaterial
                      color="#f97316"
                      emissive="#f97316"
                      emissiveIntensity={headphoneGlow}
                    />
                  </mesh>
                </group>
                {/* Right Earcup */}
                <group position={[-0.215, -0.01, -0.01]}>
                  <mesh rotation={[0, 0, Math.PI / 2]} castShadow={shadowsEnabled}>
                    <cylinderGeometry args={[0.075, 0.075, 0.055, 12]} />
                    <meshStandardMaterial color="#27272a" roughness={0.42} metalness={0.4} />
                  </mesh>
                  <mesh position={[-0.03, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                    <torusGeometry args={[0.052, 0.009, 6, 16]} />
                    <meshStandardMaterial
                      color="#f97316"
                      emissive="#f97316"
                      emissiveIntensity={headphoneGlow}
                    />
                  </mesh>
                </group>

                {/* Eyes & Eyebrows */}
                <mesh position={[0.068, 0.082, 0.175]} rotation={[0, 0, -0.06]}>
                  <boxGeometry args={[0.075, 0.016, 0.02]} />
                  <meshStandardMaterial color="#18181b" roughness={0.8} />
                </mesh>
                <mesh position={[-0.068, 0.082, 0.175]} rotation={[0, 0, 0.06]}>
                  <boxGeometry args={[0.075, 0.016, 0.02]} />
                  <meshStandardMaterial color="#18181b" roughness={0.8} />
                </mesh>
                <mesh ref={leftEyeRef} position={[0.068, 0.034, 0.184]}>
                  <sphereGeometry args={[0.022, 8, 8]} />
                  <meshStandardMaterial color="#18181b" roughness={0.25} />
                </mesh>
                <mesh ref={rightEyeRef} position={[-0.068, 0.034, 0.184]}>
                  <sphereGeometry args={[0.022, 8, 8]} />
                  <meshStandardMaterial color="#18181b" roughness={0.25} />
                </mesh>

                {/* Nose Bridge & Friendly Smile */}
                <mesh position={[0, -0.015, 0.2]}>
                  <boxGeometry args={[0.04, 0.055, 0.038]} />
                  <meshStandardMaterial color="#dfa377" roughness={0.75} />
                </mesh>
                <mesh position={[0, -0.078, 0.182]} rotation={[0.15, 0, 0]}>
                  <boxGeometry args={[0.075, 0.014, 0.02]} />
                  <meshStandardMaterial color="#9a3412" roughness={0.8} />
                </mesh>

                {/* Sleek Translucent Developer Glasses */}
                <mesh position={[0.072, 0.034, 0.202]}>
                  <boxGeometry args={[0.105, 0.062, 0.016]} />
                  <meshStandardMaterial
                    color="#fb923c"
                    emissive="#f97316"
                    emissiveIntensity={visorEmissive}
                    roughness={0.14}
                    metalness={0.65}
                    transparent
                    opacity={0.76}
                  />
                </mesh>
                <mesh position={[-0.072, 0.034, 0.202]}>
                  <boxGeometry args={[0.105, 0.062, 0.016]} />
                  <meshStandardMaterial
                    color="#fb923c"
                    emissive="#f97316"
                    emissiveIntensity={visorEmissive}
                    roughness={0.14}
                    metalness={0.65}
                    transparent
                    opacity={0.76}
                  />
                </mesh>
                <mesh position={[0, 0.042, 0.204]}>
                  <boxGeometry args={[0.048, 0.015, 0.018]} />
                  <meshStandardMaterial color="#18181b" roughness={0.35} />
                </mesh>
                {/* Glasses Temple Arms */}
                <mesh position={[0.135, 0.042, 0.135]}>
                  <boxGeometry args={[0.014, 0.014, 0.14]} />
                  <meshStandardMaterial color="#18181b" roughness={0.35} />
                </mesh>
                <mesh position={[-0.135, 0.042, 0.135]}>
                  <boxGeometry args={[0.014, 0.014, 0.14]} />
                  <meshStandardMaterial color="#18181b" roughness={0.35} />
                </mesh>
              </>
            )}
          </group>

          {/* Left Articulated Arm + Smartwatch + Sculpted Hand */}
          <group ref={leftArmRef} position={[0.35, 0.23, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <sphereGeometry args={[0.095, 10, 10]} />
              <meshStandardMaterial color="#f97316" roughness={0.48} />
            </mesh>
            <mesh position={[0, -0.14, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.078, 0.068, 0.26, 8]} />
              <meshStandardMaterial color="#27272a" roughness={0.68} />
            </mesh>
            <group ref={leftElbowRef} position={[0, -0.27, 0]}>
              <mesh position={[0, -0.12, 0]} castShadow={shadowsEnabled}>
                <cylinderGeometry args={[0.066, 0.056, 0.24, 8]} />
                <meshStandardMaterial color="#3f3f46" roughness={0.68} />
              </mesh>
              {/* Smartwatch Band & Glowing Face */}
              <mesh position={[0, -0.205, 0]}>
                <cylinderGeometry args={[0.062, 0.062, 0.032, 8]} />
                <meshStandardMaterial color="#18181b" roughness={0.4} />
              </mesh>
              <mesh position={[0.055, -0.205, 0.02]}>
                <boxGeometry args={[0.018, 0.028, 0.028]} />
                <meshStandardMaterial
                  color="#10b981"
                  emissive="#10b981"
                  emissiveIntensity={1.15}
                />
              </mesh>
              {/* Hand / Riding Glove + Thumb */}
              <mesh position={[0, -0.265, 0]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.085, 0.1, 0.075]} />
                <meshStandardMaterial
                  color={isMountedOnBike ? '#18181b' : '#eab68d'}
                  roughness={isMountedOnBike ? 0.45 : 0.75}
                />
              </mesh>
              <mesh position={[-0.045, -0.25, 0.032]}>
                <boxGeometry args={[0.028, 0.055, 0.028]} />
                <meshStandardMaterial
                  color={isMountedOnBike ? BIKE_PAINT_MAP[paintId].accent : '#e0a87e'}
                  roughness={isMountedOnBike ? 0.4 : 0.75}
                />
              </mesh>
            </group>
          </group>

          {/* Right Articulated Arm + Sculpted Hand (Waves on Zone Arrival) */}
          <group ref={rightArmRef} position={[-0.35, 0.23, 0]}>
            <mesh castShadow={shadowsEnabled}>
              <sphereGeometry args={[0.095, 10, 10]} />
              <meshStandardMaterial color="#f97316" roughness={0.48} />
            </mesh>
            <mesh position={[0, -0.14, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.078, 0.068, 0.26, 8]} />
              <meshStandardMaterial color="#27272a" roughness={0.68} />
            </mesh>
            <group ref={rightElbowRef} position={[0, -0.27, 0]}>
              <mesh position={[0, -0.12, 0]} castShadow={shadowsEnabled}>
                <cylinderGeometry args={[0.066, 0.056, 0.24, 8]} />
                <meshStandardMaterial color="#3f3f46" roughness={0.68} />
              </mesh>
              <mesh position={[0, -0.265, 0]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.085, 0.1, 0.075]} />
                <meshStandardMaterial
                  color={isMountedOnBike ? '#18181b' : '#eab68d'}
                  roughness={isMountedOnBike ? 0.45 : 0.75}
                />
              </mesh>
              <mesh position={[0.045, -0.25, 0.032]}>
                <boxGeometry args={[0.028, 0.055, 0.028]} />
                <meshStandardMaterial
                  color={isMountedOnBike ? BIKE_PAINT_MAP[paintId].accent : '#e0a87e'}
                  roughness={isMountedOnBike ? 0.4 : 0.75}
                />
              </mesh>
            </group>
          </group>
        </group>

        {/* MotoGP Racing Knee Sliders (Visible only while riding) */}
        <group ref={leftLegRef} position={[0.135, 0.78, 0]}>
          <mesh position={[0, -0.18, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.102, 0.086, 0.36, 8]} />
            <meshStandardMaterial color="#27272a" roughness={0.76} />
          </mesh>
          <group ref={leftKneeRef} position={[0, -0.36, 0]}>
            {isMountedOnBike && (
              <mesh position={[0.085, 0.02, 0.04]}>
                <boxGeometry args={[0.036, 0.11, 0.085]} />
                <meshStandardMaterial
                  color={BIKE_PAINT_MAP[paintId].accent}
                  roughness={0.35}
                />
              </mesh>
            )}
            <mesh position={[0, -0.16, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.084, 0.072, 0.32, 8]} />
              <meshStandardMaterial color="#3f3f46" roughness={0.76} />
            </mesh>
            <group ref={leftFootRef} position={[0, -0.33, 0]}>
              <mesh position={[0, -0.01, 0.04]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.175, 0.11, 0.25]} />
                <meshStandardMaterial color="#18181b" roughness={0.55} />
              </mesh>
              <mesh position={[0, -0.02, 0.16]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.165, 0.08, 0.06]} />
                <meshStandardMaterial color="#27272a" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.01, -0.08]}>
                <boxGeometry args={[0.182, 0.065, 0.042]} />
                <meshStandardMaterial color="#f97316" roughness={0.42} />
              </mesh>
              <mesh position={[0, 0.04, 0.07]}>
                <boxGeometry args={[0.11, 0.022, 0.08]} />
                <meshStandardMaterial color="#fb923c" roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.075, 0.05]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.19, 0.042, 0.285]} />
                <meshStandardMaterial color="#f4f4f5" roughness={0.68} />
              </mesh>
            </group>
          </group>
        </group>

        {/* Right Articulated Leg + Ankle + Sneaker (+ Knee Slider when riding) */}
        <group ref={rightLegRef} position={[-0.135, 0.78, 0]}>
          <mesh position={[0, -0.18, 0]} castShadow={shadowsEnabled}>
            <cylinderGeometry args={[0.102, 0.086, 0.36, 8]} />
            <meshStandardMaterial color="#27272a" roughness={0.76} />
          </mesh>
          <group ref={rightKneeRef} position={[0, -0.36, 0]}>
            {isMountedOnBike && (
              <mesh position={[-0.085, 0.02, 0.04]}>
                <boxGeometry args={[0.036, 0.11, 0.085]} />
                <meshStandardMaterial
                  color={BIKE_PAINT_MAP[paintId].accent}
                  roughness={0.35}
                />
              </mesh>
            )}
            <mesh position={[0, -0.16, 0]} castShadow={shadowsEnabled}>
              <cylinderGeometry args={[0.084, 0.072, 0.32, 8]} />
              <meshStandardMaterial color="#3f3f46" roughness={0.76} />
            </mesh>
            <group ref={rightFootRef} position={[0, -0.33, 0]}>
              <mesh position={[0, -0.01, 0.04]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.175, 0.11, 0.25]} />
                <meshStandardMaterial color="#18181b" roughness={0.55} />
              </mesh>
              <mesh position={[0, -0.02, 0.16]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.165, 0.08, 0.06]} />
                <meshStandardMaterial color="#27272a" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.01, -0.08]}>
                <boxGeometry args={[0.182, 0.065, 0.042]} />
                <meshStandardMaterial color="#f97316" roughness={0.42} />
              </mesh>
              <mesh position={[0, 0.04, 0.07]}>
                <boxGeometry args={[0.11, 0.022, 0.08]} />
                <meshStandardMaterial color="#fb923c" roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.075, 0.05]} castShadow={shadowsEnabled}>
                <boxGeometry args={[0.19, 0.042, 0.285]} />
                <meshStandardMaterial color="#f4f4f5" roughness={0.68} />
              </mesh>
            </group>
          </group>
        </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
