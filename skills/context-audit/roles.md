# Roles, rules and profiles

The audit gives every file one **role**. Each role has exactly one safe action. When
the audit isn't sure, it says `unknown` and asks: the cost of wrongly keeping a file is
a few tokens, while the cost of wrongly archiving one can be a broken build.

## The eight roles

| Role | What it is | Safe action |
|---|---|---|
| `instructions` | `CLAUDE.md`, `AGENTS.md`: loaded every session | Trim to rules and pointers; move reference material into `docs/` |
| `source` | Code, docs and working files the agent needs | Leave alone. Big docs: split or add a summary at the top |
| `generated` | Built by a tool, but it's the agent's map (database types, API schemas) | Keep it searchable; add a "search it, don't read it whole" line. **Never block it** |
| `dependency` | Lockfiles, `node_modules/`, build output | Deny reads |
| `dump` | Logs, exports, raw data | Write a summary; deny reads on the raw file. Move it only if nothing depends on it |
| `duplicate` | Repeats content that lives somewhere else | Name the real copy in the instruction file. Deny reads only if the copies are never needed |
| `cold` | Archives, backups, superseded drafts | Deny reads on the folder |
| `unknown` | Big, and the audit can't tell what it is | Ask the user. Never archive on a guess |

**Load-bearing** isn't a role; it's a flag. A file is load-bearing if the instruction
file, a CI workflow or a build file mentions it, or if you marked it `keep`. A
load-bearing file is never moved, whatever its role.

## How a role is decided

The first rule that matches wins:

1. **Your project file**, `.context-diet.json` at the project root
2. **Matching profiles**, from `profiles/`, chosen by files that exist (`supabase/config.toml` → `supabase-app`)
3. **Facts the script can see**: the file repeats other files, or it has a "generated" header
4. **The generic profile**, `profiles/generic.json`
5. **Otherwise**: `source`, or `unknown` if the file is big and isn't ordinary text or code

## The project file: `.context-diet.json`

Put what only you know here. Every key is optional.

```json
{
  "files": {
    "source": ["docs/sql/CHECK-*.sql"],
    "generated": ["src/integrations/supabase/types.ts"],
    "dump": ["data/*.sql"]
  },
  "folders": {
    "cold": ["old-designs"]
  },
  "keep": ["docs/sql/**"],
  "canonical": {
    "docs/sql/*-RUN-THIS.sql": "supabase/migrations/"
  },
  "notes": {
    "src/integrations/supabase/types.ts": "Search this for table and column names."
  }
}
```

- **`files`**: role → patterns. A pattern without a `/` matches the file name anywhere
  (`*.log`). A pattern with one matches the path from the project root
  (`supabase/migrations/**`). `*` stays inside a folder; `**` crosses folders.
- **`folders`**: role → folder names, matched at any depth.
- **`keep`**: patterns that are load-bearing. They're never moved or blocked.
- **`canonical`**: pattern → where the real copy lives. Matching files become duplicates
  of it.
- **`notes`**: pattern → a sentence added to that file's advice.

## Profiles

A profile uses the same format plus `name`, `description` and `detect`. The profile
applies when any path in `detect` exists. Profiles live in `profiles/`:

- `generic.json`: always applies, last
- `supabase-app.json`: Supabase backends, including most Lovable projects

**Contributing a profile.** If the audit keeps getting a kind of project wrong (Next.js,
Django, a book manuscript, a design system), the fix is a profile. Copy
`supabase-app.json` and add the patterns that kind of project always has. Then add a
small fictional fixture under `tests/fixtures/` with a test that fails without your
profile, and open a pull request.
