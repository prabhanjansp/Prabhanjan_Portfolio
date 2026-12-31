import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { BIKE_RIDE_SPECS, DESTINATION_MAP } from '@/data/world';
import { useKeyboardControls, type KeyboardInputState } from '@/hooks';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { resolveWorldCollisions } from '@/scene/world/collisions';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import type { BikeRideSpec, CharacterLocomotionState } from '@/types';
import { clamp, damp, dampAngle } from '@/utils/math';
import { soundEffects } from '@/utils/sound';
import { CharacterModel } from './CharacterModel';

const WALK_BASE_SPEED = 9.2;
const WALK_SPRINT_SPEED = 12.2;
const WALK_ACCELERATION = 26;
const WALK_DECELERATION = 20;
const WALK_TURN_SPEED = 13;
const WALK_RADIUS = 0.55;
const BIKE_RADIUS = 0.95;
const BIKE_WHEEL_RADIUS = 0.38;

function applyPausedCharacterState(
  dt: number,
  wasBoostingRef: MutableRefObject<boolean>,
  setLocomotionState: (locomotion: CharacterLocomotionState) => void,
): void {
  const { character, bike } = worldRuntime;
  character.velocity[0] = damp(character.velocity[0], 0, WALK_DECELERATION, dt);
  character.velocity[2] = damp(character.velocity[2], 0, WALK_DECELERATION, dt);
  character.speed = Math.hypot(character.velocity[0], character.velocity[2]);

  bike.isBraking = false;
  bike.isBoosting = false;
  bike.steerInput = damp(bike.steerInput, 0, 10, dt);
  bike.leanAngle = damp(bike.leanAngle, 0, 10, dt);
  bike.wheeliePitch = damp(bike.wheeliePitch, 0, 12, dt);
  wasBoostingRef.current = false;

  if (character.speed < 0.08) {
    character.speed = 0;
    character.locomotion = 'idle';
    setLocomotionState('idle');
  }
}

function computeCameraRelativeMove(
  keys: KeyboardInputState,
  camera: THREE.Camera,
  camForward: THREE.Vector3,
  camRight: THREE.Vector3,
): { moveX: number; moveZ: number; hasInput: boolean } {
  const kbForward = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0);
  const kbRight = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

  const rawForward = clamp(kbForward + worldRuntime.joystickInput.y, -1, 1);
  const rawRight = clamp(kbRight + worldRuntime.joystickInput.x, -1, 1);

  camera.getWorldDirection(camForward);
  camForward.y = 0;
  if (camForward.lengthSq() < 0.0001) {
    camForward.set(0, 0, -1);
  } else {
    camForward.normalize();
  }
  camRight.set(-camForward.z, 0, camForward.x);

  let moveX = camForward.x * rawForward + camRight.x * rawRight;
  let moveZ = camForward.z * rawForward + camRight.z * rawRight;
  const inputMag = Math.hypot(moveX, moveZ);

  if (inputMag > 1) {
    moveX /= inputMag;
    moveZ /= inputMag;
  }

  return { moveX, moveZ, hasInput: inputMag > 0.05 };
}

function stepBikeNitro(
  isMountedOnBike: boolean,
  hasInput: boolean,
  wantsBoostKey: boolean,
  dt: number,
  wasBoostingRef: MutableRefObject<boolean>,
): boolean {
  const wantsBoost = isMountedOnBike && hasInput && wantsBoostKey;
  const canBoost = wantsBoost && worldRuntime.bike.nitroLevel > 3;

  if (canBoost) {
    worldRuntime.bike.nitroLevel = Math.max(
      0,
      worldRuntime.bike.nitroLevel - 22 * dt,
    );
    if (!wasBoostingRef.current) {
      soundEffects.boostEngage();
    }
  } else {
    const rechargeRate = hasInput ? 14 : 24;
    worldRuntime.bike.nitroLevel = Math.min(
      100,
      worldRuntime.bike.nitroLevel + rechargeRate * dt,
    );
  }

  wasBoostingRef.current = canBoost;
  worldRuntime.bike.isBoosting = canBoost;
  return canBoost;
}

function resolveMaxSpeed(
  isMountedOnBike: boolean,
  bikeSpec: BikeRideSpec,
  canBoost: boolean,
  isSprinting: boolean,
): number {
  if (isMountedOnBike) {
    const boostScale = canBoost ? bikeSpec.boostMultiplier : 1;
    return bikeSpec.maxSpeed * boostScale;
  }
  return isSprinting ? WALK_SPRINT_SPEED : WALK_BASE_SPEED;
}

function resolveTargetBikePitch(
  wantsWheelie: boolean,
  canBoost: boolean,
  isBraking: boolean,
): number {
  if (wantsWheelie) return 0.42;
  if (canBoost) return 0.11;
  if (isBraking) return -0.075;
  return 0;
}

function updateActiveBikeKinematics(
  dt: number,
  speed: number,
  yawDelta: number,
  bikeSpec: BikeRideSpec,
  wantsWheelie: boolean,
  canBoost: boolean,
): void {
  const { bike } = worldRuntime;
  const speedNorm = clamp(speed / bikeSpec.maxSpeed, 0, 1.15);
  const targetSteer = clamp(-yawDelta * 2.6, -1, 1);

  bike.steerInput = damp(bike.steerInput, targetSteer, 10, dt);
  bike.leanAngle =
    bike.steerInput * bikeSpec.maxLeanRad * clamp(speedNorm, 0.2, 1);
  bike.wheelRotation =
    (bike.wheelRotation + (speed * dt) / BIKE_WHEEL_RADIUS) % (Math.PI * 200);

  const targetPitch = resolveTargetBikePitch(
    wantsWheelie,
    canBoost,
    bike.isBraking,
  );
  bike.wheeliePitch = damp(bike.wheeliePitch, targetPitch, 10, dt);
  bike.suspensionOffset =
    Math.sin(bike.wheelRotation * 0.7) * 0.007 * speedNorm;
}

function dampIdleBikeKinematics(dt: number): void {
  const { bike } = worldRuntime;
  bike.steerInput = damp(bike.steerInput, 0, 10, dt);
  bike.leanAngle = damp(bike.leanAngle, 0, 10, dt);
  bike.wheeliePitch = damp(bike.wheeliePitch, 0, 12, dt);
  bike.suspensionOffset = damp(bike.suspensionOffset, 0, 10, dt);
}

/**
 * Controls player walking and sports-bike riding physics, terrain grounding,
 * collisions, and camera-relative steering inside the 3D scene loop.
 */
export function CharacterController() {
  const groupRef = useRef<THREE.Group>(null);
  const keysRef = useKeyboardControls();
  const { camera } = useThree();
  const wasBoostingRef = useRef(false);

  const teleportTargetId = usePortfolioStore((state) => state.teleportTargetId);
  const clearTeleportTarget = usePortfolioStore(
    (state) => state.clearTeleportTarget,
  );
  const setLocomotionState = usePortfolioStore(
    (state) => state.setLocomotionState,
  );

  const camForward = useMemo(() => new THREE.Vector3(), []);
  const camRight = useMemo(() => new THREE.Vector3(), []);
  const collisionOut = useMemo(() => ({ x: 0, z: 0 }), []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    const [x, , z] = worldRuntime.character.position;
    const y = getTerrainHeight(x, z);
    worldRuntime.character.position[1] = y;
    group.position.set(x, y, z);
    group.rotation.y = worldRuntime.character.rotationY;
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    if (!teleportTargetId || !group) return;

    const dest = DESTINATION_MAP[teleportTargetId];
    const [x, , z] = worldRuntime.character.position;
    const y = getTerrainHeight(x, z);
    const faceAngle = Math.atan2(dest.position[0] - x, dest.position[2] - z);

    worldRuntime.character.position[1] = y;
    worldRuntime.character.rotationY = faceAngle;
    worldRuntime.bike.leanAngle = 0;
    worldRuntime.bike.wheeliePitch = 0;
    worldRuntime.bike.steerInput = 0;

    group.position.set(x, y, z);
    group.rotation.y = faceAngle;
    setLocomotionState('idle');
    clearTeleportTarget();
  }, [teleportTargetId, clearTeleportTarget, setLocomotionState]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const { isPaused, isPanelOpen, isMountedOnBike, rideMode } =
      usePortfolioStore.getState();

    if (isPaused || isPanelOpen) {
      applyPausedCharacterState(dt, wasBoostingRef, setLocomotionState);
      return;
    }

    const keys = keysRef.current;
    const { moveX, moveZ, hasInput } = computeCameraRelativeMove(
      keys,
      camera,
      camForward,
      camRight,
    );
    const bikeSpec = BIKE_RIDE_SPECS[rideMode];
    const wantsBoostKey = Boolean(
      keys.boost || keys.sprint || worldRuntime.bike.touchBoost,
    );
    const canBoost = stepBikeNitro(
      isMountedOnBike,
      hasInput,
      wantsBoostKey,
      dt,
      wasBoostingRef,
    );

    const maxSpeed = resolveMaxSpeed(
      isMountedOnBike,
      bikeSpec,
      canBoost,
      keys.sprint,
    );
    const accelRate = isMountedOnBike
      ? bikeSpec.acceleration * (canBoost ? 1.35 : 1)
      : WALK_ACCELERATION;
    const decelRate = isMountedOnBike ? bikeSpec.deceleration : WALK_DECELERATION;
    const turnSpeed = isMountedOnBike ? bikeSpec.turnSpeed : WALK_TURN_SPEED;
    const colliderRadius = isMountedOnBike ? BIKE_RADIUS : WALK_RADIUS;

    const prevVx = worldRuntime.character.velocity[0];
    const prevVz = worldRuntime.character.velocity[2];
    const rate = hasInput ? accelRate : decelRate;
    const vx = damp(prevVx, hasInput ? moveX * maxSpeed : 0, rate, dt);
    const vz = damp(prevVz, hasInput ? moveZ * maxSpeed : 0, rate, dt);

    worldRuntime.character.velocity[0] = vx;
    worldRuntime.character.velocity[2] = vz;

    const speed = Math.hypot(vx, vz);
    worldRuntime.character.speed = speed < 0.04 ? 0 : speed;

    const alignment = hasInput ? prevVx * moveX + prevVz * moveZ : 0;
    worldRuntime.bike.isBraking =
      isMountedOnBike && speed > 1.0 && (!hasInput || alignment < -0.2);

    if (worldRuntime.character.speed <= 0.04) {
      dampIdleBikeKinematics(dt);
      if (worldRuntime.character.locomotion !== 'idle') {
        worldRuntime.character.locomotion = 'idle';
        setLocomotionState('idle');
      }
      return;
    }

    const candidateX = worldRuntime.character.position[0] + vx * dt;
    const candidateZ = worldRuntime.character.position[2] + vz * dt;
    resolveWorldCollisions(candidateX, candidateZ, colliderRadius, collisionOut);

    const groundY = getTerrainHeight(collisionOut.x, collisionOut.z);
    worldRuntime.character.position[0] = collisionOut.x;
    worldRuntime.character.position[1] = groundY;
    worldRuntime.character.position[2] = collisionOut.z;

    const prevYaw = worldRuntime.character.rotationY;
    const targetYaw = Math.atan2(vx, vz);
    const yawDelta = Math.atan2(
      Math.sin(targetYaw - prevYaw),
      Math.cos(targetYaw - prevYaw),
    );
    const nextYaw = dampAngle(prevYaw, targetYaw, turnSpeed, dt);
    worldRuntime.character.rotationY = nextYaw;

    if (isMountedOnBike) {
      const wantsWheelie =
        (keys.wheelie || worldRuntime.bike.touchWheelie) && speed > 1.8;
      updateActiveBikeKinematics(
        dt,
        speed,
        yawDelta,
        bikeSpec,
        wantsWheelie,
        canBoost,
      );
    }

    group.position.set(collisionOut.x, groundY, collisionOut.z);
    group.rotation.y = nextYaw;

    if (worldRuntime.character.locomotion !== 'walking') {
      worldRuntime.character.locomotion = 'walking';
      setLocomotionState('walking');
    }
  });

  return (
    <group ref={groupRef} name="playable-character">
      <CharacterModel />
    </group>
  );
}
