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

- `SKILL.md` — the skill itself: formula, rules, workflow, quality gates.
- `references/` — concept and structure, style system, typography, animation
  and transitions, motion craft (easing tokens, springs, Echo blur, strip
  review), assets, audio, QA checklist, agent compatibility.
- `template/` — a runnable Remotion project with the HUD frame, the scene
  component library (`KineticTitle`, `StatSlam`, `PartTour`, `ForceArrows`,
  `DrawOnDiagram`, `VerticalPunchline`, `RateScene`, `MacroCallout`,
  `OutroCard`) and a complete worked example (the Eiffel Tower).
- `scripts/` — setup check, project scaffolding, stills, frame strips and
  video rendering.

## Quick start

```bash
bash scripts/check_setup.sh
bash scripts/new_project.sh my-video
cd my-video && npm install
bash ../scripts/render_stills.sh .   # one still per scene, review them
bash ../scripts/render_strip.sh . 0  # slow-motion strip of the hook slam
bash ../scripts/render_video.sh .    # draft MP4, 720x1280
bash ../scripts/render_video.sh . final  # 1080x1920
```

## Install as an agent skill

The skill follows the open Agent Skills standard (agentskills.io): folder
name equals the frontmatter `name`, detail loads progressively from
`references/`. It installs unchanged into Claude Code, Hermes, Codex and
other compatible agents; per-agent paths and the frontmatter contract are
in `references/compatibility.md`. Short version: copy this folder into the
agent's skills directory (e.g. `~/.claude/skills/kinetic-poster-video`,
`~/.hermes/skills/kinetic-poster-video`) or use `npx skills add <owner>/<repo>`
where supported.

## Version

3.3.0

## Notes

- Rendering is CPU-bound: ~2-5 minutes for a 10 s draft on a modest VM.
  The first render downloads a headless Chromium (~170 MB).
- Fonts (Anton, Archivo, Playfair Display) are **vendored** in
  `template/public/fonts/` and loaded locally. Do not switch to a CDN font
  loader; remote fetches can time out and render machines may be offline.
- Remotion has its own licence terms for commercial use; check
  https://www.remotion.dev/license before using rendered output commercially.
