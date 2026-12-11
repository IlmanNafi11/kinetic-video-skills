# Animation and transitions

Everything is frame-driven and deterministic: all motion derives from the current frame number (`useCurrentFrame()`), never from wall-clock time or CSS animations. This is what makes an LLM-written scene render identically on any machine.

The format renders at **30 fps**: at equal scene durations the per-frame step is 20% smaller than 24 fps and every fast move reads smoother. All easing curves, springs and blur technique are specified in `motion-craft.md`; the tokens live in `template/src/lib.ts`. This file is the per-scene recipe table.

## Motion vocabulary (the only moves in this format)

| Move | Where | Recipe |
| --- | --- | --- |
| Scale slam | HOOK title, OUTRO | Scale from 0.88 (titles) on the `snap` curve over 9 frames; lines stagger 3 frames. Never from below 0.85 |
| Spring slam | STAT number, OUTRO words | Remotion `spring` damping 17 / stiffness 210 / mass 0.9 from 0.90: ONE overshoot, then settle |
| Impact flash | HOOK, STAT | Full-frame ink overlay, 0.22 opacity on the settle frame, gone 3 frames later |
| Slide-in with crop | Hero asset, vertical punchline | Translate 60–170px over 14 frames on `outBig`; columns stagger 3 frames |
| Draw-on stroke | MECHANISM gold path | SVG path `pathLength={100}`, dashoffset 100 → 0 across frames 8–46 on `inOut`; glow underlay beneath; end-point pulse on completion |
| Impact burst | STAT, OUTRO | 12–18 radial lines from the contact point, out over 7 frames on `out`, faded by frame 22; outro lines stagger 0.6 frames each |
| Expanding rings | RATE | 3 concentric circles from the contact point, staggered 6–8 frames, radius on `out`, opacity falling with radius |
| Echo motion blur | RATE subject | Ghost copies of the subject along its velocity vector, `plus-lighter`, opacities summing to solid; NO `blur()` filter. See `motion-craft.md` |
| RGB-split glitch | RATE text | 5 frames: red copy at −4px, pale-blue copy at +4px, whole line jitter ±3px alternating |
| Push-in | DETAIL | Whole scene scales 1.0 → 1.07 across the scene on `inOut` (the only camera move) |
| Draw-on callouts | DETAIL | Leader lines draw toward their labels over 10 frames on `out`, staggered 6 frames; labels fade after their line |
| Peek | PUNCHLINE | Asset translates so its key part emerges between the two vertical words |

## Transitions

- **Hard cuts between all scenes.** No crossfades, no wipes, no zoom transitions.
- The only continuity devices are the constant HUD frame, the palette, and the impact flash inside scenes.
- Cut on the music's beat grid when audio is present: choose scene lengths in whole beats at the track's BPM.

## Timing inside a scene (45 frames at 30 fps ≈ 1.5 s)

- Frames 0–14: entrance moves complete (slams settle by frame 10–12).
- Frames 8–38: the scene's signature motion (draw-on, rings, echo oscillation).
- Final ~8 frames: hold, nearly still. The viewer reads the label in this window, so nothing large may move at the end.

## Implementation notes (Remotion)

- One `<Sequence>` per scene, `from` and `durationInFrames` from a single `BEATS` table in `theme.ts`, so retiming is a one-line change.
- Keep every animated value a pure function of `useCurrentFrame()` inside the scene component (sequence-local frame).
- SVG paths for diagrams: author them by hand with simple `M/L/C` commands; set `pathLength={100}` so draw-on math is resolution-independent.
- The gold path's glow is a pre-blurred duplicate path, not a live filter chain; at 1080p live filters are the main render cost.
- Never use `useEffect`, timers, or random without a fixed seed. Same input, same frames, every render.
- Verify motion with a frame strip (`scripts/render_strip.sh`) before rendering video; speed hides flaws.
