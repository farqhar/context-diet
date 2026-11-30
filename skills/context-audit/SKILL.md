---
name: context-audit
description: Audit a project folder for token waste and propose a leaner layout that fits how this project actually works. Use when the user asks why sessions are expensive, wants to cut credit or token usage, asks to tidy or slim down a project for Claude, or says CLAUDE.md or AGENTS.md is getting long.
---

# Context audit

Goal: cut what the agent loads and reads each session, without losing anything
and without breaking anything the project depends on.

The bundled script measures and classifies; you supply the judgement it can't.
Read `roles.md` in this folder once before you start: it defines the eight roles
and the one safe action for each.

## Steps

1. **Measure.** Run the script on the project root, twice:
   `python3 <this skill's folder>/context-audit.py <project> --md` to show the user, and
   `python3 <this skill's folder>/context-audit.py <project> --json` for yourself.
   Show the three totals, the rules applied and the top files. Say plainly that
   token counts are estimates (about 4 characters per token).

2. **Read the project's own rules before judging anything.** Open the root
   `CLAUDE.md` / `AGENTS.md`, any CI workflows, and `package.json` scripts or the
   equivalent. The script flags files those mention (`referenced_by`), but only by
   exact path; you can catch rules written in prose ("every migration must also
   update the ledger"). Anything a rule, script or CI step depends on is
   **load-bearing**: it may be summarised or noted, never moved, and only blocked if
   nothing but humans and CI ever need it.

3. **Resolve what the script couldn't.** Look at files with role `unknown`, and at
   any big file whose role looks wrong for this kind of project. Ask the user about
   at most three, biggest first, in one message: "`docs/sql/` holds 40 files that
   repeat your migrations. Are those deliberate copies?" Don't guess. An unknown
   file is never archived on a guess.

4. **Propose, don't act.** Write a short table: file or folder, its role, the safe
   action, and estimated tokens saved. Lead with the biggest saving. Use only the
   actions in `roles.md`. If the user's project has no lean layout yet, the target
   shape is:
   - the instruction file: under ~60 lines, with "read first", "read when needed",
     "never read" and the rules
   - `docs/` for stable reference, pointed to from the instruction file
   - a short summary in front of any raw data
   - `archive/` for cold storage
   - `.claude/settings.json` deny rules, e.g. `"Read(./archive/**)"`

   Don't impose this layout on a codebase. In an app repo, prefer deny rules and
   one-line notes in the instruction file over moving folders.

5. **Record what you learned.** Offer to save the user's answers in
   `.context-diet.json` at the project root, so the next audit already knows them
   (format in `roles.md`). Show the exact JSON before writing it. Merge into an
   existing file; never overwrite it.

6. **Apply only after the user says yes.** Move files, never delete them. When
   trimming the instruction file, move the removed text into a `docs/` file rather
   than discarding it. Merge into an existing `.claude/settings.json`; never
   overwrite it.

7. **Re-measure.** Run the script again and report before → after for each total.
   Mention any suggestion you deliberately didn't follow, and why.

## Watch for

- **Read deny rules also stop the agent searching a file**, not just opening it.
  Never block a file the agent uses as a map, such as generated database types or an
  API schema. Add a "search it, don't read it whole" line instead.
- **Two lockfiles is a decision, not a cleanup.** Find out which one CI installs with
  and which one the user's builder (Lovable, Bolt and so on) writes before suggesting
  that either be removed. The other one may be regenerated on the next build.
- **Deliberate duplicates are fine.** If copies exist for a workflow reason, the fix
  is a line naming the real copy, not a deny rule.
- **A summary is only useful if it's right.** When you write one, say which numbers
  you calculated and ask the user to check them.
- **If a project type keeps producing wrong roles,** that's a missing profile. Suggest
  the user contribute one (see `roles.md`) so the next person gets it right.
