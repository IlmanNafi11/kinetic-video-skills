import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { EASE, labelIn } from "../lib";

// PART TOUR: the anatomy chapter. Parts of the subject are named IN
// SEQUENCE, each with a leader line to the exact part, a one-line
// function note, and a pulse on the part as it is introduced. Earlier
// labels stay visible but dim, so the viewer builds a map of the whole
// subject. This is the device for "explain the parts in order" — the
// core storytelling move of the reference format.
//
// Give the tour a longer scene than other chapters (about 11 frames per
// part plus a reading hold).
export type TourPart = {
  x: number; // point on the part, frame coords (720x1280)
  y: number;
  name: string;
  note: string;
  side: "left" | "right";
  labelY?: number; // optional label anchor height (defaults to y - 40)
};

export const PartTour: React.FC<{
  parts: TourPart[];
  framesPerPart?: number;
  children?: React.ReactNode; // the hero, already positioned
}> = ({ parts, framesPerPart = 11, children }) => {
  const frame = useCurrentFrame();
  const startOf = (i: number) => 6 + i * framesPerPart;
  const active = parts.reduce((acc, _, i) => (frame >= startOf(i) ? i : acc), -1);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
        {parts.map((p, i) => {
          const s = startOf(i);
          if (frame < s) return null;
          const dir = p.side === "right" ? 1 : -1;
          const x2 = p.x + dir * 92;
          const y2 = (p.labelY ?? p.y - 40) + 26;
          const draw = interpolate(frame, [s, s + 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE.out,
          });
          const isActive = i === active;
          const pulse = isActive
            ? Math.max(0, 1 - (frame - s) / 12)
            : 0;
          return (
            <g key={i} opacity={isActive ? 1 : 0.55}>
              <line
                x1={p.x}
                y1={p.y}
                x2={p.x + (x2 - p.x) * draw}
                y2={p.y + (y2 - p.y) * draw}
                stroke={isActive ? COLORS.data : COLORS.ink}
                strokeWidth={2}
              />
              <circle cx={p.x} cy={p.y} r={5} fill={isActive ? COLORS.data : COLORS.ink} />
              {pulse > 0 ? (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={8 + (1 - pulse) * 22}
                  fill="none"
                  stroke={COLORS.data}
                  strokeWidth={3}
                  opacity={pulse}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      {parts.map((p, i) => {
        const s = startOf(i);
        if (frame < s + 3) return null;
        const dir = p.side === "right" ? 1 : -1;
        const x2 = p.x + dir * 92;
        const isActive = i === active;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: p.labelY ?? p.y - 40,
              left: dir === 1 ? x2 + 12 : undefined,
              right: dir === -1 ? 720 - x2 + 12 : undefined,
              width: 230,
              textAlign: dir === 1 ? "left" : "right",
              opacity: labelIn(frame, s + 3) * (isActive ? 1 : 0.55),
            }}
          >
            <div style={{ fontFamily: headlineFont, fontSize: 27, color: COLORS.ink, letterSpacing: 1 }}>
              {p.name}
            </div>
            <div style={{ fontFamily: labelFont, fontSize: 14, letterSpacing: 1.2, color: COLORS.grey, marginTop: 3, lineHeight: 1.4 }}>
              {p.note}
            </div>
            {isActive ? (
              <div
                style={{
                  width: 44,
                  height: 4,
                  background: COLORS.data,
                  marginTop: 7,
                  marginLeft: dir === 1 ? 0 : "auto",
                }}
              />
            ) : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
