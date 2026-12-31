/**
 * Clamps a numeric value to [min, max].
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Linear interpolation between a and b by t in [0, 1].
 */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Frame-rate-independent exponential damping.
 */
export function damp(
  current: number,
  target: number,
  lambda: number,
  delta: number,
): number {
  return lerp(current, target, 1 - Math.exp(-lambda * delta));
}

/**
 * Normalizes an angle in radians to [-PI, PI].
 */
export function normalizeAngle(angle: number): number {
  let result = angle % (Math.PI * 2);
  if (result > Math.PI) result -= Math.PI * 2;
  if (result < -Math.PI) result += Math.PI * 2;
  return result;
}

/**
 * Shortest-arc frame-rate-independent angular damping.
 */
export function dampAngle(
  current: number,
  target: number,
  lambda: number,
  delta: number,
): number {
  const diff = normalizeAngle(target - current);
  return current + diff * (1 - Math.exp(-lambda * delta));
}

/**
 * 2D Euclidean distance on the ground XZ plane.
 */
export function distanceXZ(
  ax: number,
  az: number,
  bx: number,
  bz: number,
): number {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.hypot(dx, dz);
}

/**
 * Selects a mood-specific preset value for day, golden hour, or night.
 */
export function selectByMood<T>(
  mood: 'day' | 'golden' | 'night',
  presets: { day: T; golden: T; night: T },
): T {
  return presets[mood];
}
