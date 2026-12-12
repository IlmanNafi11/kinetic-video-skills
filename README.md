# Kinetic Poster Video (agent skill)

An agent skill that teaches an AI agent to produce short vertical
**kinetic poster videos**: a subject introduced, its anatomy or parts toured
in order, each fact carried by giant condensed typography inside a dark
technical HUD frame, hard cuts every ~1.5 seconds, no voice-over required.
Animals, history, academic explainers, science, products and sports all fit;
the story arc and visual devices are chosen per subject.

Hero subjects are photorealistic images, generated and cut out with AI
matting, composited with code-drawn diagrams and typography. Frames render
to MP4 with [Remotion](https://www.remotion.dev).

## Layout

- `skills/kinetic-poster-video/SKILL.md` — the skill itself: formula, rules, workflow, quality gates.
- `skills/kinetic-poster-video/references/` — concept and structure, style system, typography, animation
  and transitions, motion craft (easing tokens, springs, Echo blur, strip
  review), assets, audio, QA checklist, agent compatibility.
- `skills/kinetic-poster-video/template/` — a runnable Remotion project with the HUD frame, the scene
  component library (`KineticTitle`, `StatSlam`, `PartTour`, `ForceArrows`,
  `DrawOnDiagram`, `VerticalPunchline`, `RateScene`, `MacroCallout`,
  `OutroCard`) and a complete worked example (the Eiffel Tower).
- `skills/kinetic-poster-video/scripts/` — setup check, project scaffolding, stills, frame strips and
  video rendering.

## Quick start

```bash
bash skills/kinetic-poster-video/scripts/check_setup.sh
bash skills/kinetic-poster-video/scripts/new_project.sh my-video
cd my-video && npm install
bash ../skills/kinetic-poster-video/scripts/render_stills.sh .   # one still per scene, review them
bash ../skills/kinetic-poster-video/scripts/render_strip.sh . 0  # slow-motion strip of the hook slam
bash ../skills/kinetic-poster-video/scripts/render_video.sh .    # draft MP4, 720x1280
bash ../skills/kinetic-poster-video/scripts/render_video.sh . final  # 1080x1920
```

## Install as an agent skill

The skill follows the open Agent Skills standard (agentskills.io) and lives
at `skills/kinetic-poster-video/` in this repository.

Claude Code, Codex, Cursor and other Agent Skills compatible agents:

```bash
npx skills add IlmanNafi11/kinetic-video-skills
```

Hermes:

```bash
hermes skills tap add IlmanNafi11/kinetic-video-skills
hermes skills install IlmanNafi11/kinetic-video-skills/skills/kinetic-poster-video
```

## Version

3.3.0

## Notes

- Rendering is CPU-bound: ~2-5 minutes for a 10 s draft on a modest VM.
  The first render downloads a headless Chromium (~170 MB).
- Fonts (Anton, Archivo, Playfair Display) are **vendored** in
  `skills/kinetic-poster-video/template/public/fonts/` and loaded locally. Do not switch to a CDN font
  loader; remote fetches can time out and render machines may be offline.
- Remotion has its own licence terms for commercial use; check
  https://www.remotion.dev/license before using rendered output commercially.
