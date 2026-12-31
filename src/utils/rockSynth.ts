import { DESTINATION_MAP } from '@/data/world';
import type {
  DestinationId,
  JourneyMusicStageInfo,
  MusicStageId,
  MusicStyle,
} from '@/types';
import { selectByMood } from '@/utils/math';

export type AtmosphereMood = 'day' | 'golden' | 'night';
export type RockEnergyLevel = 'panel' | 'idle' | 'walk' | 'sprint';

export interface RockChordBar {
  bass: number;
  powerChord: [number, number, number];
  leadNotes: [number, number, number, number];
}

export interface RockBus {
  ctx: AudioContext;
  mixTarget: AudioNode;
  guitarDrive: WaveShaperNode;
  guitarCabFilter: BiquadFilterNode;
  noiseBuffer: AudioBuffer;
  registerSource: (node: AudioScheduledSourceNode) => void;
}

interface StageDefinition {
  info: JourneyMusicStageInfo;
  chords: Record<'bright' | 'night', RockChordBar[]>;
  kickSteps: number[];
}

const STAGE_DEFINITIONS: Record<MusicStageId, StageDefinition> = {
  'open-road': {
    info: {
      stageId: 'open-road',
      stageNumber: 1,
      label: 'Open Road',
      subtitle: 'Stage 1 · Classic Road Rock',
      bpm: 106,
    },
    kickSteps: [0, 3, 4],
    chords: {
      // E - D - A - E Mixolydian highway progression
      bright: [
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [329.63, 392.0, 440.0, 493.88],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [293.66, 369.99, 440.0, 493.88],
        },
        {
          bass: 110.0,
          powerChord: [164.81, 220.0, 329.63],
          leadNotes: [440.0, 493.88, 587.33, 659.25],
        },
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [329.63, 440.0, 493.88, 587.33],
        },
      ],
      // Em - D - C - D midnight road cruise
      night: [
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [329.63, 392.0, 493.88, 587.33],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [293.66, 369.99, 440.0, 493.88],
        },
        {
          bass: 130.81,
          powerChord: [196.0, 261.63, 392.0],
          leadNotes: [392.0, 493.88, 523.25, 587.33],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [369.99, 440.0, 493.88, 587.33],
        },
      ],
    },
  },
  'driving-crunch': {
    info: {
      stageId: 'driving-crunch',
      stageNumber: 2,
      label: 'Driving Crunch',
      subtitle: 'Stage 2 · Factory Riff Drive',
      bpm: 116,
    },
    kickSteps: [0, 2, 3, 6],
    chords: {
      // Am - C - G - D driving arena riff
      bright: [
        {
          bass: 110.0,
          powerChord: [164.81, 220.0, 329.63],
          leadNotes: [440.0, 523.25, 587.33, 659.25],
        },
        {
          bass: 130.81,
          powerChord: [196.0, 261.63, 392.0],
          leadNotes: [523.25, 587.33, 659.25, 783.99],
        },
        {
          bass: 98.0,
          powerChord: [196.0, 293.66, 392.0],
          leadNotes: [392.0, 493.88, 587.33, 659.25],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [440.0, 523.25, 659.25, 587.33],
        },
      ],
      // Am - F - C - E nocturnal industrial crunch
      night: [
        {
          bass: 110.0,
          powerChord: [164.81, 220.0, 329.63],
          leadNotes: [440.0, 523.25, 659.25, 587.33],
        },
        {
          bass: 87.31,
          powerChord: [174.61, 261.63, 349.23],
          leadNotes: [440.0, 523.25, 659.25, 698.46],
        },
        {
          bass: 130.81,
          powerChord: [196.0, 261.63, 392.0],
          leadNotes: [523.25, 659.25, 783.99, 659.25],
        },
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [493.88, 587.33, 659.25, 783.99],
        },
      ],
    },
  },
  'anthemic-finale': {
    info: {
      stageId: 'anthemic-finale',
      stageNumber: 3,
      label: 'Anthemic Finale',
      subtitle: 'Stage 3 · Stadium Horizon',
      bpm: 124,
    },
    kickSteps: [0, 3, 4, 6],
    chords: {
      // G - D - Em - C triumphant finale
      bright: [
        {
          bass: 98.0,
          powerChord: [196.0, 293.66, 392.0],
          leadNotes: [587.33, 659.25, 783.99, 880.0],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [587.33, 739.99, 880.0, 783.99],
        },
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [493.88, 587.33, 659.25, 783.99],
        },
        {
          bass: 130.81,
          powerChord: [196.0, 261.63, 392.0],
          leadNotes: [523.25, 659.25, 783.99, 659.25],
        },
      ],
      // Em - C - G - D midnight anthem
      night: [
        {
          bass: 82.41,
          powerChord: [164.81, 246.94, 329.63],
          leadNotes: [493.88, 587.33, 659.25, 783.99],
        },
        {
          bass: 130.81,
          powerChord: [196.0, 261.63, 392.0],
          leadNotes: [523.25, 659.25, 783.99, 880.0],
        },
        {
          bass: 98.0,
          powerChord: [196.0, 293.66, 392.0],
          leadNotes: [587.33, 659.25, 783.99, 880.0],
        },
        {
          bass: 73.42,
          powerChord: [146.83, 220.0, 293.66],
          leadNotes: [587.33, 739.99, 880.0, 987.77],
        },
      ],
    },
  },
};

export function computeEffectiveJourneyPercent(
  journeyProgress: number,
  currentDestinationId: DestinationId,
): number {
  const dest = DESTINATION_MAP[currentDestinationId];
  const roadPct = dest ? Math.round(dest.roadProgress * 100) : 0;
  return Math.max(journeyProgress, roadPct);
}

export function getJourneyMusicStageInfo(
  journeyProgress: number,
  currentDestinationId: DestinationId,
  musicStyle: MusicStyle,
): JourneyMusicStageInfo {
  if (musicStyle === 'ambient') {
    return {
      stageId: 'open-road',
      stageNumber: 1,
      label: 'Ambient Synth',
      subtitle: 'Atmospheric Pads & Arps',
      bpm: 86,
    };
  }

  const effective = computeEffectiveJourneyPercent(
    journeyProgress,
    currentDestinationId,
  );

  if (effective < 34) {
    return STAGE_DEFINITIONS['open-road'].info;
  }
  if (effective < 68) {
    return STAGE_DEFINITIONS['driving-crunch'].info;
  }
  return STAGE_DEFINITIONS['anthemic-finale'].info;
}

/**
 * Generates a warm tube-style symmetric tanh overdrive lookup curve
 * to shape sawtooth guitar waves without harsh digital clipping.
 */
export function createOverdriveCurve(
  driveAmount = 4.2,
): Float32Array<ArrayBuffer> {
  const samples = 512;
  const curve = new Float32Array(samples);
  const norm = Math.tanh(driveAmount);
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / (samples - 1) - 1;
    curve[i] = Math.tanh(x * driveAmount) / norm;
  }
  return curve;
}

/**
 * Allocates a single reusable 1.2s white-noise buffer for rock snare and hi-hat hits.
 */
export function createNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * 1.2);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function triggerKick(bus: RockBus, when: number, gainLevel: number): void {
  const { ctx, mixTarget, registerSource } = bus;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(132, when);
  osc.frequency.exponentialRampToValueAtTime(44, when + 0.12);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(gainLevel, when + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.19);

  osc.connect(gain);
  gain.connect(mixTarget);
  registerSource(osc);
  osc.start(when);
  osc.stop(when + 0.21);
}

function triggerSnare(bus: RockBus, when: number, gainLevel: number): void {
  const { ctx, mixTarget, noiseBuffer, registerSource } = bus;

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1850, when);
  filter.Q.setValueAtTime(0.85, when);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, when);
  noiseGain.gain.linearRampToValueAtTime(gainLevel, when + 0.004);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.15);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(mixTarget);
  registerSource(noise);
  noise.start(when);
  noise.stop(when + 0.17);

  // Drum shell body transient
  const body = ctx.createOscillator();
  const bodyGain = ctx.createGain();
  body.type = 'triangle';
  body.frequency.setValueAtTime(195, when);
  body.frequency.exponentialRampToValueAtTime(118, when + 0.075);

  bodyGain.gain.setValueAtTime(0.0001, when);
  bodyGain.gain.linearRampToValueAtTime(gainLevel * 0.55, when + 0.003);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.09);

  body.connect(bodyGain);
  bodyGain.connect(mixTarget);
  registerSource(body);
  body.start(when);
  body.stop(when + 0.1);
}

function triggerHiHat(
  bus: RockBus,
  when: number,
  open: boolean,
  gainLevel: number,
): void {
  const { ctx, mixTarget, noiseBuffer, registerSource } = bus;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.setValueAtTime(open ? 6400 : 7600, when);

  const hatGain = ctx.createGain();
  const decay = open ? 0.115 : 0.042;
  hatGain.gain.setValueAtTime(0.0001, when);
  hatGain.gain.linearRampToValueAtTime(gainLevel, when + 0.002);
  hatGain.gain.exponentialRampToValueAtTime(0.0001, when + decay);

  noise.connect(highpass);
  highpass.connect(hatGain);
  hatGain.connect(mixTarget);
  registerSource(noise);
  noise.start(when);
  noise.stop(when + decay + 0.02);
}

function triggerBassNote(
  bus: RockBus,
  freq: number,
  when: number,
  duration: number,
  gainLevel: number,
): void {
  const { ctx, mixTarget, registerSource } = bus;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const lpFilter = ctx.createBiquadFilter();
  const bassGain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, when);

  // Subtle pick overtone for small-speaker clarity
  harmonic.type = 'sawtooth';
  harmonic.frequency.setValueAtTime(freq, when);

  lpFilter.type = 'lowpass';
  lpFilter.frequency.setValueAtTime(480, when);
  lpFilter.frequency.exponentialRampToValueAtTime(190, when + duration * 0.85);
  lpFilter.Q.setValueAtTime(1.1, when);

  bassGain.gain.setValueAtTime(0.0001, when);
  bassGain.gain.linearRampToValueAtTime(gainLevel, when + 0.012);
  bassGain.gain.setValueAtTime(gainLevel * 0.78, when + duration * 0.45);
  bassGain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

  const harmonicTrim = ctx.createGain();
  harmonicTrim.gain.setValueAtTime(0.35, when);

  osc.connect(lpFilter);
  harmonic.connect(harmonicTrim);
  harmonicTrim.connect(lpFilter);
  lpFilter.connect(bassGain);
  bassGain.connect(mixTarget);

  registerSource(osc);
  registerSource(harmonic);
  osc.start(when);
  harmonic.start(when);
  osc.stop(when + duration + 0.03);
  harmonic.stop(when + duration + 0.03);
}

function triggerGuitarRhythm(
  bus: RockBus,
  chord: RockChordBar,
  when: number,
  duration: number,
  palmMuted: boolean,
  overdrive: boolean,
  gainLevel: number,
): void {
  const { ctx, mixTarget, guitarDrive, registerSource } = bus;
  const chordBus = ctx.createGain();

  chordBus.gain.setValueAtTime(0.0001, when);
  chordBus.gain.linearRampToValueAtTime(gainLevel, when + 0.01);
  chordBus.gain.exponentialRampToValueAtTime(
    0.0001,
    when + (palmMuted ? Math.min(duration, 0.17) : duration),
  );

  const targetNode = overdrive ? guitarDrive : mixTarget;

  if (palmMuted) {
    const muteFilter = ctx.createBiquadFilter();
    muteFilter.type = 'lowpass';
    muteFilter.frequency.setValueAtTime(760, when);
    chordBus.connect(muteFilter);
    muteFilter.connect(targetNode);
  } else {
    chordBus.connect(targetNode);
  }

  chord.powerChord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    osc.type = overdrive ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, when);
    osc.detune.setValueAtTime(idx === 1 ? 5 : idx === 2 ? -5 : 0, when);

    const trim = ctx.createGain();
    trim.gain.setValueAtTime(idx === 0 ? 0.55 : 0.36, when);
    osc.connect(trim);
    trim.connect(chordBus);

    registerSource(osc);
    osc.start(when);
    osc.stop(when + duration + 0.03);
  });
}

function triggerCleanArpNote(
  bus: RockBus,
  freq: number,
  when: number,
  duration: number,
  gainLevel: number,
): void {
  const { ctx, mixTarget, registerSource } = bus;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, when);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1650, when);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.linearRampToValueAtTime(gainLevel, when + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(mixTarget);

  registerSource(osc);
  osc.start(when);
  osc.stop(when + duration + 0.03);
}

function triggerLeadNote(
  bus: RockBus,
  freq: number,
  when: number,
  duration: number,
  gainLevel: number,
): void {
  const { ctx, guitarDrive, registerSource } = bus;
  const osc = ctx.createOscillator();
  const leadGain = ctx.createGain();

  osc.type = 'sawtooth';
  // Expressive rock micro-bend slide into note
  osc.frequency.setValueAtTime(freq * 0.97, when);
  osc.frequency.exponentialRampToValueAtTime(freq, when + 0.035);

  leadGain.gain.setValueAtTime(0.0001, when);
  leadGain.gain.linearRampToValueAtTime(gainLevel, when + 0.02);
  leadGain.gain.setValueAtTime(gainLevel * 0.8, when + duration * 0.65);
  leadGain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

  osc.connect(leadGain);
  leadGain.connect(guitarDrive);

  registerSource(osc);
  osc.start(when);
  osc.stop(when + duration + 0.04);
}

export interface RockStepParams {
  bus: RockBus;
  stepIndex: number;
  when: number;
  stepDurationSec: number;
  stageId: MusicStageId;
  mood: AtmosphereMood;
  energy: RockEnergyLevel;
}

const LEAD_GAIN_BY_STAGE: Record<MusicStageId, number> = {
  'open-road': 0.075,
  'driving-crunch': 0.1,
  'anthemic-finale': 0.13,
};

const LEAD_STEP_TO_INDEX: Record<number, number> = {
  0: 0,
  3: 1,
  4: 2,
  6: 3,
};

function resolveCabCutoff(
  energy: RockEnergyLevel,
  mood: AtmosphereMood,
): number {
  if (energy === 'panel') return 1100;
  return selectByMood(mood, { night: 1520, golden: 1760, day: 2050 });
}

function scheduleRockDrums(
  bus: RockBus,
  stageDef: StageDefinition,
  stageId: MusicStageId,
  stepInBar: number,
  barIndex: number,
  when: number,
  energy: RockEnergyLevel,
): void {
  if (energy === 'walk' || energy === 'sprint') {
    const kickLevel = energy === 'sprint' ? 0.44 : 0.38;
    const snareLevel = energy === 'sprint' ? 0.32 : 0.27;
    const hatLevel = energy === 'sprint' ? 0.12 : 0.09;

    if (stageDef.kickSteps.includes(stepInBar)) {
      triggerKick(bus, when, kickLevel);
    }
    if (stepInBar === 2 || stepInBar === 6) {
      triggerSnare(bus, when, snareLevel);
    } else if (barIndex === 3 && stepInBar === 7) {
      triggerSnare(bus, when, snareLevel * 0.52);
    }

    const isOpenHat =
      (stageId !== 'open-road' || energy === 'sprint') && stepInBar === 6;
    const hatAccent = stepInBar % 2 === 0 ? 1.15 : 0.72;
    triggerHiHat(bus, when, isOpenHat, hatLevel * hatAccent);
    return;
  }

  if (energy === 'idle') {
    if (stepInBar === 0) triggerKick(bus, when, 0.22);
    if (stepInBar === 4) triggerSnare(bus, when, 0.11);
    if (stepInBar % 2 === 0) triggerHiHat(bus, when, false, 0.045);
  }
}

/**
 * Schedules a single eighth-note slice of the procedural journey rock track.
 * 8 steps = 1 chord bar; 32 steps = full 4-chord progression.
 */
export function scheduleRockStep({
  bus,
  stepIndex,
  when,
  stepDurationSec,
  stageId,
  mood,
  energy,
}: RockStepParams): void {
  const stageDef = STAGE_DEFINITIONS[stageId];
  const paletteKey = mood === 'night' ? 'night' : 'bright';
  const progression = stageDef.chords[paletteKey];

  const barIndex = Math.floor(stepIndex / 8) % progression.length;
  const stepInBar = stepIndex % 8;
  const chord = progression[barIndex];

  const cabCutoff = resolveCabCutoff(energy, mood);
  bus.guitarCabFilter.frequency.setTargetAtTime(cabCutoff, when, 0.12);

  scheduleRockDrums(bus, stageDef, stageId, stepInBar, barIndex, when, energy);

  // 2. Electric Bass
  if (energy === 'walk' || energy === 'sprint') {
    const isTurnaround = barIndex % 2 === 1 && stepInBar === 7;
    const bassFreq = isTurnaround ? chord.bass * 1.5 : chord.bass;
    const accent = stepInBar === 0 || stepInBar === 4 ? 0.25 : 0.18;
    triggerBassNote(bus, bassFreq, when, stepDurationSec * 0.92, accent);
  } else if (energy === 'idle') {
    if (stepInBar === 0 || stepInBar === 4) {
      triggerBassNote(bus, chord.bass, when, stepDurationSec * 3.2, 0.18);
    }
  } else if (stepInBar === 0) {
    triggerBassNote(bus, chord.bass, when, stepDurationSec * 6.5, 0.12);
  }

  // 3. Rhythm Electric Guitar (Power chords & palm-muted chugs vs clean arp)
  if (energy === 'walk' || energy === 'sprint') {
    const isOpenAccent = stepInBar === 0 || stepInBar === 4;
    if (isOpenAccent) {
      triggerGuitarRhythm(
        bus,
        chord,
        when,
        stepDurationSec * 1.75,
        false,
        true,
        energy === 'sprint' ? 0.19 : 0.16,
      );
    } else if (
      stageId !== 'open-road' ||
      stepInBar === 2 ||
      stepInBar === 3 ||
      stepInBar === 6
    ) {
      // Palm-muted chugs between open power chord downbeats
      triggerGuitarRhythm(
        bus,
        chord,
        when,
        stepDurationSec * 0.78,
        true,
        true,
        0.13,
      );
    }
  } else {
    // Smooth clean guitar arpeggio when idle or reading station panels
    if (stepInBar % 2 === 0) {
      const arpNote = chord.powerChord[(stepInBar / 2) % chord.powerChord.length];
      triggerCleanArpNote(
        bus,
        arpNote,
        when,
        stepDurationSec * 1.9,
        energy === 'panel' ? 0.085 : 0.12,
      );
    }
  }

  // 4. Lead Riff / Anthem Melody
  const leadIndex = LEAD_STEP_TO_INDEX[stepInBar];
  if (
    (energy === 'walk' || energy === 'sprint') &&
    (stageId === 'anthemic-finale' || barIndex % 2 === 1) &&
    leadIndex !== undefined
  ) {
    const leadDuration =
      stepInBar === 6 ? stepDurationSec * 1.85 : stepDurationSec * 1.25;
    triggerLeadNote(
      bus,
      chord.leadNotes[leadIndex],
      when,
      leadDuration,
      LEAD_GAIN_BY_STAGE[stageId],
    );
  }
}

export function getRockStepDurationSec(
  stageId: MusicStageId,
  isSprinting: boolean,
): number {
  const baseBpm = STAGE_DEFINITIONS[stageId].info.bpm;
  const effectiveBpm = isSprinting ? baseBpm + 8 : baseBpm;
  // Eighth-note duration in seconds
  return 60 / effectiveBpm / 2;
}
