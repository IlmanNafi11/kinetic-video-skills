# Motion craft

Why the template's motion feels smooth instead of stepped, and the exact
values behind it. Distilled from production motion practice (the GSAP
easing vocabulary, the better-motion value discipline, and the Echo
motion-blur technique from flat isometric motion work), translated into
Remotion's frame-based model. The tokens live in `template/src/lib.ts`;
this file is the reasoning and the rules.

## Easing tokens: one curve per job

| Token | Curve (cubic-bezier) | GSAP name | Use for |
| --- | --- | --- | --- |
| `snap` | (0.23, 1, 0.32, 1) | power4.out | Slam settle: titles, stats |
| `outBig` | (0.165, 0.84, 0.44, 1) | power3.out | Large elements entering: assets, columns |
| `out` | (0.215, 0.61, 0.355, 1) | power2.out | Labels, rings, small elements |
| `inOut` | (0.445, 0.05, 0.55, 0.95) | sine.inOut | Draw-on paths, push-in camera |
| `in` | (0.55, 0.055, 0.675, 0.19) | power2.in | Falls and exits only |

Rules:

- Enters ease OUT (fast start, soft landing). Continuous or two-way moves
  ease inOut. Nothing in this format eases in except an exit.
- Never animate with a curve you invented inside a scene. If a move has no
  token, it is probably the wrong move.
- Springs are for elements with physical weight (the stat slam, the outro
  settle). The template's spring is tuned for ONE overshoot: damping 17,
  stiffness 210, mass 0.9 at 30 fps. A spring that oscillates twice reads
  as a toy. Colour and opacity never take a spring; nobody can see it.

## Scale follows size

The bigger the element, the closer its entrance scale starts to 1:

| Element | Slam start scale |
| --- | --- |
| Scene title (150px+) | 0.88 |
| Giant stat | 0.90 (spring from) |
| Card-size element | 0.96 |
| Small element | 0.92 |

A 150px headline scaling from 0.6 sweeps the whole screen and looks
cheap; from 0.88 it lands like a stamp. Travel distances follow the same
logic: labels rise 12px, assets slide 60–170px, nothing travels the full
frame height except the vertical punchline columns (which are the scene).

## Timing at 30 fps

The format runs at 30 fps, not 24: at equal durations the per-frame step
is 20% smaller and slams, draws and oscillations read smoother. Scene
lengths live in `theme.ts` (BEATS). Within a scene:

- Stagger staged entrances by 3 frames (0.1s): title line 2 behind line 1,
  punchline column B behind column A, callouts 6 frames apart.
- Labels land 10–14 frames in, after the headline has settled.
- Exits and fades run SHORTER than entrances (a 10-frame fade-out against
  a 14-frame entrance). In this format most scenes simply hard-cut; the
  rule applies to elements leaving inside a scene.
- Impact flash: 2 frames at 0.22 opacity on the settle frame of a slam.
  It sells the hit; longer reads as a rendering bug.

## Echo motion blur (never blur())

A CSS/SVG `blur()` smears isotropically and ignores the motion path; on
the RATE scene's oscillation it reads as dirt, not speed. The correct
technique is Echo: draw the moving subject as ghost copies sampled along
its own trajectory, blended `plus-lighter`, with per-copy opacities that
sum to the solid value (so the subject stays solid while streaking).

Implementation in `RateScene.tsx`: the main copy at full opacity plus up
to two ghosts offset by −0.55× and −1.1× the per-frame velocity, at 0.40
and 0.28 opacity, shown only while |velocity| > 1.2 px/frame. At rest and
at the oscillation's extremes there are no ghosts at all: slow frames
stay perfectly sharp, which is exactly what a real shutter does.

Apply the same pattern to any fast rigid subject. Never echo static
geometry, text that must be read, or the HUD frame.

## Slow-motion review (the strip)

Speed hides flaws. Before any video render, render a frame strip around
each fast moment with `scripts/render_strip.sh <project> <start-frame>`:
12 consecutive frames side by side. Step through and check:

- The slam overshoots ONCE and settles; no second bounce, no frame where
  the title sits between sizes for more than 2 frames.
- The draw-on head moves at near-constant speed (sine.inOut softens both
  ends; a visible stall mid-path means the easing is wrong).
- Echo ghosts appear only on the fastest frames of the oscillation and
  trail BEHIND the direction of travel.
- The cut frames themselves: last frame of scene N and first frame of
  scene N+1 share the HUD exactly; any HUD shift is a layout bug.

Fix what the strip shows, re-render the strip, then render the video.
