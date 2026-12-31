import { create } from 'zustand';
import {
  BIKE_RIDE_MODES,
  DEFAULT_CAMERA_CONFIG,
  DESTINATIONS,
  DESTINATION_MAP,
  QUALITY_PRESETS,
} from '@/data/world';
import type {
  BikeHeadlightMode,
  BikePaintId,
  BikeRideMode,
  BikeRuntimeState,
  BikeSignalMode,
  CameraConfig,
  CharacterLocomotionState,
  CharacterRuntimeState,
  DestinationId,
  ExperienceMode,
  MusicStyle,
  QualityPreset,
  QualitySettings,
  Vec3Tuple,
} from '@/types';

/**
 * Mutable transient runtime state updated inside R3F `useFrame` loops.
 * Kept outside Zustand reactive state to prevent 60fps React re-renders.
 */
export const worldRuntime: {
  character: CharacterRuntimeState;
  bike: BikeRuntimeState;
  joystickInput: { x: number; y: number };
} = {
  character: {
    position: [
      DESTINATION_MAP.welcome.position[0] + DESTINATION_MAP.welcome.spawnOffset[0],
      0,
      DESTINATION_MAP.welcome.position[2] + DESTINATION_MAP.welcome.spawnOffset[2],
    ],
    velocity: [0, 0, 0],
    rotationY: Math.PI,
    speed: 0,
    locomotion: 'idle',
  },
  bike: {
    steerInput: 0,
    leanAngle: 0,
    wheelRotation: 0,
    wheeliePitch: 0,
    suspensionOffset: 0,
    isBraking: false,
    isBoosting: false,
    nitroLevel: 100,
    touchBoost: false,
    touchWheelie: false,
    hornPulseAt: 0,
  },
  joystickInput: { x: 0, y: 0 },
};

export interface PortfolioStoreState {
  // Application mode & lifecycle
  mode: ExperienceMode;
  isLoaded: boolean;
  loadingProgress: number;
  isPaused: boolean;
  isSoundEnabled: boolean;
  isMusicEnabled: boolean;
  musicStyle: MusicStyle;
  musicVolume: number;
  isFullscreen: boolean;
  atmosphereMood: 'day' | 'golden' | 'night';
  touchControlsPreference: 'auto' | 'on' | 'off';
  autoQuality: boolean;
  qualityPreset: QualityPreset;
  qualitySettings: QualitySettings;

  // Navigation & journey state
  currentDestinationId: DestinationId;
  nearbyDestinationId: DestinationId | null;
  visitedDestinations: DestinationId[];
  journeyProgress: number;
  teleportTargetId: DestinationId | null;

  // Active information panel
  activePanelId: DestinationId | null;
  isPanelOpen: boolean;

  // Character movement & sports bike state
  locomotionState: CharacterLocomotionState;
  cameraConfig: CameraConfig;
  isMountedOnBike: boolean;
  rideMode: BikeRideMode;
  paintId: BikePaintId;
  headlightMode: BikeHeadlightMode;
  signalMode: BikeSignalMode;
  isUnderglowEnabled: boolean;
  isEngineAudioEnabled: boolean;

  // Actions
  setMode: (mode: ExperienceMode) => void;
  setLoadingProgress: (progress: number) => void;
  markLoaded: () => void;
  togglePause: () => void;
  setPaused: (paused: boolean) => void;
  toggleSound: () => void;
  toggleMusic: () => void;
  setMusicStyle: (style: MusicStyle) => void;
  setMusicVolume: (volume: number) => void;
  setFullscreen: (fullscreen: boolean) => void;
  setAtmosphereMood: (mood: 'day' | 'golden' | 'night') => void;
  setTouchControlsPreference: (pref: 'auto' | 'on' | 'off') => void;
  setAutoQuality: (enabled: boolean) => void;
  setQualityPreset: (preset: QualityPreset) => void;
  setNearbyDestination: (id: DestinationId | null) => void;
  setLocomotionState: (state: CharacterLocomotionState) => void;
  openPanel: (id: DestinationId) => void;
  closePanel: () => void;
  jumpToDestination: (id: DestinationId, openAfterJump?: boolean) => void;
  clearTeleportTarget: () => void;
  markDestinationVisited: (id: DestinationId) => void;
  updateCameraConfig: (partial: Partial<CameraConfig>) => void;
  toggleMountBike: () => void;
  setRideMode: (mode: BikeRideMode) => void;
  cycleRideMode: () => void;
  setBikePaint: (paintId: BikePaintId) => void;
  cycleHeadlightMode: () => void;
  setSignalMode: (mode: BikeSignalMode) => void;
  toggleSignal: (mode: Exclude<BikeSignalMode, 'off'>) => void;
  toggleUnderglow: () => void;
  toggleEngineAudio: () => void;
  resetJourney: () => void;
}

function computeJourneyProgress(visited: DestinationId[]): number {
  if (DESTINATIONS.length === 0) return 0;
  return Math.min(100, Math.round((visited.length / DESTINATIONS.length) * 100));
}

function getSpawnPosition(id: DestinationId): Vec3Tuple {
  const dest = DESTINATION_MAP[id];
  return [
    dest.position[0] + dest.spawnOffset[0],
    0,
    dest.position[2] + dest.spawnOffset[2],
  ];
}

export const usePortfolioStore = create<PortfolioStoreState>((set, get) => ({
  mode: '2d',
  isLoaded: false,
  loadingProgress: 0,
  isPaused: false,
  isSoundEnabled: true,
  isMusicEnabled: true,
  musicStyle: 'rock',
  musicVolume: 0.55,
  isFullscreen: false,
  atmosphereMood: 'day',
  touchControlsPreference: 'auto',
  autoQuality: true,
  qualityPreset: 'medium',
  qualitySettings: QUALITY_PRESETS.medium,

  currentDestinationId: 'welcome',
  nearbyDestinationId: 'welcome',
  visitedDestinations: ['welcome'],
  journeyProgress: computeJourneyProgress(['welcome']),
  teleportTargetId: null,

  activePanelId: null,
  isPanelOpen: false,

  locomotionState: 'idle',
  cameraConfig: DEFAULT_CAMERA_CONFIG,
  isMountedOnBike: true,
  rideMode: 'sport',
  paintId: 'orange',
  headlightMode: 'low',
  signalMode: 'off',
  isUnderglowEnabled: true,
  isEngineAudioEnabled: true,

  setMode: (mode) =>
    set((state) => {
      if (mode === '3d' && state.mode !== '3d') {
        return {
          mode,
          isLoaded: false,
          loadingProgress: 0,
          isPaused: false,
          isPanelOpen: false,
          activePanelId: null,
        };
      }
      if (mode === '2d') {
        return {
          mode,
          isPanelOpen: false,
          activePanelId: null,
          isPaused: false,
        };
      }
      return { mode };
    }),

  setLoadingProgress: (progress) =>
    set({ loadingProgress: Math.max(0, Math.min(100, progress)) }),

  markLoaded: () => set({ isLoaded: true, loadingProgress: 100 }),

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),

  setPaused: (isPaused) => set({ isPaused }),

  toggleSound: () => set((state) => ({ isSoundEnabled: !state.isSoundEnabled })),
  toggleMusic: () => set((state) => ({ isMusicEnabled: !state.isMusicEnabled })),
  setMusicStyle: (musicStyle) => set({ musicStyle }),
  setMusicVolume: (volume) =>
    set({ musicVolume: Math.min(1, Math.max(0, volume)) }),

  setFullscreen: (isFullscreen) => set({ isFullscreen }),

  setAtmosphereMood: (atmosphereMood) => set({ atmosphereMood }),

  setTouchControlsPreference: (touchControlsPreference) =>
    set({ touchControlsPreference }),

  setAutoQuality: (autoQuality) => set({ autoQuality }),

  setQualityPreset: (preset) =>
    set({
      qualityPreset: preset,
      qualitySettings: QUALITY_PRESETS[preset],
    }),

  setNearbyDestination: (id) => {
    const prev = get().nearbyDestinationId;
    if (prev === id) return;
    set((state) => {
      if (!id) {
        return { nearbyDestinationId: null };
      }
      const visited = state.visitedDestinations.includes(id)
        ? state.visitedDestinations
        : [...state.visitedDestinations, id];
      return {
        nearbyDestinationId: id,
        currentDestinationId: id,
        visitedDestinations: visited,
        journeyProgress: computeJourneyProgress(visited),
      };
    });
  },

  setLocomotionState: (locomotionState) => {
    if (get().locomotionState === locomotionState) return;
    set({ locomotionState });
  },

  openPanel: (id) =>
    set((state) => {
      const visited = state.visitedDestinations.includes(id)
        ? state.visitedDestinations
        : [...state.visitedDestinations, id];
      return {
        activePanelId: id,
        currentDestinationId: id,
        isPanelOpen: true,
        visitedDestinations: visited,
        journeyProgress: computeJourneyProgress(visited),
      };
    }),

  closePanel: () =>
    set({
      isPanelOpen: false,
      activePanelId: null,
    }),

  jumpToDestination: (id, openAfterJump = false) => {
    const spawn = getSpawnPosition(id);
    worldRuntime.character.position = spawn;
    worldRuntime.character.velocity = [0, 0, 0];
    worldRuntime.character.speed = 0;
    worldRuntime.character.locomotion = 'idle';

    set((state) => {
      const visited = state.visitedDestinations.includes(id)
        ? state.visitedDestinations
        : [...state.visitedDestinations, id];
      return {
        currentDestinationId: id,
        nearbyDestinationId: id,
        teleportTargetId: id,
        visitedDestinations: visited,
        journeyProgress: computeJourneyProgress(visited),
        activePanelId: openAfterJump ? id : null,
        isPanelOpen: openAfterJump,
      };
    });
  },

  clearTeleportTarget: () => set({ teleportTargetId: null }),

  markDestinationVisited: (id) =>
    set((state) => {
      if (state.visitedDestinations.includes(id)) return state;
      const visited = [...state.visitedDestinations, id];
      return {
        visitedDestinations: visited,
        journeyProgress: computeJourneyProgress(visited),
      };
    }),

  updateCameraConfig: (partial) =>
    set((state) => ({
      cameraConfig: { ...state.cameraConfig, ...partial },
    })),

  toggleMountBike: () =>
    set((state) => ({ isMountedOnBike: !state.isMountedOnBike })),

  setRideMode: (rideMode) => set({ rideMode }),

  cycleRideMode: () =>
    set((state) => {
      const idx = BIKE_RIDE_MODES.indexOf(state.rideMode);
      const next = BIKE_RIDE_MODES[(idx + 1) % BIKE_RIDE_MODES.length];
      return { rideMode: next };
    }),

  setBikePaint: (paintId) => set({ paintId }),

  cycleHeadlightMode: () =>
    set((state) => {
      const order: BikeHeadlightMode[] = ['off', 'low', 'high'];
      const idx = order.indexOf(state.headlightMode);
      return { headlightMode: order[(idx + 1) % order.length] };
    }),

  setSignalMode: (signalMode) => set({ signalMode }),

  toggleSignal: (target) =>
    set((state) => ({
      signalMode: state.signalMode === target ? 'off' : target,
    })),

  toggleUnderglow: () =>
    set((state) => ({ isUnderglowEnabled: !state.isUnderglowEnabled })),

  toggleEngineAudio: () =>
    set((state) => ({ isEngineAudioEnabled: !state.isEngineAudioEnabled })),

  resetJourney: () => {
    worldRuntime.character.position = getSpawnPosition('welcome');
    worldRuntime.character.velocity = [0, 0, 0];
    worldRuntime.character.speed = 0;
    worldRuntime.character.locomotion = 'idle';
    worldRuntime.bike.steerInput = 0;
    worldRuntime.bike.leanAngle = 0;
    worldRuntime.bike.wheeliePitch = 0;
    worldRuntime.bike.isBraking = false;
    worldRuntime.bike.isBoosting = false;
    worldRuntime.bike.nitroLevel = 100;

    set({
      currentDestinationId: 'welcome',
      nearbyDestinationId: 'welcome',
      visitedDestinations: ['welcome'],
      journeyProgress: computeJourneyProgress(['welcome']),
      activePanelId: null,
      isPanelOpen: false,
      teleportTargetId: 'welcome',
      isPaused: false,
    });
  },
}));
