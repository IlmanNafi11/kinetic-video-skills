import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { EASE, impactFlash, labelIn, riseIn, slamSpring } from "../lib";

// FORCE: the fact is a force acting on the subject (downforce, thrust,
// gravity, pressure). Thick arrows press on the subject in the force's
// direction, staggered and pulsing, while the giant number slams in.
// Use only when a real force is being claimed; decorative arrows are a
// defect.
export const ForceArrows: React.FC<{
  value: string;
  unit?: string;
  label: string;
  direction?: "down" | "up";
  arrowXs?: number[]; // frame x positions of the arrows
  arrowY?: number; // frame y the arrows press toward
  children?: React.ReactNode; // the subject
}> = ({
  value,
  unit,
  label,
  direction = "down",
  arrowXs = [150, 280, 410, 540],
  arrowY = 560,
  children,
}) => {
  const frame = useCurrentFrame();
  const s = slamSpring(Math.max(0, frame - 14));
  const dirSign = direction === "down" ? 1 : -1;

  const arrow = (x: number, i: number) => {
    const start = 4 + i * 3;
    const drop = interpolate(frame, [start, start + 9], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE.snap,
    });
    // after landing, a small repeated press
    const press = frame > start + 9 ? Math.sin((frame - start - 9) * 0.45) * 4 : 0;
    const len = 120 * drop;
    const tipY = arrowY + press * dirSign;
    const tailY = tipY - len * dirSign;
    const head = 22;
    return (
      <g key={i} opacity={drop}>
        <line x1={x} y1={tailY} x2={x} y2={tipY - head * dirSign} stroke={COLORS.data} strokeWidth={11} strokeLinecap="round" />
        <polygon
          points={`${x - 20},${tipY - head * dirSign} ${x + 20},${tipY - head * dirSign} ${x},${tipY}`}
          fill={COLORS.data}
        />
      </g>
    );
  };

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
        {arrowXs.map((x, i) => arrow(x, i))}
      </svg>
      <div style={{ position: "absolute", bottom: "17%", left: 40 }}>
        <div
          style={{
            transform: `scale(${s})`,
            transformOrigin: "left bottom",
            fontFamily: headlineFont,
            color: COLORS.data,
            fontSize: 118,
            lineHeight: 1,
          }}
        >
          {value}
          {unit ? <span style={{ fontSize: 64 }}> {unit}</span> : null}
        </div>
        <div
          style={{
            opacity: labelIn(frame, 22),
            transform: `translateY(${riseIn(frame, 22)}px)`,
            fontFamily: labelFont,
            fontSize: 20,
            letterSpacing: 5,
            color: COLORS.ink,
            marginTop: 14,
          }}
        >
          {label}
          <div style={{ width: 54, height: 5, background: COLORS.data, marginTop: 10 }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: COLORS.ink, opacity: impactFlash(frame, 21), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
