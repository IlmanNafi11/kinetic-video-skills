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

## Install paths by agent

| Agent | Install |
| --- | --- |
| Claude Code | Copy the folder to `~/.claude/skills/kinetic-poster-video/` (personal) or `.claude/skills/` inside a project. Invoke with `/kinetic-poster-video` or let it trigger from the description. |
| Hermes | Copy the folder to `~/.hermes/skills/kinetic-poster-video/`, or `hermes skills install <identifier>` when published to a hub or repo the CLI can resolve. Available as `/kinetic-poster-video` in chat. |
| Codex and other agentskills.io agents | Copy the folder to the agent's skills directory (commonly `~/.codex/skills/` or `.agents/skills/` in a project). |
| skills CLI (vercel-labs/skills) | `npx skills add <owner>/<repo>` from the published repository. |
| Any other LLM agent | Give the agent the folder path and tell it to read `SKILL.md` and follow it. The workflow needs only file access, a terminal, Node 20+ and ffmpeg on the host. |

## Portability rules

- The skill is host-agnostic: no absolute paths, no machine names, no
  per-machine state. Paths inside instructions are relative to the
  skill folder or the project folder the agent creates.
- Runtime requirements are declared in `SKILL.md` (Node 20+, npm,
  ffmpeg) and checked by `scripts/check_setup.sh`; nothing else about
  the host is assumed.
