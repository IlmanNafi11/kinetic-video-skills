# Style system

All values below are the defaults in `template/src/theme.ts`. Change them per series, never per scene.

## Canvas

- Vertical 9:16. Draft 720x1280, final 1080x1920.
- Frame rate 30 fps. Duration 8-15 s.
- Safe area: keep labels and callouts at least 6% from every edge; headlines may bleed off edges on purpose.

## Palette

| Role | Value (default series) | Rule |
| --- | --- | --- |
| Background | blue-charcoal `#141A1C` to `#1A2022`, subtle vignette and grain | Same in every scene |
| Primary text | off-white `#F2F3F4` | Headlines, hero labels |
| Secondary text | grey `#8A9296` | Second word of split headlines, microtext |
| Accent A: DATA | signal red `#D21F3C` | Numbers, impact marks, highlight rings. Data and contact points only |
| Accent B: MECHANISM | gold `#D9A441` with soft glow | The one internal path/diagram per video, in the MECHANISM scene |

A series may re-skin Accent A (e.g. acid yellow for tech, cyan for ocean topics) but the two-accent discipline and the dark ground stay. Never use Accent A as decoration, never use Accent B outside the mechanism.

## The HUD frame (constant in all scenes)

Draw once in `HudFrame`, reuse everywhere:

- Thin panel grid: vertical divisions and one horizontal rule, stroke `rgba(255,255,255,0.07)`, suggesting an empty layout/blueprint.
- Corner focus brackets at the frame edges, off-white at 60% opacity.
- Crosshair `+` marks at 2-4 fixed positions.
- Edge microtext: a fake readout code top centre (e.g. `11/401.1705`), rotated labels along the left edge, small red/white status bars at the top corners. Microtext is abstract texture: digits, slashes, unit-like fragments. It must not form real sentences or fake quotations.
- Faint diagonal hatch block in one lower corner.
- Optional faint oversized blob/watermark shape behind the subject at 4-6% opacity for depth.

## Imagery mix

Four material types rotate across scenes, unified by the frame and palette:

1. **Hero cutout**: photorealistic subject image with background removed (see `assets.md`). Used in HOOK, PUNCHLINE, OUTRO. Same asset every time.
2. **Diagram/illustration**: engraving-style or line-art rendering of the mechanism, drawn as SVG in code so the gold path can animate over it.
3. **Macro detail**: an extreme crop of the hero asset or a dedicated close-up for the DETAIL scene.
4. **Pure vector graphics**: arcs, rings, bursts, brackets. These carry the motion in STAT and RATE scenes.

Grade all photographic assets toward the palette: desaturate ~20%, deepen blacks, slight cool shift. A bright colourful photo pasted on the dark ground breaks the series look.

## Depth rule

Three layers, back to front: HUD grid and watermark, headline type, hero asset. In the HOOK the asset must overlap the headline (in front of some letters) so the type reads as architecture, not as a caption.
