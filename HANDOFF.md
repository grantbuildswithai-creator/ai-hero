# Handoff

Update this at the end of every session so the next session or agent can pick up.
Put the newest entry at the top. Check the live state (git, GitHub) before acting on anything here.
**This repo is public:** keep private details out (see `AGENTS.md`).

## Current status
- Plan approved. **Phase 1 (learning workspace) mostly done:** MISSION, RESOURCES, NOTES,
  learning record 0001, Lessons 1 and 2, glossary, shared assets.
- Matt's skills (`mattpocock-skills` v1.3.1) are installed for Claude Code. `/teach`, `/grill-me`
  and `/handoff` can only be started by the owner typing them.
- File-naming standard adopted (`docs/standards/file-naming.md`).
- **Phase 1b done:** public repo `grantbuildswithai-creator/ai-hero`, website live at
  https://grantbuildswithai.com/ai-hero/ (GitHub Pages, from `main` at the repo root). Checked 2026-12-08:
  every page and asset returns 200, the live files match the repo, and no private details are on the pages.
  The owner took Lessons 1 and 2 on the live site (2026-12-08) and reported nothing broken.
- **Pushing here:** the owner's default GitHub login is the personal account, so push with the brand
  login for that one command (PowerShell: `$env:GH_TOKEN = gh auth token --user grantbuildswithai-creator`,
  then `git push`, then `Remove-Item Env:GH_TOKEN`), or run `gh-use ai` first (switches every terminal).

## Paused: Phase 2 start-up checklist grill (2026-12-08)
The owner may move the house standard to a separate **private** repo (named in the private cleanup
repo, not here). Don't edit `GLOBAL.md`, `DESIGN-PLAN.md` or `docs/standards/` for these until the
owner says where the standard lives.
- **Settled:** public projects on the brand account, private on the personal account (update the global
  rules file to match); every project lives in a `code` parent folder; folder name = repo name exactly;
  a chunk gets its own spec when it takes more than one session; every project gets a Drive folder
  holding at least `DESIGN-PLAN.md` as a Google Doc for the owner to review.
- **Open:** grow the standard tracer-bullet style (few rules, one real repo, then expand)?; first
  trial repo (proposed: `ai-hero`)?; earlier standards notes on the owner's desktop (being pushed to
  the new repo); repo file is the original and the Google Doc a copy refreshed each session?; Drive
  folder named exactly like the repo, inside the "Claude" folder?
- **Also open:** this public course can't link to a private repo. Decide whether the existing
  `docs/standards/` (file naming, line endings) stay here or move.

## Next steps
1. Owner takes Lesson 3 (`lessons/0003-the-project-loop.html`); the agent writes a learning record from it.
2. Owner types `/grill-me` on the Phase 2 start-up checklist (Lesson 3's "try it for real" task).
3. Owner checks `MISSION.md` ("Out of scope" was guessed).
4. Finish Phase 1: slim `AGENTS.md` per Matt's rules (an exercise). Then Phase 2 (house standard).
   Phase 3 cleanup happens in the owner's private cleanup repo, not here.

## Session log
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
