import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import type { MusicStyle } from '@/types';
import {
  type AtmosphereMood,
  type RockBus,
  type RockEnergyLevel,
  createNoiseBuffer,
  createOverdriveCurve,
  getJourneyMusicStageInfo,
  getRockStepDurationSec,
  scheduleRockStep,
} from './rockSynth';
import { getSharedAudioContext } from './sound';

const ROCK_ENERGY_GAIN: Record<RockEnergyLevel, number> = {
  panel: 0.32,
  idle: 0.44,
  walk: 0.5,
  sprint: 0.56,
};

function resolveRockEnergy(
  isPanelOpen: boolean,
  isWalking: boolean,
  isSprinting: boolean,
): RockEnergyLevel {
  if (isPanelOpen) return 'panel';
  if (isSprinting) return 'sprint';
  if (isWalking) return 'walk';
  return 'idle';
}

interface ChordVoicing {
  root: number;
  padNotes: [number, number, number];
  arpNotes: number[];
}

const CHORD_PROGRESSIONS: Record<AtmosphereMood, ChordVoicing[]> = {
  day: [
    // Fmaj9
    {
      root: 174.61,
      padNotes: [220.0, 261.63, 329.63],
      arpNotes: [349.23, 440.0, 523.25, 659.25],
    },
    // G6
    {
      root: 196.0,
      padNotes: [246.94, 293.66, 329.63],
      arpNotes: [392.0, 493.88, 587.33, 659.25],
    },
    // Em7
    {
      root: 164.81,
      padNotes: [196.0, 246.94, 293.66],
      arpNotes: [329.63, 392.0, 493.88, 587.33],
    },
    // Am9
    {
      root: 220.0,
      padNotes: [261.63, 329.63, 392.0],
      arpNotes: [440.0, 523.25, 659.25, 783.99],
    },
  ],
  golden: [
    // Dmaj7
    {
      root: 146.83,
      padNotes: [220.0, 277.18, 329.63],
      arpNotes: [293.66, 369.99, 440.0, 554.37],
    },
    // Aadd9
    {
      root: 220.0,
      padNotes: [277.18, 329.63, 493.88],
      arpNotes: [329.63, 440.0, 493.88, 659.25],
    },
    // Bm7
    {
      root: 123.47,
      padNotes: [185.0, 220.0, 293.66],
      arpNotes: [246.94, 293.66, 369.99, 440.0],
    },
    // Gmaj7
    {
      root: 196.0,
      padNotes: [246.94, 293.66, 369.99],
      arpNotes: [392.0, 493.88, 587.33, 739.99],
    },
  ],
  night: [
    // Cm9
    {
      root: 130.81,
      padNotes: [196.0, 233.08, 293.66],
      arpNotes: [311.13, 392.0, 466.16, 587.33],
    },
    // Abmaj7
    {
      root: 207.65,
      padNotes: [261.63, 311.13, 392.0],
      arpNotes: [311.13, 392.0, 415.3, 523.25],
    },
    // Fm9
    {
      root: 174.61,
      padNotes: [207.65, 261.63, 349.23],
      arpNotes: [261.63, 349.23, 415.3, 523.25],
    },
    // G7sus4
    {
      root: 196.0,
      padNotes: [261.63, 293.66, 349.23],
      arpNotes: [293.66, 349.23, 392.0, 523.25],
    },
  ],
};

class TravelMusicEngine {
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private rockBus: RockBus | null = null;

  private schedulerId: number | null = null;
  private activeSources = new Set<AudioScheduledSourceNode>();
  private isPlaying = false;
  private activeStyle: MusicStyle | null = null;

  // Ambient sequencer state
  private chordIdx = 0;
  private arpStep = 0;
  private lastChordSwitchAt = 0;
  private lastArpAt = 0;

  // Rock lookahead sequencer state
  private rockStepIdx = 0;
  private nextRockStepTime = 0;

  private readonly trackSource = (node: AudioScheduledSourceNode): void => {
    this.activeSources.add(node);
    node.onended = () => {
      this.activeSources.delete(node);
    };
  };

  private ensureGraph(): AudioContext | null {
    const ctx = getSharedAudioContext();
    if (!ctx) return null;

    if (!this.masterGain || !this.compressor || !this.ambientFilter || !this.rockBus) {
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, ctx.currentTime);
      this.compressor.knee.setValueAtTime(16, ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.008, ctx.currentTime);
      this.compressor.release.setValueAtTime(0.18, ctx.currentTime);

      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);

      // Ambient synth branch
      this.ambientFilter = ctx.createBiquadFilter();
      this.ambientFilter.type = 'lowpass';
      this.ambientFilter.frequency.setValueAtTime(920, ctx.currentTime);
      this.ambientFilter.Q.setValueAtTime(0.7, ctx.currentTime);
      this.ambientFilter.connect(this.compressor);

      // Journey rock instrument & cabinet branch
      const rockMixGain = ctx.createGain();
      rockMixGain.gain.setValueAtTime(1.0, ctx.currentTime);
      rockMixGain.connect(this.compressor);

      const guitarCabFilter = ctx.createBiquadFilter();
      guitarCabFilter.type = 'lowpass';
      guitarCabFilter.frequency.setValueAtTime(1900, ctx.currentTime);
      guitarCabFilter.Q.setValueAtTime(0.8, ctx.currentTime);
      guitarCabFilter.connect(rockMixGain);

      const guitarDrive = ctx.createWaveShaper();
      guitarDrive.curve = createOverdriveCurve(3.8);
      guitarDrive.oversample = '2x';
      guitarDrive.connect(guitarCabFilter);

      this.rockBus = {
        ctx,
        mixTarget: rockMixGain,
        guitarDrive,
        guitarCabFilter,
        noiseBuffer: createNoiseBuffer(ctx),
        registerSource: this.trackSource,
      };
    }

    return ctx;
  }

  private stopActiveSources(): void {
    this.activeSources.forEach((source) => {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Ignore already-stopped audio sources
      }
    });
    this.activeSources.clear();
  }

  private playWarmPad(chord: ChordVoicing, durationSec: number): void {
    const ctx = this.ensureGraph();
    if (!ctx || !this.ambientFilter || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const voices = [chord.root, ...chord.padNotes];

    voices.forEach((freq, idx) => {
      if (!this.ambientFilter) return;
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now);

      const peak = idx === 0 ? 0.095 : 0.042;
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(peak, now + 1.5);
      voiceGain.gain.setValueAtTime(peak, now + durationSec - 1.6);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(voiceGain);
      voiceGain.connect(this.ambientFilter);

      this.trackSource(osc);
      osc.start(now);
      osc.stop(now + durationSec + 0.08);
    });
  }

  private playTravelPluck(
    freq: number,
    isWalking: boolean,
    isPanelOpen: boolean,
  ): void {
    const ctx = this.ensureGraph();
    if (!ctx || !this.ambientFilter || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = isWalking ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const basePeak = isPanelOpen ? 0.028 : isWalking ? 0.068 : 0.042;
    const duration = isWalking ? 0.72 : 0.95;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(basePeak, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(this.ambientFilter);

    this.trackSource(osc);
    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  private tickAmbient(
    ctx: AudioContext,
    isWalking: boolean,
    isPanelOpen: boolean,
    mood: AtmosphereMood,
    musicVolume: number,
  ): void {
    if (!this.masterGain || !this.ambientFilter) return;

    const nowMs = performance.now();
    const progression = CHORD_PROGRESSIONS[mood];
    const currentChord = progression[this.chordIdx % progression.length];

    const targetCutoff = isPanelOpen ? 620 : isWalking ? 1280 : 880;
    const targetGain =
      Math.max(0, Math.min(1, musicVolume)) *
      (isPanelOpen ? 0.16 : isWalking ? 0.28 : 0.22);

    this.ambientFilter.frequency.setTargetAtTime(targetCutoff, ctx.currentTime, 0.35);
    this.masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.35);

    const chordIntervalMs = 5800;
    if (nowMs - this.lastChordSwitchAt >= chordIntervalMs) {
      this.lastChordSwitchAt = nowMs;
      this.playWarmPad(currentChord, 6.2);
      this.chordIdx = (this.chordIdx + 1) % progression.length;
    }

    const arpIntervalMs = isWalking ? 560 : 940;
    if (nowMs - this.lastArpAt >= arpIntervalMs) {
      this.lastArpAt = nowMs;
      const notes = currentChord.arpNotes;
      const noteFreq = notes[this.arpStep % notes.length];
      this.playTravelPluck(noteFreq, isWalking, isPanelOpen);
      this.arpStep += isWalking ? 1 : 2;
    }
  }

  private tickRock(
    ctx: AudioContext,
    energy: RockEnergyLevel,
    isSprinting: boolean,
    mood: AtmosphereMood,
    journeyProgress: number,
    currentDestinationId: ReturnType<typeof usePortfolioStore.getState>['currentDestinationId'],
    musicStyle: MusicStyle,
    musicVolume: number,
  ): void {
    if (!this.masterGain || !this.rockBus) return;

    const stageInfo = getJourneyMusicStageInfo(
      journeyProgress,
      currentDestinationId,
      musicStyle,
    );

    const energyMultiplier = ROCK_ENERGY_GAIN[energy];
    const targetGain = Math.max(0, Math.min(1, musicVolume)) * energyMultiplier;
    this.masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.22);

    // Clamp lookahead cursor so waking from pause/hidden tab never replays a burst
    if (this.nextRockStepTime < ctx.currentTime + 0.01) {
      this.nextRockStepTime = ctx.currentTime + 0.025;
    }

    const lookaheadWindowSec = 0.14;
    const stepDurationSec = getRockStepDurationSec(
      stageInfo.stageId,
      isSprinting,
    );

    while (this.nextRockStepTime < ctx.currentTime + lookaheadWindowSec) {
      scheduleRockStep({
        bus: this.rockBus,
        stepIndex: this.rockStepIdx,
        when: this.nextRockStepTime,
        stepDurationSec,
        stageId: stageInfo.stageId,
        mood,
        energy,
      });
      this.rockStepIdx = (this.rockStepIdx + 1) % 32;
      this.nextRockStepTime += stepDurationSec;
    }
  }

  private tick(): void {
    const state = usePortfolioStore.getState();
    const shouldPlay =
      state.mode === '3d' &&
      state.isSoundEnabled &&
      state.isMusicEnabled &&
      !state.isPaused &&
      typeof document !== 'undefined' &&
      !document.hidden;

    if (!shouldPlay) {
      this.stop();
      return;
    }

    const ctx = this.ensureGraph();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
      return;
    }

    if (this.activeStyle && this.activeStyle !== state.musicStyle) {
      this.stopActiveSources();
      this.lastChordSwitchAt = 0;
      this.lastArpAt = 0;
      this.rockStepIdx = 0;
      this.nextRockStepTime = ctx.currentTime + 0.04;
    }
    this.activeStyle = state.musicStyle;

    const isWalking = state.locomotionState === 'walking';
    const isSprinting = isWalking && worldRuntime.character.speed > 10.2;
    const energy = resolveRockEnergy(
      state.isPanelOpen,
      isWalking,
      isSprinting,
    );

    if (state.musicStyle === 'rock') {
      this.tickRock(
        ctx,
        energy,
        isSprinting,
        state.atmosphereMood,
        state.journeyProgress,
        state.currentDestinationId,
        state.musicStyle,
        state.musicVolume,
      );
      return;
    }

    this.tickAmbient(
      ctx,
      isWalking,
      state.isPanelOpen,
      state.atmosphereMood,
      state.musicVolume,
    );
  }

  public unlock(): void {
    const ctx = this.ensureGraph();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    this.sync();
  }

  public start(): void {
    if (this.isPlaying) return;
    const ctx = this.ensureGraph();
    if (!ctx) return;

    this.stopActiveSources();
    this.isPlaying = true;
    this.activeStyle = usePortfolioStore.getState().musicStyle;
    this.lastChordSwitchAt = 0;
    this.lastArpAt = 0;
    this.rockStepIdx = 0;
    this.nextRockStepTime = ctx.currentTime + 0.04;
    this.tick();

    this.schedulerId = window.setInterval(() => {
      this.tick();
    }, 55);
  }

  public stop(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    this.isPlaying = false;

    if (this.masterGain && typeof window !== 'undefined') {
      const ctx = getSharedAudioContext();
      if (ctx) {
        this.masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      }
    }
    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.stopActiveSources();
      }
    }, 220);
  }

  public sync(): void {
    const state = usePortfolioStore.getState();
    const shouldPlay =
      state.mode === '3d' &&
      state.isSoundEnabled &&
      state.isMusicEnabled &&
      !state.isPaused &&
      typeof document !== 'undefined' &&
      !document.hidden;

    if (shouldPlay) {
      if (!this.isPlaying) {
        this.start();
      } else {
        this.tick();
      }
    } else if (this.isPlaying) {
      this.stop();
    }
  }
}

export const ambientMusic = new TravelMusicEngine();
export {
  computeEffectiveJourneyPercent,
  getJourneyMusicStageInfo,
} from './rockSynth';
