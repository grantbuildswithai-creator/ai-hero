# AGENTS.md

The main instructions for any AI agent working in this repo (Claude, Codex, Gemini,
Cursor, or any other). The repo is **agent-agnostic**: put every project rule here,
not in a file that only one tool reads.

## What this project is
**AI hero**: a non-technical builder learning to run software and IT projects with AI agents,
using Matt Pocock's AI Hero material. **The lessons are written for the owner** and published as a
public website (GitHub Pages) for easy reading. The owner's agent-neutral house standards live in
[`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards). Stay on the
core mission: teach the owner to work better with AI coding agents.

## Files in this repo
| File | Purpose |
|------|---------|
| `AGENTS.md` | This file: project rules and how to work. The one source of truth for agents. |
| `CLAUDE.md` | A short pointer to this file, for Claude Code. Keep project rules out of it. |
| `DESIGN-PLAN.md` | The plan: goal, steps, tools and costs, risks, and what "done" means and how we test it. |
| `HANDOFF.md` | Current status and next steps, so the next session or agent can pick up. |

## Start and end of every session
1. **Start:** read `AGENTS.md`, then `DESIGN-PLAN.md`, then `HANDOFF.md`.
2. **End:** update `HANDOFF.md` with what was done, which agent did it, the date, and what comes next.

## Who the owner is and how to talk to them
- The owner isn't a programmer and is building personal projects while learning software and IT.
- Use plain language, and define each technical term the first time you use it.
- Teach as you go: name the concept, explain it simply, and point out what's worth learning.
- When you finish something, give a short report: what changed, which tools you used, and why.

## How to work
- **Plan before building.** Put the plan in `DESIGN-PLAN.md` and wait for the owner's go-ahead.
  This repo has **no `setup.md`**: `DESIGN-PLAN.md` takes its place.
- Write down what "done" means, and how it will be tested, *before* testing.
- If instructions are unclear, ask. If you need a tool, access, or a manual step from the owner,
  say so instead of working around it.
- Once a plan is approved, finish it. When something fails, find out why before retrying.
- Check facts against real sources (files, docs, web) and say what's known vs assumed and
  what's tested vs untested.
- Run commands yourself rather than asking the owner to type them.
- Follow industry and agent-neutral standards wherever one exists. House standards live in
  [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards)
  (`docs/standards/file-naming.md` and `docs/standards/line-endings.md`): file and folder names
  follow `file-naming.md`; line endings are Linux-style (LF) everywhere, set by `.gitattributes`
  (`line-endings.md`).

## Always ask the owner first
- Anything that costs money or creates an account.
- Anything live or public: pushing to GitHub, publishing, posting or sending.
- Deleting anything that can't be recovered.

## Keep private details out (this repo is PUBLIC)
`github.com/grantbuildswithai-creator/ai-hero` is public, and its history is too. Never commit:
- secrets (API keys, tokens, passwords) or email addresses;
- names of the owner's private repos, machine or server details, IP addresses, or anything about
  family members;
- the owner's repo inventory or cleanup notes. Those live in the owner's **private** cleanup repo
  (ask the owner for it).
Commits use the brand account's GitHub "noreply" email (set in this repo's local git config).

## Decisions log
- **2026-12-08:** The repo is agent-agnostic. `AGENTS.md` is the source of truth, and
  `CLAUDE.md` only points to it.
- **2026-12-08:** No `setup.md` in this repo. `DESIGN-PLAN.md` holds the plan, and `HANDOFF.md`
  holds the status.
- **2026-12-08:** Plan in `DESIGN-PLAN.md` approved. The crash course purchase is on hold.
- **2026-12-08:** Moved to the brand account as a **public** repo with a GitHub Pages website.
  Private details were moved to a private repo before the first push.
- **2026-12-08:** This repo is also a **teaching workspace**, using the layout of Matt Pocock's
  `/teach` skill. Learning state lives in `MISSION.md`, `RESOURCES.md`, `NOTES.md`, `lessons/`,
  `reference/` and `learning-records/`. Read `NOTES.md` before teaching.
- **2026-12-08:** File-naming standard adopted (`docs/standards/file-naming.md`): root project docs
  UPPERCASE, everything else lowercase-kebab-case. `design-plan.md` and `handoff.md` were renamed
  to `DESIGN-PLAN.md` and `HANDOFF.md`. The owner wants industry and agent-neutral standards wherever possible.
- **2026-12-08:** Muse (Meta) reads `AGENTS.md` (confirmed by the owner).
- **2026-12-08:** Line-endings standard adopted (`docs/standards/line-endings.md`): LF everywhere via
  `.gitattributes`, because the owner works cross-platform. Owner: "work under general conventions".
- **2026-12-08:** Planning levels: one big plan per project (`DESIGN-PLAN.md`) plus a smaller spec for
  each big chunk (grill → spec → tickets). Specs are separate files in `docs/specs/`, linked from
  `DESIGN-PLAN.md`.
- **2026-12-08:** The owner stopped a second course they were taking (a self-published Claude Code
  book) after a fact-check against Anthropic's official docs found it out of date and unreliable.
  This is now the owner's main course. Tool how-tos come from official docs.
- **2026-12-13:** Confirmed `MISSION.md` out-of-scope items, updated `DESIGN-PLAN.md` to point Phases 2,
  4 and 5 to `grantindo74-arch/agent-standards`, and moved `docs/standards/` (`file-naming.md`,
  `line-endings.md`) into `agent-standards`.
