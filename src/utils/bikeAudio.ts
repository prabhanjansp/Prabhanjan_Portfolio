import { BIKE_RIDE_SPECS } from '@/data/world';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { getSharedAudioContext } from './sound';

/**
 * Lightweight continuous Web Audio sportbike twin/inline-4 exhaust purr
 * modulated by real-time speed, ride mode, and Nitro boost.
 */
class BikeEngineAudioEngine {
  private subOsc: OscillatorNode | null = null;
  private exhaustOsc: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isRunning = false;

  private shouldPlay(): boolean {
    const state = usePortfolioStore.getState();
    return (
      state.mode === '3d' &&
      state.isMountedOnBike &&
      state.isSoundEnabled &&
      state.isEngineAudioEnabled &&
      !state.isPaused &&
      !state.isPanelOpen &&
      typeof document !== 'undefined' &&
      !document.hidden
    );
  }

  private ensureNodes(): AudioContext | null {
    const ctx = getSharedAudioContext();
    if (!ctx || ctx.state !== 'running') return null;

    if (!this.subOsc || !this.exhaustOsc || !this.filter || !this.masterGain) {
      this.filter = ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.setValueAtTime(220, ctx.currentTime);
      this.filter.Q.setValueAtTime(1.6, ctx.currentTime);

      this.masterGain = ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      this.subOsc = ctx.createOscillator();
      this.subOsc.type = 'triangle';
      this.subOsc.frequency.setValueAtTime(68, ctx.currentTime);

      this.exhaustOsc = ctx.createOscillator();
      this.exhaustOsc.type = 'sawtooth';
      this.exhaustOsc.frequency.setValueAtTime(136, ctx.currentTime);

      const exhaustTrim = ctx.createGain();
      exhaustTrim.gain.setValueAtTime(0.45, ctx.currentTime);

      this.subOsc.connect(this.filter);
      this.exhaustOsc.connect(exhaustTrim);
      exhaustTrim.connect(this.filter);
      this.filter.connect(this.masterGain);
      this.masterGain.connect(ctx.destination);

      this.subOsc.start();
      this.exhaustOsc.start();
    }

    return ctx;
  }

  private tick(): void {
    if (!this.shouldPlay()) {
      this.stop();
      return;
    }

    const ctx = this.ensureNodes();
    if (!ctx || !this.subOsc || !this.exhaustOsc || !this.filter || !this.masterGain) {
      return;
    }

    const state = usePortfolioStore.getState();
    const spec = BIKE_RIDE_SPECS[state.rideMode];
    const speed = worldRuntime.character.speed;
    const isBoosting = worldRuntime.bike.isBoosting;
    const speedRatio = Math.min(1.3, speed / spec.maxSpeed);

    // Simulate multi-gear sportbike cadence without abrupt jumps
    const gearBand = (speedRatio * 3.2) % 1;
    const baseHz = spec.engineBaseHz + speedRatio * 74 + gearBand * 16 + (isBoosting ? 24 : 0);
    const cutoff = 180 + speedRatio * 480 + (isBoosting ? 260 : 0);
    const targetGain = isBoosting ? 0.048 : speed > 0.4 ? 0.032 : 0.014;

    this.subOsc.frequency.setTargetAtTime(baseHz, ctx.currentTime, 0.08);
    this.exhaustOsc.frequency.setTargetAtTime(baseHz * 2.01, ctx.currentTime, 0.08);
    this.filter.frequency.setTargetAtTime(cutoff, ctx.currentTime, 0.09);
    this.masterGain.gain.setTargetAtTime(targetGain, ctx.currentTime, 0.12);
  }

  public start(): void {
    if (this.isRunning) return;
    if (!this.shouldPlay()) return;

    this.isRunning = true;
    this.tick();
    this.timerId = window.setInterval(() => {
      this.tick();
    }, 65);
  }

  public stop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isRunning = false;

    const ctx = getSharedAudioContext();
    if (this.masterGain && ctx) {
      this.masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
    }

    const sub = this.subOsc;
    const exh = this.exhaustOsc;
    const flt = this.filter;
    const g = this.masterGain;

    this.subOsc = null;
    this.exhaustOsc = null;
    this.filter = null;
    this.masterGain = null;

    if (sub || exh) {
      window.setTimeout(() => {
        try {
          sub?.stop();
          sub?.disconnect();
          exh?.stop();
          exh?.disconnect();
          flt?.disconnect();
          g?.disconnect();
        } catch {
          // Ignore already-stopped oscillators
        }
      }, 180);
    }
  }

  public sync(): void {
    if (this.shouldPlay()) {
      if (!this.isRunning) {
        this.start();
      } else {
        this.tick();
      }
    } else if (this.isRunning || this.masterGain) {
      this.stop();
    }
  }
}

export const bikeEngineAudio = new BikeEngineAudioEngine();
