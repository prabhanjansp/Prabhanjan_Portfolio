import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { DESTINATIONS, WORLD_BOUNDS } from '@/data/world';
import { getTerrainHeight } from '@/scene/environment/terrainHeight';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { clamp, damp, dampAngle } from '@/utils/math';

const DRAG_YAW_SENSITIVITY = 0.0055;
const DRAG_HEIGHT_SENSITIVITY = 0.022;
const WHEEL_ZOOM_SENSITIVITY = 0.0045;

export function CameraFollowController() {
  const { camera, gl } = useThree();
  const updateCameraConfig = usePortfolioStore(
    (state) => state.updateCameraConfig,
  );

  const isLoaded = usePortfolioStore((state) => state.isLoaded);

  const targetYawRef = useRef(0);
  const currentYawRef = useRef(0);
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(
    new Map(),
  );
  const lastPinchDistRef = useRef<number | null>(null);
  const introOffsetRef = useRef({ distance: 8.5, height: 5.0 });

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const smoothedPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLookAt = useMemo(() => new THREE.Vector3(), []);
  const smoothedLookAt = useMemo(() => new THREE.Vector3(), []);
  const initializedRef = useRef(false);

  useEffect(() => {
    const [cx, cy, cz] = worldRuntime.character.position;
    const { distance, height } = usePortfolioStore.getState().cameraConfig;
    const yaw = targetYawRef.current;

    const initX =
      cx +
      Math.sin(yaw) * (distance + introOffsetRef.current.distance);
    const initZ =
      cz +
      Math.cos(yaw) * (distance + introOffsetRef.current.distance);
    const initY = Math.max(
      cy + height + introOffsetRef.current.height,
      getTerrainHeight(initX, initZ) + 1.4,
    );

    smoothedPos.set(initX, initY, initZ);
    smoothedLookAt.set(cx, cy + 1.45, cz);
    camera.position.copy(smoothedPos);
    camera.lookAt(smoothedLookAt);
    initializedRef.current = true;
  }, [camera, smoothedLookAt, smoothedPos]);

  useEffect(() => {
    if (!isLoaded) return undefined;

    const ctx = gsap.context(() => {
      gsap.to(introOffsetRef.current, {
        distance: 0,
        height: 0,
        duration: 1.5,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, [isLoaded]);

  useEffect(() => {
    const dom = gl.domElement;
    const pointers = activePointersRef.current;

    const getPinchDistance = (): number | null => {
      if (pointers.size < 2) return null;
      const iter = pointers.values();
      const first = iter.next().value;
      const second = iter.next().value;
      if (!first || !second) return null;
      return Math.hypot(first.x - second.x, first.y - second.y);
    };

    const handlePointerDown = (event: PointerEvent) => {
      const { isPanelOpen, isPaused } = usePortfolioStore.getState();
      if (isPanelOpen || isPaused) return;
      if (event.pointerType === 'mouse' && event.button !== 0 && event.button !== 2) {
        return;
      }

      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        lastPinchDistRef.current = getPinchDistance();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!pointers.has(event.pointerId)) return;

      const { isPanelOpen, isPaused, cameraConfig } =
        usePortfolioStore.getState();
      if (isPanelOpen || isPaused) {
        pointers.clear();
        lastPinchDistRef.current = null;
        return;
      }

      const prev = pointers.get(event.pointerId);
      if (!prev) return;
      const dx = event.clientX - prev.x;
      const dy = event.clientY - prev.y;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size >= 2) {
        const currentPinch = getPinchDistance();
        if (currentPinch !== null && lastPinchDistRef.current !== null) {
          const pinchDelta = lastPinchDistRef.current - currentPinch;
          const nextDistance = clamp(
            cameraConfig.distance + pinchDelta * 0.025,
            cameraConfig.minDistance,
            cameraConfig.maxDistance,
          );
          updateCameraConfig({ distance: Number(nextDistance.toFixed(2)) });
        }
        lastPinchDistRef.current = currentPinch;
        return;
      }

      targetYawRef.current -= dx * DRAG_YAW_SENSITIVITY;

      const nextHeight = clamp(
        cameraConfig.height + dy * DRAG_HEIGHT_SENSITIVITY,
        cameraConfig.minHeight,
        cameraConfig.maxHeight,
      );
      if (Math.abs(nextHeight - cameraConfig.height) > 0.01) {
        updateCameraConfig({ height: nextHeight });
      }
    };

    const handlePointerUp = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) {
        lastPinchDistRef.current = null;
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const { isPanelOpen, cameraConfig } = usePortfolioStore.getState();
      if (isPanelOpen) return;
      event.preventDefault();

      const nextDistance = clamp(
        cameraConfig.distance + event.deltaY * WHEEL_ZOOM_SENSITIVITY,
        cameraConfig.minDistance,
        cameraConfig.maxDistance,
      );
      updateCameraConfig({ distance: Number(nextDistance.toFixed(2)) });
    };

    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    dom.addEventListener('wheel', handleWheel, { passive: false });
    dom.addEventListener('contextmenu', handleContextMenu);

    return () => {
      pointers.clear();
      dom.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      dom.removeEventListener('wheel', handleWheel);
      dom.removeEventListener('contextmenu', handleContextMenu);
    };
  }, [gl.domElement, updateCameraConfig]);

  useFrame((_, delta) => {
    if (!initializedRef.current) return;

    const dt = Math.min(delta, 0.05);
    const { cameraConfig, isPaused, isMountedOnBike } =
      usePortfolioStore.getState();
    if (isPaused) return;

    const [cx, cy, cz] = worldRuntime.character.position;
    const [vx, , vz] = worldRuntime.character.velocity;
    const speed = worldRuntime.character.speed;
    const isBoosting = worldRuntime.bike.isBoosting;

    currentYawRef.current = dampAngle(
      currentYawRef.current,
      targetYawRef.current,
      10,
      dt,
    );

    const yaw = currentYawRef.current;
    const speedPullback = isMountedOnBike
      ? clamp((speed / 23) * 1.9, 0, 2.2) + (isBoosting ? 0.8 : 0)
      : 0;
    const activeDistance =
      cameraConfig.distance + introOffsetRef.current.distance + speedPullback;
    const activeHeight = cameraConfig.height + introOffsetRef.current.height;
    const rawCamX = cx + Math.sin(yaw) * activeDistance;
    const rawCamZ = cz + Math.cos(yaw) * activeDistance;

    const clampedCamX = clamp(
      rawCamX,
      WORLD_BOUNDS.minX - 10,
      WORLD_BOUNDS.maxX + 10,
    );
    const clampedCamZ = clamp(
      rawCamZ,
      WORLD_BOUNDS.minZ - 12,
      WORLD_BOUNDS.maxZ + 12,
    );

    const terrainAtCam = getTerrainHeight(clampedCamX, clampedCamZ);
    const midX = (cx + clampedCamX) * 0.5;
    const midZ = (cz + clampedCamZ) * 0.5;
    const terrainAtMid = getTerrainHeight(midX, midZ);

    let structureClearanceY = 0;
    for (let i = 0; i < DESTINATIONS.length; i += 1) {
      const dest = DESTINATIONS[i];
      const dist = Math.hypot(
        clampedCamX - dest.position[0],
        clampedCamZ - dest.position[2],
      );
      if (dist < 3.6) {
        structureClearanceY = Math.max(structureClearanceY, 2.2);
      }
    }

    const safeCamY = Math.max(
      cy + activeHeight + structureClearanceY,
      terrainAtCam + 1.4,
      terrainAtMid + 1.25,
    );

    desiredPos.set(clampedCamX, safeCamY, clampedCamZ);

    const lookAheadDivisor = isMountedOnBike ? 14.5 : 9.2;
    const lookAheadFactor =
      speed > 0.2
        ? clamp(cameraConfig.lookAheadDistance / lookAheadDivisor, 0.14, 0.35)
        : 0;
    desiredLookAt.set(
      cx + vx * lookAheadFactor,
      cy + 1.45,
      cz + vz * lookAheadFactor,
    );

    smoothedPos.x = damp(smoothedPos.x, desiredPos.x, cameraConfig.smoothness, dt);
    smoothedPos.y = damp(smoothedPos.y, desiredPos.y, cameraConfig.smoothness, dt);
    smoothedPos.z = damp(smoothedPos.z, desiredPos.z, cameraConfig.smoothness, dt);

    smoothedLookAt.x = damp(
      smoothedLookAt.x,
      desiredLookAt.x,
      cameraConfig.smoothness + 2.5,
      dt,
    );
    smoothedLookAt.y = damp(
      smoothedLookAt.y,
      desiredLookAt.y,
      cameraConfig.smoothness + 2.5,
      dt,
    );
    smoothedLookAt.z = damp(
      smoothedLookAt.z,
      desiredLookAt.z,
      cameraConfig.smoothness + 2.5,
      dt,
    );

    camera.position.copy(smoothedPos);
    camera.lookAt(smoothedLookAt);
  });

  return null;
}
