import { useEffect } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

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
 * Handles E / Enter to interact with the nearest destination and Escape to close panels
 * while inside 3D mode.
 */
export function useInteractionKeys() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { mode, isPaused, isPanelOpen, nearbyDestinationId, openPanel, closePanel } =
        usePortfolioStore.getState();

      if (mode !== '3d') return;

      if (event.code === 'Escape') {
        if (isPanelOpen) {
          event.preventDefault();
          closePanel();
        }
        return;
      }

      if (event.code !== 'KeyE' && event.code !== 'Enter') {
        return;
      }

      if (isEditableOrButton(event.target, event.code)) {
        return;
      }

      if (!isPaused && !isPanelOpen && nearbyDestinationId) {
        event.preventDefault();
        openPanel(nearbyDestinationId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
