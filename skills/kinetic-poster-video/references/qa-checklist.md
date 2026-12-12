# QA checklist

Render one still per scene (`scripts/render_stills.sh`) and check every item. Do not report success from the render exit code; look at the stills.

## Per still

- [ ] Exactly one fact, one number/claim, one label.
- [ ] The biggest element is the stat or the title, not the asset and not the HUD.
- [ ] Accent A appears only on data and contact points. Accent B (gold) appears only where a real path/mechanism is traced.
- [ ] Headline letters are not accidentally clipped by the safe area (intentional edge bleed is fine, mid-word accidental cuts are not).
- [ ] Label text is at least ~3% of frame height; microtext is abstract (no real words, no fake quotes).
- [ ] The hero asset is the same asset as in every other scene.
- [ ] The hero is recognisable as the subject and carries its colours and internal detail. A flat silhouette fails.
- [ ] Background matches the series palette (sample it: near `#141A1C`-`#1A2022` for the default series).
- [ ] No leftover placeholder text from the template example.

## Story and devices

- [ ] The arc is designed for this subject; chapters are not another video's chapters with new words.
- [ ] Every scene passes the swap test: it would not work unchanged in another subject's video.
- [ ] Every device is justified in `script.md` ("device X because it explains Y"); no decorative gold line, rings, or vertical type.
- [ ] The hook promises the tour; the outro metaphor is earned by the chapters.
- [ ] Copywriting uses the subject's own vocabulary; no slot-filling punchline that could caption anything.

## Per video

- [ ] First frame already shows subject or title word. No empty intro frame.
- [ ] Every scene between 1.0 s and 2.0 s; total 8-15 s.
- [ ] All cuts are hard cuts. No fades or dissolves anywhere.
- [ ] Entrances finish by 40% of each scene; the last 25% of each scene is near-still for reading.
- [ ] OUTRO frame works as a standalone thumbnail.
- [ ] Facts in the video match `script.md`, and every number in `script.md` has a source note.
- [ ] Credits for any third-party image are in `credits.md`.
- [ ] Muted playback test: watch once with sound off and confirm every fact lands.

## Motion (strip review, see references/motion-craft.md)

Render strips (`scripts/render_strip.sh`) around the hook slam, the stat slam, the draw-on and the rate oscillation. Step through frame by frame:

- [ ] Each slam overshoots exactly ONCE and settles; no second bounce, no 2+ frame dwell between sizes.
- [ ] No entrance starts below 0.85 scale; labels rise ~12px, never fade-only.
- [ ] Draw-on head speed is near-constant (inOut softens only the ends); the end-point pulse fires once.
- [ ] Echo ghosts appear only on the fastest oscillation frames and trail behind the direction of travel; rest frames are perfectly sharp (ghost count zero).
- [ ] The HUD is pixel-identical across every cut; any shift is a layout bug.
- [ ] Glitch window is 4-6 frames; outside it the rate text is clean (no leftover colour fringing).

## Known failure modes (all seen in real renders)

- **Swapped hero**: two different photos of the subject across scenes. Reuse one asset.
- **Decorative red**: accent used on a border or icon "for pop"; demotes the stat colour and flattens hierarchy.
- **Lorem microtext**: placeholder Latin that reads as fake content when paused. Use digit/code fragments instead.
- **Fade habit**: LLM agents default to opacity fades; this format slams, draws and cuts. Search the scene code for `opacity` ramps on entrances and replace them.
- **Label shrinkage**: long labels shrunk to fit instead of shortened. Shorten the words, never the font below the floor.
- **Diagram clutter**: mechanism drawings with fills, shadows and multiple weights. Single-weight line art plus one gold path, nothing else.
- **CDN font timeout**: loading font families from Google Fonts at render time stalls or fails on proxied/offline machines, and loading a full variable family (Archivo ships 57+ variants) blows the 30 s render timeout. Vendor the exact weights you use as local files, as the template does.
- **Double bounce**: a spring with low damping oscillates and the title looks like jelly. The template spring (damping 17, stiffness 210) overshoots once; do not retune it per scene.
- **Blur as motion**: an isotropic `blur()` on a fast subject reads as dirt. Use Echo ghost copies along the velocity vector (`motion-craft.md`).
- **Ghost at rest**: echo copies left visible on slow frames soften the subject. Gate ghosts on velocity, as `RateScene` does.
- **Template drift**: the same chapters and devices in every video (vertical punchline, rings, gold line) regardless of subject. The swap test catches it; the story arc must choose devices per fact.
- **Silhouette hero**: flat white/black subject, no colour identity, no internal detail, wrong proportions. Recognisability in the hook frame is the test.
- **Decorative mechanism**: a draw-on path or rings that explain nothing. If you cannot name the route or radiation, remove the device.
- **Decorative burst**: radial firework lines in a stat or outro scene with no impact to mark. Bursts are opt-in in the components; leave them off unless the fact is an impact.
