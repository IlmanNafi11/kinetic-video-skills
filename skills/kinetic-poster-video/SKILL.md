---
name: kinetic-poster-video
description: "Makes short vertical \"kinetic poster\" videos with Remotion: photorealistic hero imagery composited with code-drawn diagrams and typography, rendered to MP4. One surprising fact per scene, giant condensed typography, a dark technical HUD frame, one accent colour for data and one for mechanism, hard cuts every ~1.5 seconds, no voice-over needed. Works for any theme: animals, history, science, academic explainers, products, sports, true crime. Use for \"make a video like this reference\", \"kinetic typography short\", \"fact video for TikTok/Reels/Shorts\", \"motion poster video\", or turning 4-7 facts about any subject into a 8-15 second vertical video."
version: 3.3.0
license: MIT
metadata:
  hermes:
    tags: [video, remotion, kinetic-typography, motion-design, explainer]
    category: creative
    requires_toolsets: [terminal]
---

# Kinetic poster video

A video made this way is a **sequence of animated posters**, one poster per fact, wrapped in one constant technical frame. Frames are composed in React + SVG in Remotion around a photorealistic hero image, then rendered by a headless browser. Results are deterministic and cheap to revise.

The core is storytelling logic, not surface devices: introduce the subject, tour its anatomy or parts in order, explain each part with the visual device that actually explains it, and close on the metaphor the evidence earned. History, academic, product and science subjects all fit, as long as the arc is designed for the subject.

**The swap test:** if a scene could move into a video about a different subject with only the words changed, the scene is wrong. Two videos made with this skill share a frame, a type system and a motion language, and almost nothing else. Devices are vocabulary chosen per fact (draw-on path only for a real route or force, rings only for radiation/impact, vertical type only for an earned two-word reversal); the menu with use/forbidden rules is in `references/concept-and-structure.md`.

Motion quality is a system, not taste: easing tokens, scale-by-size slams, single-overshoot springs, Echo motion blur and a slow-motion strip review are specified in `references/motion-craft.md` and implemented in `template/src/lib.ts`. Follow them exactly; do not improvise curves per scene.

The skill follows the open Agent Skills standard and installs unchanged into Claude Code, Hermes, Codex and other compatible agents; see `references/compatibility.md`.

## The formula

```
HOOK (identity + the tour's promise) -> chapters chosen for THIS subject
(parts tour, mechanism, force, rate, detail...) -> OUTRO (earned metaphor)
```

Only the hook and outro are fixed. The middle chapters come from the subject's arc (animal anatomy, machine parts, building systems, record technique...); arc patterns per subject type are in `references/concept-and-structure.md`. 5-7 chapters, 1.2-1.8 s each, total 8-15 s, hard cuts only. Read that reference before writing any script.

## Non-negotiable style rules

1. **One idea per scene, advancing the story.** Never two facts in one poster, and never a chapter that exists only because another video had one.
2. **The number is bigger than its explanation.** Stat first, label small underneath, letter-spaced caps.
3. **One accent colour per function.** Red (or the theme accent) means data and impact only. Gold means the internal mechanism only. No decorative colours.
4. **The HUD frame never changes.** Grid, corner brackets, crosshair marks, edge microtext and status bars are identical in every scene; they are what makes different imagery feel like one series. See `references/style-system.md`.
5. **Type is architecture.** Headlines are heavy condensed caps, tight tracking, large enough to bleed off the frame edges. Subject imagery passes in front of some letters and behind others.
6. **The hero looks like the subject.** Coloured, detailed, correctly proportioned, carrying the subject's colour identity (a Red Bull car is navy/red/yellow). A flat white silhouette is a diagram, never a hero. See `references/assets.md`.
7. **Every device is justified.** Each scene's script row states "device X because it explains Y", and passes the swap test. Decorative gold lines, rings and vertical type are defects.
8. **Mute-friendly.** All information is typographic. Audio is a music/SFX bed only, hits synced to impacts. See `references/audio.md`.
9. **Nothing fake that looks like evidence.** Cutouts and illustrations are fine; never present an AI or stock image as proof of a real event. Microtext is texture, keep it abstract (codes, numbers), never fake quotes or fake documents.

## Tools

| File | What it does |
| --- | --- |
| `template/` | Runnable Remotion project: the HUD frame, all 7 scene components, and a complete worked example on a non-animal theme (the Eiffel Tower) |
| `template/src/components/` | `HudFrame`, `KineticTitle`, `StatSlam`, `PartTour`, `ForceArrows`, `DrawOnDiagram`, `VerticalPunchline`, `RateScene`, `MacroCallout`, `OutroCard` — a device library, chosen per fact, not a fixed sequence |
| `scripts/check_setup.sh` | Checks Node 20+, npm, ffmpeg and disk space; says what to install |
| `scripts/new_project.sh <name>` | Copies `template/` into a fresh project folder |
| `scripts/render_stills.sh <project>` | Renders one still per scene for self-review |
| `scripts/render_strip.sh <project> <frame>` | Renders 12 consecutive frames as a strip: the slow-motion review for slams, draws and cuts |
| `scripts/render_video.sh <project>` | Renders the final MP4 (720x1280 draft, 1080x1920 final) |

Needs Node 20+, npm, and ffmpeg. First render downloads a headless Chromium (~170 MB). Rendering is CPU-bound: a 10 s video at 720x1280 takes roughly 2-5 minutes on a modest VM.

## Workflow

Stop for the user's approval at the two gates (marked **Gate**).

1. **Story arc.** Write the arc for this subject in one sentence and choose the chapters (see the arc table in `references/concept-and-structure.md`). Decide the outro metaphor the chapters must earn.
2. **Facts.** Research the subject. Collect candidate facts per chapter; each must be one verifiable number or claim plus the part/mechanism behind it. Keep source notes next to the script. Discard facts you cannot source, and facts that do not advance the arc.
3. **Script table.** Write `script.md`: one row per chapter (story beat, big text, label, visual device + one-line justification, accent used), plus the subject's colour palette. Run the swap test on every row. **Gate:** the user approves the arc and script table, including the facts.
4. **Assets.** Produce the hero image (generate photorealistic on a dark background, AI-matting cutout, despill, edge verification) plus chapter-specific diagrams/crops, following `references/assets.md`. Reuse the same hero across chapters so the subject never appears to change mid-tour.
5. **Scene code.** Copy the template, replace the example content, and compose each chapter from the component library (`PartTour`, `ForceArrows`, `DrawOnDiagram`, `StatSlam`, `MacroCallout`, ...) choosing devices per the justification, not per habit. Type scale, palette and motion parameters come from the references.
6. **Stills review.** Run `scripts/render_stills.sh` and look at every still. Fix against `references/qa-checklist.md`. **Gate:** show the user the hook and outro stills.
7. **Strip review.** Run `scripts/render_strip.sh` around each slam, the draw-on and the fastest scene; step through the frames and fix what slow motion exposes (double bounce, mid-path stall, ghosts on slow frames). Rules in `references/motion-craft.md`.
8. **Draft render.** Render at 720x1280 without audio; check pacing (no scene may feel empty before 1.2 s or crowded after 1.8 s).
9. **Audio.** Add a loud electronic/cinematic bed plus impact SFX on the stat slams and contact points; master near -14 LUFS. Optional but recommended; the video must still work muted.
10. **Final render.** 1080x1920, 30 fps. Deliver the MP4 plus `script.md` and the source notes.

## Self-review, every time

Look at the stills before claiming anything works. Known failure modes are listed in `references/qa-checklist.md`; the recurring ones:

- Accent colour used decoratively somewhere, which breaks the one-colour-per-function rule.
- Two facts crammed into one scene because the script had leftovers.
- Hero asset swapped between scenes (different photo/illustration of the "same" subject).
- Microtext that reads as real words or fake data when paused. Keep it abstract.
- Label text under ~3% of frame height: unreadable on a phone.
- A scene animated with fades. This format uses slams, draws, bursts and hard cuts, not dissolves.
- Isotropic `blur()` used as motion blur. Fast subjects take Echo ghost copies along their path, never a blur filter.
- A slam that bounces twice, or a headline entering from below 0.85 scale. Both read as cheap; the values are in `references/motion-craft.md`.
- **Template drift**: chapters copied from another video (same vertical punchline, same rings, same gold line) with only the words changed. Run the swap test; redesign any scene that passes into another subject unchanged.
- **Silhouette hero**: a flat white/black subject with no colour identity or internal detail. The viewer must recognise the subject and its colours in the hook frame.
- **Unjustified device**: a draw-on path that traces no real route, rings around nothing radiating, vertical type with no reversal, or a radial firework burst with no impact to mark. Name what the device explains or remove it. Bursts are opt-in in the components; never enable them by default.

## Worked example

`template/src/examples/eiffel/` is a complete 7-scene script and composition about the Eiffel Tower (history/engineering theme): hook "EIFFEL TOWER", stat "330 M", wind-design draw-on diagram, vertical punchline "IT GROWS", rate scene "2,500,000 RIVETS", macro callout on the lattice, outro "IRON LADY". Its `script.md` shows the fact-sourcing format to copy, and its hero is the photorealistic cutout at `template/public/eiffel.png`, produced per `references/assets.md`.
