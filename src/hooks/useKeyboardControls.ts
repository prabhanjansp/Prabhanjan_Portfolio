import { useEffect, useRef } from 'react';

export interface KeyboardInputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Tracks movement keys in a mutable ref so 60fps `useFrame` loops
 * read input with zero React re-renders.
 */
export function useKeyboardControls() {
  const keysRef = useRef<KeyboardInputState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
  });

  useEffect(() => {
    const updateKey = (code: string, pressed: boolean): boolean => {
      switch (code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = pressed;
          return true;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = pressed;
          return true;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = pressed;
          return true;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = pressed;
          return true;
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.sprint = pressed;
          return true;
        default:
          return false;
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableElement(event.target)) return;
      const handled = updateKey(event.code, true);
      if (handled && event.code.startsWith('Arrow')) {
        event.preventDefault();
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      updateKey(event.code, false);
    };

    const handleBlur = () => {
      keysRef.current.forward = false;
      keysRef.current.backward = false;
      keysRef.current.left = false;
      keysRef.current.right = false;
      keysRef.current.sprint = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  return keysRef;
}
