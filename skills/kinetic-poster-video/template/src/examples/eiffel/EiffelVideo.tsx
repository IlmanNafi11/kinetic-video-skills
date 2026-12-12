import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { BEATS, COLORS, headlineFont, labelFont, serifFont } from "../../theme";
import { HudFrame } from "../../components/HudFrame";
import { KineticTitle, OutroCard } from "../../components/KineticTitle";
import { StatSlam } from "../../components/StatSlam";
import { DrawOnDiagram } from "../../components/DrawOnDiagram";
import { VerticalPunchline } from "../../components/VerticalPunchline";
import { RateScene } from "../../components/RateScene";
import { MacroCallout } from "../../components/MacroCallout";
import { EiffelOutline } from "./EiffelTower";

// Hero: photorealistic cutout (public/eiffel.png), generated on a dark
// background and AI-matted per references/assets.md. The line outline
// remains only as the mechanism diagram.
const TowerHero: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <Img src={staticFile("eiffel.png")} style={{ position: "absolute", ...style }} />
);

const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: COLORS.bg }}>
    {children}
    <HudFrame />
  </AbsoluteFill>
);

const towerHero: React.CSSProperties = {
  position: "absolute",
  right: -24,
  top: "10%",
  height: "80%",
};

const MechanismArt: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 185, top: 300, width: 350 }}>
      <EiffelOutline style={{ width: 350, height: 700 }} />
    </div>
    <svg viewBox="0 0 720 1280" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <path id="arc" d="M 90,330 A 300,300 0 0 1 630,330" fill="none" />
      </defs>
      <text fontSize={46} fill={COLORS.ink}>
        <textPath href="#arc" startOffset="50%" textAnchor="middle">
          <tspan fontFamily={headlineFont}>SHAPED </tspan>
          <tspan fontFamily={serifFont} fontStyle="italic" fontSize={42}>by the Wind</tspan>
        </textPath>
      </text>
    </svg>
  </>
);

// Gold path tracing the tower's left profile (tower placed at
// left 185, top 300, scale 0.875: base foot x=241, spire x=360, base y=993).
const GOLD_PROFILE =
  "M 241,993 C 262,880 275,790 290,725 C 305,640 312,575 320,525 C 332,450 345,390 355,355 C 358,330 359,315 360,302";

export const EiffelVideo: React.FC = () => {
  let at = 0;
  const seq = (dur: number, el: React.ReactNode) => {
    const from = at;
    at += dur;
    return (
      <Sequence key={from} from={from} durationInFrames={dur}>
        <Scene>{el}</Scene>
      </Sequence>
    );
  };

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {seq(
        BEATS.hook,
        <KineticTitle lines={["EIFFEL", "TOWER"]} label="PARIS, 1889">
          <TowerHero style={towerHero} />
        </KineticTitle>
      )}
      {seq(
        BEATS.stat,
        <StatSlam value="330" unit="M" label="TALLEST ON EARTH FOR 41 YEARS">
          <TowerHero style={{ right: 30, top: "6%", height: "62%" }} />
        </StatSlam>
      )}
      {seq(
        BEATS.mechanism,
        <DrawOnDiagram goldPath={GOLD_PROFILE} endPoint={{ x: 360, y: 302 }}>
          <MechanismArt />
        </DrawOnDiagram>
      )}
      {seq(
        BEATS.punchline,
        <>
          <VerticalPunchline wordA="IT" wordB="GROWS">
            <TowerHero style={{ left: "8%", top: "4%", height: "92%" }} />
          </VerticalPunchline>
          <div
            style={{
              position: "absolute",
              bottom: "8%",
              left: 40,
              fontFamily: labelFont,
              fontSize: 19,
              letterSpacing: 5,
              color: COLORS.ink,
            }}
          >
            15 CM TALLER EVERY SUMMER
            <div style={{ width: 54, height: 5, background: COLORS.data, marginTop: 10 }} />
          </div>
        </>
      )}
      {seq(
        BEATS.rate,
        <RateScene topLine="2,500,000" bottomLine="2,500,000" subLine="RIVETS" centerAt={{ x: 360, y: 640 }}>
          <TowerHero style={{ left: "31%", top: "27%", height: "46%" }} />
        </RateScene>
      )}
      {seq(
        BEATS.detail,
        <MacroCallout
          caption="18,038 PIECES"
          captionSub="One puzzle of iron"
          ringAt={{ x: 380, y: 520, r: 66 }}
          callouts={[
            { x: 380, y: 520, label: "EVERY PART NUMBERED BEFORE IT LEFT THE FACTORY", side: "left" },
            { x: 330, y: 840, label: "ASSEMBLED ON SITE IN 2 YEARS, 2 MONTHS, 5 DAYS", side: "left" },
          ]}
        >
          {/* Macro crop as a dark texture backdrop so type stays readable */}
          <TowerHero style={{ right: "-20%", top: "-30%", height: "170%", filter: "brightness(0.5)" }} />
        </MacroCallout>
      )}
      {seq(
        BEATS.outro,
        <OutroCard top="PARIS'S" bottom="IRON LADY">
          <TowerHero style={{ left: "30%", top: "24%", height: "52%" }} />
        </OutroCard>
      )}
    </AbsoluteFill>
  );
};
