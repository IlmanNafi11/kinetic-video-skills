import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, labelFont } from "../theme";

// The constant technical frame. Identical in every scene: panel grid,
// corner focus brackets, crosshair marks, edge microtext, status bars,
// hatch block. Microtext is abstract texture (digits and codes), never
// words. A vignette and a fine static grain finish the surface; both are
// deterministic (fixed SVG turbulence seed) so frames never shimmer.

const Micro: React.FC<{ style: React.CSSProperties; children: React.ReactNode }> = ({
  style,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      fontFamily: labelFont,
      fontSize: 11,
      letterSpacing: 2,
      color: COLORS.grey,
      opacity: 0.75,
      ...style,
    }}
  >
    {children}
  </div>
);

const Bracket: React.FC<{ style: React.CSSProperties; rotate: number }> = ({ style, rotate }) => (
  <div
    style={{
      position: "absolute",
      width: 26,
      height: 26,
      borderLeft: "2px solid rgba(242,243,244,0.55)",
      borderTop: "2px solid rgba(242,243,244,0.55)",
      transform: `rotate(${rotate}deg)`,
      ...style,
    }}
  />
);

const Cross: React.FC<{ style: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      position: "absolute",
      color: COLORS.grey,
      fontSize: 18,
      fontFamily: labelFont,
      opacity: 0.6,
      ...style,
    }}
  >
    +
  </div>
);

export const HudFrame: React.FC<{ readout?: string }> = ({ readout = "11/401.1705" }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {/* panel grid */}
    <div style={{ position: "absolute", left: "16.6%", top: 0, bottom: 0, width: 1, background: COLORS.gridLine }} />
    <div style={{ position: "absolute", left: "83.3%", top: 0, bottom: 0, width: 1, background: COLORS.gridLine }} />
    <div style={{ position: "absolute", top: "30%", left: 0, right: 0, height: 1, background: COLORS.gridLine }} />
    <div style={{ position: "absolute", top: "72%", left: 0, right: 0, height: 1, background: COLORS.gridLine }} />
    {/* top rules and status bars */}
    <div style={{ position: "absolute", top: 34, left: 24, right: 24, height: 1, background: "rgba(255,255,255,0.22)" }} />
    <div style={{ position: "absolute", top: 22, left: 24, width: 44, height: 9, background: COLORS.data }} />
    <div style={{ position: "absolute", top: 22, right: 24, width: 44, height: 9, background: COLORS.ink }} />
    <Micro style={{ top: 18, left: 0, right: 0, textAlign: "center" }}>{readout}</Micro>
    {/* rotated edge label */}
    <Micro style={{ top: "46%", left: -34, transform: "rotate(-90deg)" }}>SPEC.SHEET / 07</Micro>
    <Micro style={{ bottom: 16, left: 24 }}>FR.ISSUE — 2026</Micro>
    <Micro style={{ bottom: 16, right: 24 }}>SCALE 1:1</Micro>
    {/* focus brackets */}
    <Bracket style={{ top: 52, left: 20 }} rotate={0} />
    <Bracket style={{ top: 52, right: 20 }} rotate={90} />
    <Bracket style={{ bottom: 52, left: 20 }} rotate={270} />
    <Bracket style={{ bottom: 52, right: 20 }} rotate={180} />
    {/* crosshairs */}
    <Cross style={{ top: "24%", left: "10%" }} />
    <Cross style={{ bottom: "20%", right: "10%" }} />
    {/* hatch block */}
    <div
      style={{
        position: "absolute",
        bottom: 64,
        right: 28,
        width: 84,
        height: 50,
        opacity: 0.3,
        background:
          "repeating-linear-gradient(45deg, rgba(242,243,244,0.5) 0 2px, transparent 2px 8px)",
      }}
    />
    {/* vignette */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 90% 75% at 50% 42%, transparent 55%, rgba(0,0,0,0.42) 100%)",
      }}
    />
    {/* static film grain, fixed seed: texture without shimmer */}
    <svg style={{ position: "absolute", inset: 0, opacity: 0.05 }}>
      <filter id="kpv-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#kpv-grain)" />
    </svg>
  </AbsoluteFill>
);
