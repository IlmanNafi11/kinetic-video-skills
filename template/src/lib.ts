import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

// ---------------------------------------------------------------------------
// Easing tokens. One curve per job, named by the job, mapped from the GSAP
// vocabulary (power1..4, back, sine, expo) to cubic-bezier values so the
// motion language is identical in any tool. Never invent a new curve inside
// a scene; pick a token. See references/motion-craft.md.
// ---------------------------------------------------------------------------
export const EASE = {
  // Entrances of small elements and labels: power2.out
  out: Easing.bezier(0.215, 0.61, 0.355, 1),
  // Entrances of large surfaces and titles: power3.out (gentler, longer tail)
  outBig: Easing.bezier(0.165, 0.84, 0.44, 1),
  // The slam settle: power4.out, near-expo snap
  snap: Easing.bezier(0.23, 1, 0.32, 1),
  // Draw-on paths and push-ins that must start and end soft: sine.inOut
  inOut: Easing.bezier(0.445, 0.05, 0.55, 0.95),
  // Falls and exits: power2.in (accelerating away)
  in: Easing.bezier(0.55, 0.055, 0.675, 0.19),
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------------------------------------------------------------------------
// Slam: the headline/stat entrance. Better-motion rule applied: the bigger
// the element, the closer its start scale is to 1. A giant title starting
// at 0.6 looks cheap; it starts at 0.88, travels fast on the snap curve,
// and settles with ONE spring overshoot (damping high enough that it never
// oscillates twice). `size` is "xl" for scene titles, "lg" for stats.
// ---------------------------------------------------------------------------
export const slamScale = (frame: number, size: "xl" | "lg" = "xl") => {
  const from = size === "xl" ? 0.88 : 0.8;
  return interpolate(frame, [0, 9], [from, 1], { ...clamp, easing: EASE.snap });
};

export const slamSpring = (frame: number) =>
  spring({
    frame,
    fps: FPS,
    config: { damping: 17, stiffness: 210, mass: 0.9 },
    from: 0.9,
    to: 1,
  });

// Slide/rise for assets and labels. Distances follow the size table in
// motion-craft.md: labels rise 12px, assets travel 60-160px, never more.
export const slideIn = (frame: number, distance = 120, delay = 0) =>
  interpolate(frame, [delay, delay + 14], [distance, 0], {
    ...clamp,
    easing: EASE.outBig,
  });

export const riseIn = (frame: number, delay = 8, distance = 12) =>
  interpolate(frame, [delay, delay + 10], [distance, 0], {
    ...clamp,
    easing: EASE.out,
  });

// Opacity for SMALL labels and callouts only. Headlines never fade in.
export const labelIn = (frame: number, delay = 10) =>
  interpolate(frame, [delay, delay + 7], [0, 1], { ...clamp });

// Draw-on progress for SVG paths: soft at both ends (sine.inOut).
export const drawProgress = (frame: number, start = 8, end = 44) =>
  interpolate(frame, [start, end], [0, 1], { ...clamp, easing: EASE.inOut });

// Two-frame impact flash opacity: full at the hit frame, gone 3 frames later.
export const impactFlash = (frame: number, hitFrame: number) =>
  frame < hitFrame
    ? 0
    : interpolate(frame, [hitFrame, hitFrame + 3], [0.22, 0], { ...clamp });
