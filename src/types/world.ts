import type { DestinationId, Vec3Tuple } from './portfolio';

export type CharacterLocomotionState = 'idle' | 'walking';

export interface CharacterRuntimeState {
  position: Vec3Tuple;
  velocity: Vec3Tuple;
  rotationY: number;
  speed: number;
  locomotion: CharacterLocomotionState;
}

export interface CameraConfig {
  distance: number;
  minDistance: number;
  maxDistance: number;
  height: number;
  minHeight: number;
  maxHeight: number;
  smoothness: number;
  lookAheadDistance: number;
}

export type QualityPreset = 'low' | 'medium' | 'high';

export interface QualitySettings {
  preset: QualityPreset;
  dpr: [number, number];
  shadowsEnabled: boolean;
  shadowMapSize: number;
  foliageMultiplier: number;
  particleCount: number;
  enableDayNightCycle: boolean;
  antialias: boolean;
}

export interface WorldBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface ProximityMatch {
  destinationId: DestinationId;
  distance: number;
}

export interface WebGLCapabilitiesReport {
  supported: boolean;
  version: 'webgl2' | 'webgl1' | 'none';
  renderer: string | null;
  reason: string | null;
}

export type MusicStyle = 'rock' | 'ambient';

export type MusicStageId = 'open-road' | 'driving-crunch' | 'anthemic-finale';

export interface JourneyMusicStageInfo {
  stageId: MusicStageId;
  stageNumber: 1 | 2 | 3;
  label: string;
  subtitle: string;
  bpm: number;
}

export type BikeRideMode = 'eco' | 'sport' | 'track';

export type BikePaintId =
  | 'orange'
  | 'emerald'
  | 'blue'
  | 'white'
  | 'carbon';

export type BikeHeadlightMode = 'off' | 'low' | 'high';

export type BikeSignalMode = 'off' | 'left' | 'right' | 'hazard';

export interface BikeRideSpec {
  id: BikeRideMode;
  label: string;
  maxSpeed: number;
  boostMultiplier: number;
  acceleration: number;
  deceleration: number;
  turnSpeed: number;
  maxLeanRad: number;
  topDisplayKmh: number;
  engineBaseHz: number;
}

export interface BikePaintPreset {
  id: BikePaintId;
  label: string;
  primary: string;
  accent: string;
  rim: string;
  glow: string;
}

export interface BikeRuntimeState {
  steerInput: number;
  leanAngle: number;
  wheelRotation: number;
  wheeliePitch: number;
  suspensionOffset: number;
  isBraking: boolean;
  isBoosting: boolean;
  nitroLevel: number;
  touchBoost: boolean;
  touchWheelie: boolean;
  hornPulseAt: number;
}
