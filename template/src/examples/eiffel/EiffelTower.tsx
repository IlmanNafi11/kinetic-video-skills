import React from "react";
import { COLORS } from "../../theme";

// Tower profile path (viewBox 0 0 400 800) used by the mechanism
// diagram: the line outline the gold draw-on path traces. The hero
// itself is the photorealistic cutout in public/eiffel.png.
const TOWER_PATH =
  "M200,0 L206,60 C212,120 216,180 218,240 L248,240 L248,262 L238,264 " +
  "C232,345 226,415 258,470 L282,470 L282,492 L250,492 " +
  "C262,600 288,705 336,792 L252,792 C240,705 224,645 200,612 " +
  "C176,645 160,705 148,792 L64,792 C112,705 138,600 150,492 " +
  "L118,492 L118,470 L142,470 C174,415 168,345 162,264 L152,262 " +
  "L152,240 L182,240 C184,180 188,120 194,60 Z";

const LATTICE: [number, number, number, number][] = [
  [120, 560, 280, 560],
  [105, 640, 295, 640],
  [85, 724, 315, 724],
  [158, 330, 242, 330],
  [150, 400, 250, 400],
  [130, 520, 215, 650],
  [270, 520, 185, 650],
  [110, 665, 200, 775],
  [290, 665, 200, 775],
  [140, 545, 205, 640],
  [260, 545, 195, 640],
  [122, 625, 200, 720],
  [278, 625, 200, 720],
  [165, 340, 235, 395],
  [235, 340, 165, 395],
];

export const EiffelOutline: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 400 800" style={style}>
    <path fill="none" stroke={COLORS.ink} strokeWidth={3} d={TOWER_PATH} />
    <line x1={152} y1={251} x2={248} y2={251} stroke={COLORS.ink} strokeWidth={3} />
    <line x1={118} y1={481} x2={282} y2={481} stroke={COLORS.ink} strokeWidth={3} />
  </svg>
);
