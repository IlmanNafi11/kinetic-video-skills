# Agent compatibility

This skill follows the open Agent Skills standard (agentskills.io): a
folder whose name equals the `name` in its `SKILL.md` frontmatter, with
`SKILL.md` as the entry point and detail in `references/`, `scripts/`
and `template/`, loaded progressively (name + description first, full
instructions on demand, references only when a step needs them). Any
agent that implements the standard can use it unchanged.

## Frontmatter contract

- `name`: `kinetic-poster-video`, lowercase with hyphens, identical to
  the folder name. Renaming one without the other breaks discovery.
- `description`: under 1024 characters, states what the skill does AND
  when to use it, with trigger terms (kinetic typography, motion poster,
  explainer short, product teaser). Agents route on this text; vague
  descriptions mean the skill never fires.
- `version`: semver; bump it on every published change so installs can
  detect updates.
- Hermes extensions live under `metadata.hermes` (tags, category,
  required toolsets). Other agents ignore unknown frontmatter fields,
  so these are safe to keep in the shared file.

## Install

Claude Code, Codex, Cursor and other Agent Skills compatible agents:

```bash
npx skills add IlmanNafi11/kinetic-video-skills
```

Hermes:

```bash
hermes skills tap add IlmanNafi11/kinetic-video-skills
hermes skills install IlmanNafi11/kinetic-video-skills/skills/kinetic-poster-video
```

## Portability rules

- The skill is host-agnostic: no absolute paths, no machine names, no
  per-machine state. Paths inside instructions are relative to the
  skill folder or the project folder the agent creates.
- Runtime requirements are declared in `SKILL.md` (Node 20+, npm,
  ffmpeg) and checked by `scripts/check_setup.sh`; nothing else about
  the host is assumed.
