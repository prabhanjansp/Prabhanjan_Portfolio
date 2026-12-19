import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DESTINATION_MAP } from '@/data/world';
import { useKeyboardControls } from '@/hooks';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { resolveWorldCollisions } from '@/scene/world/collisions';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { clamp, damp, dampAngle } from '@/utils/math';
import { CharacterModel } from './CharacterModel';

const BASE_SPEED = 9.2;
const SPRINT_SPEED = 12.2;
const ACCELERATION = 26;
const DECELERATION = 20;
const TURN_SPEED = 13;
const CHARACTER_RADIUS = 0.55;

export function CharacterController() {
  const groupRef = useRef<THREE.Group>(null);
  const keysRef = useKeyboardControls();
  const { camera } = useThree();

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
    if (!groupRef.current) return;
    const [x, , z] = worldRuntime.character.position;
    const y = getTerrainHeight(x, z);
    worldRuntime.character.position[1] = y;
    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.y = worldRuntime.character.rotationY;
  }, []);

  useEffect(() => {
    if (!teleportTargetId || !groupRef.current) return;
    const dest = DESTINATION_MAP[teleportTargetId];
    const [x, , z] = worldRuntime.character.position;
    const y = getTerrainHeight(x, z);

    const faceAngle = Math.atan2(
      dest.position[0] - x,
      dest.position[2] - z,
    );
    worldRuntime.character.position[1] = y;
    worldRuntime.character.rotationY = faceAngle;

    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.y = faceAngle;
    setLocomotionState('idle');
    clearTeleportTarget();
  }, [teleportTargetId, clearTeleportTarget, setLocomotionState]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const { isPaused, isPanelOpen } = usePortfolioStore.getState();

    if (isPaused || isPanelOpen) {
      worldRuntime.character.velocity[0] = damp(
        worldRuntime.character.velocity[0],
        0,
        DECELERATION,
        dt,
      );
      worldRuntime.character.velocity[2] = damp(
        worldRuntime.character.velocity[2],
        0,
        DECELERATION,
        dt,
      );
      worldRuntime.character.speed = Math.hypot(
        worldRuntime.character.velocity[0],
        worldRuntime.character.velocity[2],
      );
      if (worldRuntime.character.speed < 0.08) {
        worldRuntime.character.speed = 0;
        worldRuntime.character.locomotion = 'idle';
        setLocomotionState('idle');
      }
      return;
    }

    const keys = keysRef.current;
    const kbForward = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0);
    const kbRight = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    const joyX = worldRuntime.joystickInput.x;
    const joyY = worldRuntime.joystickInput.y;

    const rawForward = clamp(kbForward + joyY, -1, 1);
    const rawRight = clamp(kbRight + joyX, -1, 1);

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

    const hasInput = inputMag > 0.05;
    const activeMaxSpeed = keys.sprint ? SPRINT_SPEED : BASE_SPEED;
    const targetVx = hasInput ? moveX * activeMaxSpeed : 0;
    const targetVz = hasInput ? moveZ * activeMaxSpeed : 0;
    const rate = hasInput ? ACCELERATION : DECELERATION;

    const vx = damp(worldRuntime.character.velocity[0], targetVx, rate, dt);
    const vz = damp(worldRuntime.character.velocity[2], targetVz, rate, dt);

    worldRuntime.character.velocity[0] = vx;
    worldRuntime.character.velocity[2] = vz;

    const speed = Math.hypot(vx, vz);
    worldRuntime.character.speed = speed < 0.04 ? 0 : speed;

    if (worldRuntime.character.speed > 0.04) {
      const candidateX = worldRuntime.character.position[0] + vx * dt;
      const candidateZ = worldRuntime.character.position[2] + vz * dt;

      resolveWorldCollisions(
        candidateX,
        candidateZ,
        CHARACTER_RADIUS,
        collisionOut,
      );

      const groundY = getTerrainHeight(collisionOut.x, collisionOut.z);
      worldRuntime.character.position[0] = collisionOut.x;
      worldRuntime.character.position[1] = groundY;
      worldRuntime.character.position[2] = collisionOut.z;

      const targetYaw = Math.atan2(vx, vz);
      worldRuntime.character.rotationY = dampAngle(
        worldRuntime.character.rotationY,
        targetYaw,
        TURN_SPEED,
        dt,
      );

      group.position.set(collisionOut.x, groundY, collisionOut.z);
      group.rotation.y = worldRuntime.character.rotationY;

      if (worldRuntime.character.locomotion !== 'walking') {
        worldRuntime.character.locomotion = 'walking';
        setLocomotionState('walking');
      }
    } else if (worldRuntime.character.locomotion !== 'idle') {
      worldRuntime.character.locomotion = 'idle';
      setLocomotionState('idle');
    }
  });

  return (
    <group ref={groupRef} name="playable-character">
      <CharacterModel />
    </group>
  );
}
