import { usePortfolioStore } from '@/store/usePortfolioStore';

let audioCtx: AudioContext | null = null;

export function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSeconds: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.045,
): void {
  if (!usePortfolioStore.getState().isSoundEnabled) return;
  const ctx = getSharedAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSeconds + 0.02);
  } catch {
    // Ignore autoplay restrictions before first user gesture
  }
}

export const soundEffects = {
  click: () => playTone(520, 0.07, 'triangle', 0.03),
  toggleSwitch: () => playTone(640, 0.055, 'square', 0.02),
  horn: () => {
    playTone(415, 0.22, 'sawtooth', 0.045);
    playTone(523.25, 0.22, 'triangle', 0.045);
  },
  boostEngage: () => {
    if (!usePortfolioStore.getState().isSoundEnabled) return;
    const ctx = getSharedAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.26);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // Ignore audio errors
    }
  },
  panelOpen: () => {
    playTone(440, 0.12, 'sine', 0.04);
    window.setTimeout(() => playTone(660, 0.16, 'sine', 0.035), 55);
  },
  panelClose: () => playTone(360, 0.1, 'sine', 0.03),
  arriveZone: () => playTone(587.33, 0.14, 'triangle', 0.03),
};
