export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
/** Smoothstep: starts and ends softly. */
export const ease = (t: number): number => t * t * (3 - 2 * t);

/** Frame-rate independent follow towards `to`; snaps when it is close enough not to be seen. */
export function damp(value: number, to: number, dt: number, tau: number): number {
  const gap = to - value;
  return Math.abs(gap) < tau * 4e-6 * (Math.abs(to) + 1) + 2e-4 ? to : value + gap * (1 - Math.exp(-dt / tau));
}
