# Resources: running projects with AI agents

Links plus one line each on what it covers and when to use it. **No copied course content:**
paid material stays on aihero.dev, and only links and our own notes go here.

## Knowledge

### Matt Pocock / AI Hero (free)
- [Skills For Real Engineers: `mattpocock/skills`](https://github.com/mattpocock/skills) (MIT licence)
  About 30 small workflow skills (grill-me, to-spec, to-tickets, tdd, handoff, teach, writing-for-agents).
  Use for: the house workflow, and as models for writing our own skills.
- [What Is The Context Window?](https://www.aihero.dev/what-is-the-context-window)
  Context window = input plus output tokens, with a hard limit; "lost in the middle". Use for: why sessions degrade, and why we keep files short.
- [What Is An Agent?](https://www.aihero.dev/what-is-an-agent)
  Agent vs workflow: who decides the next step and when to stop. Use for: understanding what your tools are.
- [A Complete Guide To AGENTS.md](https://www.aihero.dev/a-complete-guide-to-agents-md)
  Keep AGENTS.md tiny, use progressive disclosure, no file paths. Use for: writing and slimming AGENTS.md.
- [5 Agent Skills I Use Every Day](https://www.aihero.dev/5-agent-skills-i-use-every-day)
  grill-me, to-spec, to-tickets, tdd, improve-codebase-architecture. Use for: the planning loop.
- [Tracer Bullets: Keeping AI Slop Under Control](https://www.aihero.dev/tracer-bullets)
  Build in thin end-to-end slices. Use for: splitting work into tickets.
- [AI Coding Dictionary](https://www.aihero.dev/ai-coding-dictionary)
  Short definitions of AI-coding terms. Use for: looking up jargon.
- [Getting Started With Ralph](https://www.aihero.dev/getting-started-with-ralph)
  Running an agent in a loop against a task list. Use for: **later** (advanced; needs Linux and Docker).

### Matt Pocock / AI Hero (paid, on hold)
- [AI Coding Crash Course](https://www.aihero.dev/workshops/ai-coding-crash-course)
  Self-paced, about 60 lessons, says beginners are welcome; price not shown on the page. **On hold
  since 2026-12-08**; revisit after Phase 2.

### Standards and official docs
- [Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)
  The source Matt's "What is an agent" builds on. Use for: deeper agent vs workflow detail.
- [GitHub Docs: Get started](https://docs.github.com/en/get-started)
  Official beginner guide to repos, commits, branches and pull requests. Use for: git and GitHub basics.
- [Pro Git book](https://git-scm.com/book/en/v2) (free)
  The standard git reference. Use for: anything git does that's confusing.
- [Microsoft Learn: Case Sensitivity](https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity)
  Windows file names are case-insensitive, Linux's are case-sensitive, with the `FOO.txt` / `foo.txt` example. Use for: Lesson 2, and any "two files with the same name" puzzle.
- [git-config: `core.ignoreCase`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-coreignoreCase)
  How git copes on case-insensitive file systems (set automatically on Windows). Use for: why git behaves oddly with capitals on Windows.
- File-naming sources (GitHub Docs, Keep a Changelog, agents.md, Agent Skills spec, adr-tools) are
  listed in [`file-naming.md` in `agent-standards`](https://github.com/grantindo74-arch/agent-standards/blob/main/docs/standards/file-naming.md). Use for: Lesson 2, and checking whether a name is a standard.

## Wisdom (Communities)
*Candidates only, not vetted yet. Ask the owner whether they want communities at all.*
- [r/ClaudeAI](https://www.reddit.com/r/ClaudeAI/): large Claude user community. Use for: real-world Claude Code tips.
- [`mattpocock/skills` GitHub issues](https://github.com/mattpocock/skills/issues): where users of Matt's skills report problems.

## Gaps
- No beginner-friendly source yet for **project hygiene across many repos** (we'll write our own standard).
- Meta hasn't documented how **Muse's GitHub connector** works.
