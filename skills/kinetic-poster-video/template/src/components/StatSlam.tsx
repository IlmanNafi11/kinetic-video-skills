import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { EASE, impactFlash, labelIn, riseIn, slamSpring } from "../lib";

// STAT: the giant number in Accent A with a spring slam and an impact
// flash on the settle frame and the label rising 12px underneath.
// The radial burst is OPT-IN: pass burstAt only when the fact is an
// impact at a real contact point. Decorative bursts are a defect.
export const StatSlam: React.FC<{
  value: string;
  unit?: string;
  label: string;
  burstAt?: { x: number; y: number };
  children?: React.ReactNode;
}> = ({ value, unit, label, burstAt, children }) => {
  const frame = useCurrentFrame();
  const s = slamSpring(frame);
  const burst = interpolate(frame, [5, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const burstFade = interpolate(frame, [12, 22], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      {burstAt ? (
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0, opacity: burstFade }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + 0.3;
          const r = 95 * burst;
          return (
            <line
              key={i}
              x1={burstAt.x}
              y1={burstAt.y}
              x2={burstAt.x + Math.cos(a) * r}
              y2={burstAt.y + Math.sin(a) * r}
              stroke={COLORS.ink}
              strokeWidth={3}
            />
          );
        })}
      </svg>
      ) : null}
      <div style={{ position: "absolute", bottom: "20%", left: 40 }}>
        <div
          style={{
            transform: `scale(${s})`,
            transformOrigin: "left bottom",
            fontFamily: headlineFont,
            color: COLORS.data,
            fontSize: 132,
            lineHeight: 1,
          }}
        >
          {value}
          {unit ? <span style={{ fontSize: 72 }}> {unit}</span> : null}
        </div>
        <div
          style={{
            opacity: labelIn(frame, 12),
            transform: `translateY(${riseIn(frame, 12)}px)`,
            fontFamily: labelFont,
            fontSize: 20,
            letterSpacing: 6,
            color: COLORS.ink,
            marginTop: 14,
          }}
        >
          {label}
          <div style={{ width: 54, height: 5, background: COLORS.data, marginTop: 10 }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: COLORS.ink, opacity: impactFlash(frame, 8), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
