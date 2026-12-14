# Handoff

Update this at the end of every session so the next session or agent can pick up.
Put the newest entry at the top. Check the live state (git, GitHub) before acting on anything here.
**This repo is public:** keep private details out (see `AGENTS.md`).

## Current status
- **Last updated:** 2026-12-14 (Claude Code, laptop). All work from both working copies (laptop and
  Desktop) is combined and pushed; `main` matches `origin/main`.
- **Two working copies exist** (laptop and Desktop), used by different agents. Always pull first
  (`/start-session`) so their histories don't split again, as they did on 2026-12-14.
- Plan approved. **Phase 1 (learning workspace) nearly done:** MISSION, RESOURCES, NOTES, learning
  records 0001-0004, **Lessons 1-3 built and live**, glossary, shared assets.
- **The owner has taken Lessons 1-3** (scores 5/5, 3/5, 5/5). See `learning-records/0003` and `0004`.
- Matt's skills (`mattpocock-skills` v1.3.1) are installed for Claude Code (user level, so every folder
  on this laptop). `/teach`, `/grill-me` and `/handoff` can only be started by the owner typing them;
  the `grilling` skill behind `/grill-me` can be started by the agent when the owner asks for a grill.
- **Phase 1b done:** public repo `grantbuildswithai-creator/ai-hero`, website live at
  https://grantbuildswithai.com/ai-hero/ (GitHub Pages, from `main` at the repo root). A push
  redeploys the site in about a minute.
- **Pushing here:** the owner's default GitHub login is the personal account, so push with the brand
  login for that one command (PowerShell: `$env:GH_TOKEN = gh auth token --user grantbuildswithai-creator`,
  then `git push`, then `Remove-Item Env:GH_TOKEN`), or run `gh-use ai` first (switches every terminal).
- Owner prefers web links opened in Chrome: `Start-Process chrome "<url>"`.
- **This is the owner's main course** (2026-12-08). Their second course, based on a self-published
  Claude Code book, is stopped (see the session log). Its practice app is kept in its own repo.

## How this repo relates to `agent-standards` (decided 2026-12-08)
- The house standard (Phase 2) and the portable rules and skills (Phase 4) now live in the owner's
  **public** repo [`grantindo74-arch/agent-standards`](https://github.com/grantindo74-arch/agent-standards).
  It is at **"version 0: idea-gathering only"**; its own `HANDOFF.md` and `DESIGN-PLAN.md` hold its state.
- **The owner's plan:** take the courses here, then periodically carry the takeaways into the
  **v0 Idea Inbox** in `agent-standards` (`DESIGN-PLAN.md`, section 3b).
- This repo **teaches** the ideas; `agent-standards` **owns** the rules. Don't write standards here.
  `docs/standards/` (`file-naming.md`, `line-endings.md`) moved to `agent-standards` on 2026-12-13.
- Phase 2 grill decisions made here on 2026-12-08 (carry them to the inbox): public projects on the
  brand account, private on the personal one; every project in a `code` parent folder; folder name =
  repo name exactly; a chunk gets its own spec when it takes more than one session, as a separate file
  linked from `DESIGN-PLAN.md`; every project gets a Drive folder holding at least `DESIGN-PLAN.md` as a
  Google Doc. Lesson 3 also suggests "grow the standard tracer-bullet style".
- **Not this repo's job, but noticed:** `agent-standards` is clean on the Desktop clone (2026-12-13); its sync scripts remain on hold until v1.

## Next steps
1. **Desktop copy:** run `/start-session` (or `git pull --ff-only`) there before any new work, so it
   picks up today's combined history.
2. Build and take Lesson 4: slimming `AGENTS.md` with Matt's rules (the Phase 1 exercise).
3. After each lesson: one or two takeaways go into the `agent-standards` v0 Idea Inbox.
4. Phase 3 cleanup (existing repos) stays tracked in the owner's private cleanup repo, not here.
5. Possible later: add the 2026-12-08 course picks to `RESOURCES.md`, and build the
   "How to vet a course or book" lesson idea (both in the 2026-12-08 late session log).

## Session log
### 2026-12-14, later (Claude Code, laptop)
- Ran `/start-session`: switched `gh` to the brand account; found the history **split** (2 unpushed
  laptop commits from 2026-12-08 vs 3 Desktop commits from 2026-12-13/14 on GitHub).
- With the owner's OK: saved a local-only backup branch, rebased the 2 laptop commits onto GitHub's 3,
  and resolved two "both sides added an entry here" conflicts in `AGENTS.md` and `HANDOFF.md` by
  keeping both, in date order. Pushed (`a660a42..51ef25e`). The Desktop session's 12-14 commit, noted
  below as awaiting push, had already reached GitHub.
- **Tested:** no conflict markers left, LF line endings, privacy scan clean, GitHub Pages build
  "built" and the site returns 200. **Untested:** browser click-through (only `.md` files changed).

### 2026-12-14 (Antigravity, Desktop)
- Learning & architecture Q&A covering Google Colab vs. Google Codelabs and Google Cloud Run (containers, serverless scale-to-zero, stateless vs. VM trade-offs, Always Free limits, and auth/cost guardrails).
- Ran `/grill-me` and `/plan` for a Cloud Run multimodal explorer app; owner opted to execute that build in the separate public `genealogy-setup` workspace rather than here.
- **Tested vs. untested:** No code or site files changed in `ai-hero`; only `HANDOFF.md` updated locally (paused at Gate 5 awaiting explicit owner OK before pushing to live GitHub Pages).

### 2026-12-13 (Antigravity, Desktop)
- Cloned `grantbuildswithai-creator/ai-hero` into the Desktop code folder and pinned repo-local Git author identity (`grantbuildswithai-creator` noreply).
- Owner confirmed `MISSION.md` out-of-scope items (`2026-12-13`).
- Moved `docs/standards/` (`file-naming.md`, `line-endings.md`) to `grantindo74-arch/agent-standards`, and updated `DESIGN-PLAN.md`, `AGENTS.md`, `index.html`, `lessons/0002-file-names-and-capitals.html`, `README.md`, and `RESOURCES.md` to point to `agent-standards`.
- **Tested vs. untested:** Verified local LF line endings (`git ls-files --eol`), zero leftover old standards links, and privacy grep clean. Untested: live GitHub Pages redeploy and browser click-through of updated links in `index.html` and Lesson 2.
- Pushed `agent-standards` to `origin/main`; `ai-hero` commits are local-only, paused at Gate 5 awaiting explicit owner OK before pushing to live GitHub Pages.

### 2026-12-08, late (Claude Code)
- Researched other courses and resources for working with AI agents (answer given in chat; not yet
  added to `RESOURCES.md`). Picks: Simon Willison's *Agentic Engineering Patterns*, Anthropic
  Academy, GitHub Skills, MIT Missing Semester, Google's Antigravity codelab.
- Fact-checked the book behind the owner's second course against Anthropic's official docs:
  self-published, recommends retired models, describes settings that don't exist, no real examples.
  **The owner stopped that course.** Recorded in `AGENTS.md`, `DESIGN-PLAN.md` and the lab's own repo.
- Owner decided skills must be **pan-agent** (open-spec fields only, no Claude-only features), after a
  vetting check found most of Matt's skills use a Claude Code-only setting. The rule went to the
  `agent-standards` v0 Idea Inbox.
- Lesson idea: "How to vet a course or book" (five checks: who wrote it, dated with versions, real
  examples, matches the official docs, uses the standard names).

### 2026-12-08, third session (Claude Code)
- Owner took Lesson 3: 5/5. Learning record 0004: chose "big plan per project + a spec per chunk",
  with specs as separate files in `docs/specs/`. Recorded in `DESIGN-PLAN.md` and `AGENTS.md`.
- Ran a `/grill-me`-style grill on the Phase 2 start-up checklist, then paused it when the owner
  moved standards work to `agent-standards`.
- Cloned `agent-standards` to the laptop (`code` folder), compared it with `claude-global` and this
  repo, marked it planning-only, and recorded the grill's decisions there. The owner made it public.

### 2026-12-08, second session (Claude Code)
- Owner took Lessons 1 (5/5) and 2 (3/5, reviewed, moved on). Wrote `learning-records/0003`.
- Owner prefers links opened in Chrome; noted in `NOTES.md`.
- Built Lesson 3 (the project loop) with `/teach`, from Matt's skill files and two free articles. Added
  10 glossary terms; linked it from the home page and Lesson 2. Tested locally against the NOTES checklist: all pass.

### 2026-12-08 (Claude Code)
- Researched Matt Pocock's AI Hero material and Meta's Muse. Set up the learning workspace, Lesson 1,
  and Matt's skills. A second session built Lesson 2.
- Adopted the file-naming standard and the line-endings standard (LF everywhere via `.gitattributes`;
  this repo was converted and tested). Old personal `ai-hero` repo deleted by the owner; this folder
  was checked byte-for-byte against a fresh clone of the brand repo.
- Moved the project to `grantbuildswithai-creator/ai-hero` (public). Private details went to a private
  repo first, history was rebuilt clean, and commits use the noreply email. Added the website files.
