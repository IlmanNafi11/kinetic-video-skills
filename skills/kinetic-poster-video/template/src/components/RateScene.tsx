import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { EASE } from "../lib";

// RATE: the rate line duplicated top and bottom inside focus brackets,
// expanding rings from the contact point, the subject oscillating with
// ECHO motion blur, and a brief RGB-split glitch mid-scene.
//
// Echo blur rule (from motion-craft.md): never an isotropic blur(). The
// subject is drawn as ghost copies sampled along its own motion path,
// blended plus-lighter with opacities that sum to the solid value, so
// fast frames streak along the path and slow frames stay perfectly sharp.
export const RateScene: React.FC<{
  topLine: string;
  bottomLine: string;
  subLine?: string;
  centerAt?: { x: number; y: number };
  children?: React.ReactNode; // the oscillating subject
}> = ({ topLine, bottomLine, subLine, centerAt = { x: 360, y: 620 }, children }) => {
  const frame = useCurrentFrame();

  // Subject oscillation: fast sine, amplitude 13px. Velocity drives the echo.
  const active = frame >= 6 && frame <= 40;
  const phase = (frame - 6) * 0.55;
  const ox = active ? Math.sin(phase) * 13 : 0;
  const vel = active ? Math.cos(phase) * 13 * 0.55 : 0; // px per frame

  const ring = (delay: number, width: number, max: number, op: number) => {
    const p = interpolate(frame, [delay, delay + 26], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.out,
    });
    return (
      <circle
        cx={centerAt.x}
        cy={centerAt.y}
        r={20 + p * max}
        fill="none"
        stroke={COLORS.ink}
        strokeWidth={width}
        opacity={op * (1 - p)}
      />
    );
  };

  // Glitch window: RGB split + jitter, frames 24-28.
  const glitch = frame >= 24 && frame <= 28;
  const jitter = glitch ? (frame % 2 === 0 ? 3 : -3) : 0;

  const line = (text: string) => (
    <div style={{ position: "relative", fontFamily: headlineFont, fontSize: 64, lineHeight: 1.02 }}>
      {glitch ? (
        <>
          <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", transform: "translateX(-4px)", color: COLORS.data, opacity: 0.55 }}>{text}</span>
          <span style={{ position: "absolute", left: 0, right: 0, textAlign: "center", transform: "translateX(4px)", color: "#9FD8E8", opacity: 0.45 }}>{text}</span>
        </>
      ) : null}
      <span style={{ position: "relative", color: COLORS.ink }}>{text}</span>
    </div>
  );

  const ghost = (dx: number, opacity: number, blend: boolean) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translateX(${ox + dx}px)`,
        opacity,
        mixBlendMode: blend ? ("plus-lighter" as const) : undefined,
      }}
    >
      {children}
    </div>
  );

  return (
    <AbsoluteFill>
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
        {ring(4, 3, 330, 0.8)}
        {ring(10, 2, 260, 0.5)}
        {ring(18, 3, 330, 0.6)}
      </svg>
      {/* echo ghosts behind the sharp main copy; offsets follow velocity */}
      {Math.abs(vel) > 1.2 ? ghost(-vel * 1.1, 0.28, true) : null}
      {Math.abs(vel) > 1.2 ? ghost(-vel * 0.55, 0.4, true) : null}
      {ghost(0, 1, false)}
      <div style={{ position: "absolute", top: "13%", width: "100%", textAlign: "center", transform: `translateX(${jitter}px)` }}>
        {line(topLine)}
      </div>
      <div style={{ position: "absolute", bottom: "11%", width: "100%", textAlign: "center", transform: `translateX(${-jitter}px)` }}>
        {line(bottomLine)}
        {subLine ? (
          <div style={{ fontFamily: labelFont, fontSize: 17, letterSpacing: 5, color: COLORS.grey, marginTop: 10 }}>
            {subLine}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
