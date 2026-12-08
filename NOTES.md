# Teaching notes (for any agent teaching in this repo)

## How the owner likes to learn
- Plain language. Define every technical term the first time.
- Name the concept, explain it simply, and say why it's worth learning.
- Tie lessons to the owner's **real** projects and repos. Their own drift is the practice material.
- Short lessons, one clear win each. End with a short report of what was done and why.

## Context
- Works across Claude Code, Codex, Antigravity and Muse (Meta), so teach tool-neutral ideas first.
- Two GitHub accounts: a personal one (private work) and a brand one (public work, including this repo).
- Calls themself a "complete newbie", but has hands-on setup experience (see `learning-records/0001`).

## Lesson conventions
- Lessons: `lessons/NNNN-name.html`. Shared styles and quiz code are in `assets/` (reuse them).
- Glossary: `reference/glossary.html`. Add every new term there, and use its wording in lessons.
- Quizzes: every answer has the same number of words, and the correct position varies.
- Every lesson cites a primary source from `RESOURCES.md` and reminds the owner to ask follow-up questions.

## Log of open teaching threads
- 2026-12-08: owner didn't understand "file-naming rule". Needs a short lesson on why
  `HANDOFF.md` and `handoff.md` can be two different files (case sensitivity).
  **Addressed by Lesson 2** (`lessons/0002-file-names-and-capitals.html`, built 2026-12-08).
  Taken 2026-12-08: 3 of 5, owner reviewed and moved on (`learning-records/0003`). Re-check case
  sensitivity in passing during Phase 2/3 work, not as a new lesson.
- 2026-12-08: owner asked for links to open in Chrome, not inside the app. Open them with
  `Start-Process chrome "<url>"` when sharing lesson links.
- Lesson 3 (`lessons/0003-the-project-loop.html`, built 2026-12-08): the grill → spec → tickets →
  build → handoff loop, mapped to our house files (`DESIGN-PLAN.md` = spec, `HANDOFF.md` = handoff).
  Its "try it for real" task is `/grill-me` on the Phase 2 start-up checklist. Taken 2026-12-08: 5 of 5
  (`learning-records/0004`). The owner loved `/grill-me`.
- The `grilling` skill (what `/grill-me` calls) can be started by the agent when the owner asks for a grill.
- Candidate Lesson 4: slimming `AGENTS.md` with Matt's rules (the Phase 1 exercise).
- Matt's `/teach`, `/grill-me` and `/handoff` can only be started by the owner typing them
  (`disable-model-invocation: true`), so suggest them rather than waiting for an agent to run them.

## Components in `assets/`
- `lesson.css`: page styles, plus `pre` (command output) and `.known` (known vs guessed box), added for Lesson 2.
- `quiz.js`: `.quiz-q` multiple-choice quiz with score, and `.reveal` show/hide answers.
- Preview lessons over localhost (e.g. `python -m http.server`), not `file://`, or the shared assets may not load.

## Lesson test checklist (write before testing; pass = every line true)
1. Served over `http://localhost`, the page loads `lesson.css` and `quiz.js` (HTTP 200), with no console errors.
2. Each quiz question: clicking an answer marks it right or wrong, highlights the correct one, shows the
   explanation and locks the buttons. After the last one, the score line reads "You got N of M".
3. Every `.reveal` button shows and hides its answer.
4. Within each question, every answer has the same number of words; the correct letter varies.
5. Links work: previous/next lesson, glossary, and the glossary's "first seen" link back.
