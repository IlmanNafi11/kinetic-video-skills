import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, headlineFont } from "../theme";
import { slideIn } from "../lib";

// PUNCHLINE: two-word reversal in vertical type, split tones,
// the hero asset peeks beside the words. Words are horizontal spans
// rotated -90deg inside tall centred columns (reads bottom to top).
export const VerticalPunchline: React.FC<{
  wordA: string; // grey column
  wordB: string; // white column
  children?: React.ReactNode;
}> = ({ wordA, wordB, children }) => {
  const frame = useCurrentFrame();

  const column = (word: string, color: string, left: number, delay: number) => (
    <div
      style={{
        position: "absolute",
        top: "5%",
        bottom: "5%",
        left,
        width: 160,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${slideIn(frame, 200, delay)}px)`,
      }}
    >
      <div
        style={{
          fontFamily: headlineFont,
          fontSize: 148,
          lineHeight: 1,
          whiteSpace: "nowrap",
          transform: "rotate(-90deg)",
          letterSpacing: 2,
          color,
        }}
      >
        {word}
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      {column(wordA, COLORS.grey, 30, 0)}
      {column(wordB, COLORS.ink, 195, 3)}
      <div
        style={{
          position: "absolute",
          top: "26%",
          right: "5%",
          width: "42%",
          transform: `translateX(${slideIn(frame, 90, 4)}px)`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
