import { useEffect } from 'react';
import { usePortfolioStore, worldRuntime } from '@/store/usePortfolioStore';
import { soundEffects } from '@/utils/sound';

function isEditableOrButton(target: EventTarget | null, code: string): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  ) {
    return true;
  }

  if (code === 'Enter' && (tag === 'BUTTON' || tag === 'A')) {
    return true;
  }

  return false;
}

/**
 * Handles station interaction keys (E / Enter / Esc) and discrete sports-bike
 * feature hotkeys (H horn, L lights, U underglow, M ride mode, B mount, Z/X/C signals).
 */
export function useInteractionKeys() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const state = usePortfolioStore.getState();

      if (state.mode !== '3d') return;

      if (event.code === 'Escape') {
        if (state.isPanelOpen) {
          event.preventDefault();
          state.closePanel();
        }
        return;
      }

      if (isEditableOrButton(event.target, event.code)) {
        return;
      }

      if (state.isPaused || state.isPanelOpen) {
        return;
      }

      if (event.code === 'KeyE' || event.code === 'Enter') {
        if (state.nearbyDestinationId) {
          event.preventDefault();
          state.openPanel(state.nearbyDestinationId);
        }
        return;
      }

      if (event.repeat) return;

      switch (event.code) {
        case 'KeyB':
          soundEffects.toggleSwitch();
          state.toggleMountBike();
          break;
        case 'KeyH':
          if (state.isMountedOnBike) {
            soundEffects.horn();
            worldRuntime.bike.hornPulseAt = performance.now();
          }
          break;
        case 'KeyL':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.cycleHeadlightMode();
          }
          break;
        case 'KeyU':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.toggleUnderglow();
          }
          break;
        case 'KeyM':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.cycleRideMode();
          }
          break;
        case 'KeyZ':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.toggleSignal('left');
          }
          break;
        case 'KeyX':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.toggleSignal('hazard');
          }
          break;
        case 'KeyC':
          if (state.isMountedOnBike) {
            soundEffects.toggleSwitch();
            state.toggleSignal('right');
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
