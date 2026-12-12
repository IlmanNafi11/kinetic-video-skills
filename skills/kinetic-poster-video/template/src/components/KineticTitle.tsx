import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, headlineFont, labelFont } from "../theme";
import { impactFlash, labelIn, riseIn, slamScale, slamSpring, slideIn } from "../lib";

// HOOK: giant two-line title. Line 2 staggers 3 frames behind line 1
// (staged entrance), the hero asset slides in front of the type, and a
// two-frame impact flash lands when the title settles.
export const KineticTitle: React.FC<{
  lines: [string, string];
  label?: string;
  children?: React.ReactNode; // hero asset
}> = ({ lines, label, children }) => {
  const frame = useCurrentFrame();
  const line = (text: string, delay: number) => (
    <div
      style={{
        transform: `scale(${slamScale(Math.max(0, frame - delay))})`,
        transformOrigin: "left center",
      }}
    >
      {text}
    </div>
  );
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: 36,
          right: 0,
          fontFamily: headlineFont,
          color: COLORS.ink,
          fontSize: 150,
          lineHeight: 0.95,
        }}
      >
        {line(lines[0], 0)}
        {line(lines[1], 3)}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${slideIn(frame, 170, 2)}px)` }}>
        {children}
      </div>
      {label ? (
        <div
          style={{
            position: "absolute",
            bottom: "13%",
            left: 40,
            opacity: labelIn(frame, 14),
            transform: `translateY(${riseIn(frame, 14)}px)`,
            fontFamily: labelFont,
            fontSize: 19,
            letterSpacing: 5,
            color: COLORS.ink,
          }}
        >
          {label}
          <div style={{ width: 54, height: 5, background: COLORS.data, marginTop: 10 }} />
        </div>
      ) : null}
      <AbsoluteFill style={{ background: COLORS.ink, opacity: impactFlash(frame, 9), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// OUTRO: metaphor title card. Top word, hero asset centre, bottom word,
// The radial burst is OPT-IN (burst prop, default off): only when
// the outro fact is an impact or explosion. Decorative bursts are
// a defect; most outros settle clean.
export const OutroCard: React.FC<{
  top: string;
  bottom: string;
  burst?: boolean;
  children?: React.ReactNode;
}> = ({ top, bottom, burst = false, children }) => {
  const frame = useCurrentFrame();
  const s = slamSpring(frame);
  return (
    <AbsoluteFill>
      {burst ? (
      <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 18 }).map((_, i) => {
          const a = (i / 18) * Math.PI * 2;
          const local = Math.max(0, frame - i * 0.6);
          const r = 300 * Math.min(1, local / 7);
          const fade = frame < 12 ? 0.9 : Math.max(0, 0.9 - (frame - 12) / 12);
          return (
            <line
              key={i}
              x1={360}
              y1={640}
              x2={360 + Math.cos(a) * r}
              y2={640 + Math.sin(a) * r}
              stroke={i % 4 === 0 ? COLORS.data : COLORS.ink}
              strokeWidth={i % 4 === 0 ? 5 : 3}
              opacity={fade}
            />
          );
        })}
      </svg>
      ) : null}
      <div
        style={{
          position: "absolute",
          top: "9%",
          width: "100%",
          textAlign: "center",
          fontFamily: headlineFont,
          color: COLORS.ink,
          fontSize: 96,
          transform: `scale(${s})`,
        }}
      >
        {top}
      </div>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <div
        style={{
          position: "absolute",
          bottom: "7%",
          width: "100%",
          textAlign: "center",
          fontFamily: headlineFont,
          color: COLORS.ink,
          fontSize: 128,
          transform: `scale(${s})`,
        }}
      >
        {bottom}
        <div style={{ width: 64, height: 6, background: COLORS.data, margin: "8px auto 0" }} />
      </div>
    </AbsoluteFill>
  );
};
