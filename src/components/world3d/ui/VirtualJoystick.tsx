import { useEffect, useRef } from 'react';
import { worldRuntime } from '@/store/usePortfolioStore';

const BASE_RADIUS = 44;
const KNOB_MAX_TRAVEL = 32;

export function VirtualJoystick() {
  const baseRef = useRef<HTMLDivElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const resetKnob = () => {
    activePointerIdRef.current = null;
    worldRuntime.joystickInput.x = 0;
    worldRuntime.joystickInput.y = 0;
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  };

  useEffect(() => {
    return () => {
      worldRuntime.joystickInput.x = 0;
      worldRuntime.joystickInput.y = 0;
    };
  }, []);

  const updateFromClientPos = (clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const centerY = rect.top + rect.height * 0.5;

    let dx = clientX - centerX;
    let dy = clientY - centerY;
    const dist = Math.hypot(dx, dy);

    if (dist > KNOB_MAX_TRAVEL) {
      const scale = KNOB_MAX_TRAVEL / dist;
      dx *= scale;
      dy *= scale;
    }

    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;
    }

    worldRuntime.joystickInput.x = dx / KNOB_MAX_TRAVEL;
    worldRuntime.joystickInput.y = -dy / KNOB_MAX_TRAVEL;
  };

  return (
    <div
      ref={baseRef}
      role="application"
      aria-label="Virtual movement joystick"
      style={{ width: BASE_RADIUS * 2, height: BASE_RADIUS * 2 }}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        activePointerIdRef.current = e.pointerId;
        updateFromClientPos(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (activePointerIdRef.current !== e.pointerId) return;
        e.stopPropagation();
        updateFromClientPos(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (activePointerIdRef.current !== e.pointerId) return;
        e.stopPropagation();
        resetKnob();
      }}
      onPointerCancel={(e) => {
        if (activePointerIdRef.current !== e.pointerId) return;
        resetKnob();
      }}
      className="pointer-events-auto relative flex touch-none select-none items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-950/75 shadow-2xl backdrop-blur-md"
    >
      <div className="pointer-events-none h-12 w-12 rounded-full border border-zinc-700/70" />
      <div
        ref={knobRef}
        className="pointer-events-none absolute h-10 w-10 rounded-full border border-orange-300/60 bg-gradient-to-br from-orange-500 to-rose-500 shadow-lg shadow-orange-500/30 transition-colors"
      />
    </div>
  );
}
