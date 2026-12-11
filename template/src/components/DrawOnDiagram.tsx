import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";
import { drawProgress } from "../lib";

// MECHANISM: line-art diagram (passed as children, an SVG) with one gold
// path that draws itself over it on a sine.inOut curve. The gold path is
// the only Accent B element in the whole video. When the draw completes,
// a soft ring pulses once at the path's end point.
export const DrawOnDiagram: React.FC<{
  goldPath: string; // SVG path "d" inside a 720x1280 viewBox
  endPoint?: { x: number; y: number };
  viewBox?: string;
  children?: React.ReactNode; // the diagram artwork
}> = ({ goldPath, endPoint, viewBox = "0 0 720 1280", children }) => {
  const frame = useCurrentFrame();
  const progress = drawProgress(frame, 8, 46);
  const done = progress >= 1;
  const pulse = done ? Math.max(0, 1 - (frame - 46) / 14) : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
      <svg viewBox={viewBox} style={{ position: "absolute", inset: 0 }}>
        {/* glow underlay */}
        <path
          d={goldPath}
          fill="none"
          stroke={COLORS.mech}
          strokeWidth={13}
          strokeLinecap="round"
          opacity={0.35}
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - progress * 100}
          style={{ filter: "blur(6px)" }}
        />
        <path
          d={goldPath}
          fill="none"
          stroke={COLORS.mech}
          strokeWidth={6}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - progress * 100}
        />
        {endPoint && pulse > 0 ? (
          <>
            <circle cx={endPoint.x} cy={endPoint.y} r={10 + (1 - pulse) * 16} fill="none" stroke={COLORS.mech} strokeWidth={3} opacity={pulse} />
            <circle cx={endPoint.x} cy={endPoint.y} r={6} fill={COLORS.mech} opacity={Math.min(1, pulse + 0.4)} />
          </>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
