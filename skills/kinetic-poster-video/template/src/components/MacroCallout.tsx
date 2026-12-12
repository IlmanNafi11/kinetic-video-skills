import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { EASE, labelIn } from "../lib";

// DETAIL: slow push-in on a macro view (sine.inOut, the only continuous
// camera move in the format); callout leader lines DRAW ON toward their
// labels, staggered; one part may be ringed in Accent A.
export const MacroCallout: React.FC<{
  caption: string;
  captionSub?: string;
  ringAt?: { x: number; y: number; r: number };
  callouts: { x: number; y: number; label: string; side?: "left" | "right" }[];
  children?: React.ReactNode; // the macro asset
}> = ({ caption, captionSub, ringAt, callouts, children }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 50], [1, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.inOut,
  });
  const lineP = (i: number) =>
    interpolate(frame, [10 + i * 6, 20 + i * 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.out,
    });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${scale})` }}>{children}</div>
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
        {ringAt ? (
          <circle cx={ringAt.x} cy={ringAt.y} r={ringAt.r} fill="none" stroke={COLORS.data} strokeWidth={5} opacity={labelIn(frame, 8)} />
        ) : null}
        {callouts.map((c, i) => {
          const dir = c.side === "right" ? 1 : -1;
          const x2 = c.x + dir * 120;
          const p = lineP(i);
          return (
            <g key={i} opacity={labelIn(frame, 12 + i * 6)}>
              <line
                x1={c.x}
                y1={c.y}
                x2={c.x + (x2 - c.x) * p}
                y2={c.y - 26 * p}
                stroke={COLORS.ink}
                strokeWidth={2}
              />
              <circle cx={c.x} cy={c.y} r={4} fill={COLORS.ink} />
            </g>
          );
        })}
      </svg>
      {callouts.map((c, i) => {
        const dir = c.side === "right" ? 1 : -1;
        const x2 = c.x + dir * 120;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: c.y - 58,
              left: dir === 1 ? x2 + 10 : Math.max(16, x2 - 216),
              width: 210,
              textAlign: dir === 1 ? "left" : "right",
              fontFamily: labelFont,
              fontSize: 14,
              letterSpacing: 1.5,
              lineHeight: 1.45,
              color: COLORS.grey,
              opacity: labelIn(frame, 16 + i * 6),
            }}
          >
            {c.label}
          </div>
        );
      })}
      <div style={{ position: "absolute", bottom: "12%", left: 40, opacity: labelIn(frame, 6) }}>
        <div style={{ fontFamily: headlineFont, fontSize: 44, color: COLORS.ink }}>{caption}</div>
        {captionSub ? (
          <div style={{ fontFamily: labelFont, fontSize: 17, color: COLORS.grey, marginTop: 6 }}>{captionSub}</div>
        ) : null}
        <div style={{ width: 54, height: 5, background: COLORS.data, marginTop: 10 }} />
      </div>
    </AbsoluteFill>
  );
};
