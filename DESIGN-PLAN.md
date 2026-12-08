# Design plan: AI hero

Status: **APPROVED 2026-12-08.** Phase 1 in progress.
Keep this one file up to date. Get the owner's approval before building anything new.

## Goal
Use Matt Pocock's AI Hero material to become a non-technical builder who can **start, finish
and maintain personal software and IT projects in a professional, competent way**, with the
same routine on every project, machine and AI agent.

**The course is for the owner.** The public website is just a convenient place to read it. A
version for friends may come later, as a separate rewrite (owner's decision, 2026-12-08).

The three problems to fix:
1. **No standard way to start and run projects** across agents (Claude Code, Antigravity,
   Codex, Muse), two GitHub accounts and several machines (laptops, desktops, cloud servers).
2. **Drift** in GitHub repos: inconsistent files, branches, accounts, and unbacked-up work.
3. **No portable skills**: skills that only one agent can use.

This repo is where the learning happens and where the public course website is published from. The
house standards and portable skills live in [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards).

**Public repo:** nothing private goes here. Repo inventories, machine details and cleanup notes live
in a separate private repo that the owner's agents can reach. (Its name isn't listed here, on purpose.)

---

## Part A: What Matt's material is (researched 2026-12-08)

*Note: the teacher's name is **Matt Pocock**. He also created Total TypeScript.*

| Resource | Cost | Fit | Source |
|---|---|---|---|
| **Skills repo** `mattpocock/skills`: about 30 small SKILL.md workflows (grill-me, to-spec, to-tickets, tdd, handoff, teach, writing-for-agents and others) | Free, MIT licence | **High.** Works with Claude Code, Codex, Copilot, Gemini CLI and others. | github.com/mattpocock/skills |
| **AI Coding Crash Course**: self-paced, about 60 lessons; covers context, grilling, AGENTS.md, skills, specs, tickets and handoffs | **Paid** (price not shown on the page); 30-day refund | **High.** Says it works "even if you've never written software". Not tied to one agent. | aihero.dev/workshops/ai-coding-crash-course |
| Free articles: What is an agent / the context window, plan mode, guide to AGENTS.md, 5 skills I use every day, tracer bullets, AI Coding Dictionary | Free | **High** as background reading | aihero.dev |
| Cohort "Claude Code for Real Engineers" | Paid | Low for now: aimed at working developers | aihero.dev/cohorts |
| GitHub org `ai-hero-dev`: TypeScript exercise repos for the paid courses, plus `ai-hero` (building AI apps) | Free to view; the crash course repo is "all rights reserved" | Low now; useful later for coding exercises | github.com/ai-hero-dev |

**Matt's core ideas, in plain words:**
1. **Grill before you build.** The agent interviews you until the plan has no gaps (`/grill-me`).
2. **Shared language.** Keep a `GLOSSARY.md` of project words, so you and the agent mean the same thing.
3. **Small AGENTS.md.** Only what the agent can't find by itself. Push detail into linked docs
   ("progressive disclosure"). Don't list file paths, because they go stale.
4. **Spec, then tickets.** Turn the plan into a spec, then into small "vertical slice" tickets ("tracer bullets").
5. **Feedback loops.** Tests and checks tell the agent whether its work runs (`/tdd`).
6. **Handoff.** Write the state down at the end, so a fresh agent can pick up (`/handoff`).
7. **Learning workspace.** His `/teach` skill turns a folder into a course: `MISSION.md`,
   `RESOURCES.md`, short HTML lessons, reference sheets and learning records.

Not verified: the crash course price and full lesson list, and whether every skill works the same in Antigravity and Muse.

**Copyright:** lessons here are our own words, linking to Matt's free articles. No paid course content is copied.

---

## Part B: The plan, in phases (one at a time, with approval between)

### Phase 1: Learning workspace (in progress)
- Matt's `/teach` layout: `MISSION.md`, `RESOURCES.md`, `NOTES.md`, `lessons/`, `reference/`, `learning-records/`. **Done.**
- Matt's free skills installed for Claude Code. **Done.** Codex and Antigravity come later (Phase 4).
- Lessons 1 (what an agent sees) and 2 (file names and capitals). **Built.** Lesson 3: the grill → spec → tickets → build → handoff loop.
- Exercise: slim our own `AGENTS.md` using Matt's rules.
- Crash course: on hold (owner's decision, 2026-12-08).

### Phase 1b: Public course website (DONE 2026-12-08, live at https://grantbuildswithai.com/ai-hero/)
- Moved to the brand account as a **public** repo, published with **GitHub Pages** (free hosting
  from a public repo).
- Private details were moved out before the first push; history starts clean; commits use GitHub's noreply email.
- Website files: `index.html` (home), `README.md`, `LICENSE` (CC BY 4.0 for the lessons), `.nojekyll`.

### Phase 2: House standard for projects (moved to `agent-standards`)
As decided on 2026-12-08 (with `docs/standards/` moved on 2026-12-13), the house standard now lives
in [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards), including:
- [File-naming standard](https://github.com/grantindo74-arch/agent-standards/blob/main/docs/standards/file-naming.md)
- [Line-endings standard](https://github.com/grantindo74-arch/agent-standards/blob/main/docs/standards/line-endings.md)

This repo teaches the ideas; after each lesson, 1–2 takeaways go into `agent-standards`'s v0 Idea
Inbox (`DESIGN-PLAN.md`, section 3b). Planning-level decisions made here on 2026-12-08 (big plan per
project in `DESIGN-PLAN.md` plus separate chunk specs in `docs/specs/` when a chunk takes more than
one session) were carried over to `agent-standards`.

### Phase 3: Repo cleanup ("hygiene")
Apply the standard to the owner's existing repos, **one repo at a time, each with the owner's OK**.
Archive rather than delete. Tracked in the owner's **private** cleanup repo, not here.

### Phase 4: Portable skills library (moved to `agent-standards`)
Moved to [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards),
where the pan-agent `SKILL.md` pipeline, skills library, tool-specific adapters, and shared global
rules now live.

### Phase 5: Maintain (tracked in `agent-standards`)
Weekly maintenance routines (such as a `repo-health-check` skill once built) will live in
[`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards).

---

## Tools and costs
| Tool / service | What it's for | Cost |
|---|---|---|
| Matt's skills repo, free articles | Learning material and workflows | Free |
| git, GitHub CLI (`gh`), GitHub Pages | Repos, cleanup, and the course website | Free |
| AI Coding Crash Course | Structured course | Paid, optional, **on hold** |

No new costs or accounts without the owner's OK.

## Risks
- **Copyright:** paid course content stays out of the repo. Links and our own words only.
- **Privacy:** this repo is public. Repo inventories, machine details and personal email stay out
  (see `AGENTS.md`, "Keep private details out").
- **Doing too much at once:** one phase at a time, one repo at a time.
- **Losing work during cleanup:** archive instead of delete, push before anything else, ask before each change.
- **Matt's material is written for developers:** lessons translate it into plain language.

## What "done" looks like
| Part | Done when | How we test it (pass = ) |
|---|---|---|
| Learning | First 3 lessons completed | The owner explains the lifecycle from memory and passes the lesson quizzes |
| Website | The course site is live and shareable | It loads at its github.io address; lessons show styles; quizzes work; a search of the whole history finds no private details |
| Standard *(in `agent-standards`)* | Written standard and a starter template exist | A **non-Claude** agent starts a new project from the template using only AGENTS.md, and follows the routine without help |
| Hygiene *(in private cleanup repo)* | Every repo passes the agreed checklist | `repo-health-check` reports zero red items |
| Skills *(in `agent-standards`)* | Portable library installed on every machine | The same skill runs the same steps in Claude Code, Codex and Antigravity |
| Overall | The owner runs a new project start to finish on the standard | Self-check: no step skipped, handoff current, repo clean |

## Agents in use (researched 2026-12-08)
| Agent | What it is | Reads `AGENTS.md`? |
|---|---|---|
| Claude Code | Anthropic's coding agent | Reads `CLAUDE.md`; ours imports `AGENTS.md` |
| Codex | OpenAI's coding agent | Yes |
| Antigravity | Google's agent IDE | Yes |
| **Muse** | **Meta's consumer personal agent** (launched Sept 2026): app, muse.ai, WhatsApp. Does tasks like email, travel and forms; runs in its own cloud VM; a "Sentinel" agent approves internet access. | **Yes** (confirmed by the owner). Give it only the repos it needs. |

Muse sources: [Meta announcement](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/),
[Axios](https://axios.com/2026/09/08/meta-debuts-muse-personal-ai-agent),
[TechCrunch](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/).
Meta's separate coding agent, **Muse Code** (beta), is a different product
([InfoWorld](https://www.infoworld.com/article/4206084/meta-launches-muse-code-for-complex-software-work-with-persistent-ai-agents.html)).

## Decisions (2026-12-08)
- Plan approved; start with Phase 1.
- Crash course: **on hold**, possibly later.
- **File-naming standard adopted:** `docs/standards/file-naming.md` *(moved to `agent-standards`, 2026-12-13)*.
- **Line-endings standard adopted:** LF everywhere via `.gitattributes` (`docs/standards/line-endings.md`) *(moved to `agent-standards`, 2026-12-13)*.
  The owner works cross-platform and wants to follow general conventions.
- **Guiding principle:** follow software-industry and agent-neutral standards wherever one exists;
  invent house rules only where none exists, and label them as ours.
- **Public course on the brand account**, `grantbuildswithai-creator/ai-hero`, published with GitHub
  Pages. Private details live in a separate private repo.
- **Planning levels:** a big plan per project (`DESIGN-PLAN.md`) plus a smaller spec for each big
  chunk, like Matt's `/to-spec`. Owner's choice after comparing the two in Lesson 3. Specs are
  **separate files** in `docs/specs/`, linked from the plan. "How big is big enough" goes into the Phase 2 grill.
- **Stay on the core mission:** lessons are written for the owner, to teach them and help them
  work better with AI coding agents. A friends' version is a possible later rewrite, not current work.

## Decisions (2026-12-13)
- **`MISSION.md` out-of-scope items confirmed** by the owner.
- **Phases 2, 4 and 5 updated to point to [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards)**, keeping this repo focused on learning and the public course website.
- **Moved `docs/standards/` (`file-naming.md`, `line-endings.md`) to `grantindo74-arch/agent-standards`** (`docs/standards/`).

## Open questions for the owner
1. **Settled 2026-12-08:** how this course relates to the owner's earlier private learning lab. The
   lab followed a self-published book that a fact-check found unreliable, so the owner stopped that
   course: this is now the main course. The lab's app is kept; whether to keep building it as a
   practice project is still open.
