import { continueRender, delayRender, staticFile } from "remotion";

// Fonts are VENDORED in public/fonts/ and loaded locally. Do not switch
// this to a CDN loader (@remotion/google-fonts): on slow or proxied
// networks the remote fetch times out the first render, and a local
// render machine may have no internet at all. Local files render anywhere.
const FONTS_CSS = `
@font-face { font-family: 'KpvAnton'; src: url('${staticFile("fonts/Anton-400.woff2")}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'KpvArchivo'; src: url('${staticFile("fonts/Archivo-500.woff2")}') format('woff2'); font-weight: 500 600; }
@font-face { font-family: 'KpvPlayfair'; src: url('${staticFile("fonts/PlayfairDisplay-500-italic.woff2")}') format('woff2'); font-style: italic; font-weight: 500; }
`;

if (typeof document !== "undefined") {
  const handle = delayRender("Loading vendored fonts");
  const style = document.createElement("style");
  style.textContent = FONTS_CSS;
  document.head.appendChild(style);
  document.fonts.ready.then(() => continueRender(handle)).catch(() => continueRender(handle));
}

export const headlineFont = "KpvAnton";
export const labelFont = "KpvArchivo";
export const serifFont = "KpvPlayfair";

export const COLORS = {
  bg: "#141A1C",
  bgSoft: "#1A2022",
  ink: "#F2F3F4",
  grey: "#8A9296",
  data: "#D21F3C", // Accent A: data and impact only
  mech: "#D9A441", // Accent B: the mechanism path only (MECHANISM scene)
  gridLine: "rgba(255,255,255,0.06)",
};

// Scene lengths in frames at 30 fps. Retiming a video = editing this table.
// 30 fps (not 24) because per-frame steps are smaller and slams, draws and
// oscillations read noticeably smoother at the same scene durations.
export const BEATS = {
  hook: 42,
  stat: 45,
  mechanism: 54,
  punchline: 34,
  rate: 45,
  detail: 51,
  outro: 42,
} as const;

export const TOTAL_FRAMES =
  BEATS.hook + BEATS.stat + BEATS.mechanism + BEATS.punchline +
  BEATS.rate + BEATS.detail + BEATS.outro;

export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;
