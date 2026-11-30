# Bookings app (fictional test fixture)

React front end on Supabase. Built in Lovable, edited in Claude Code.

## Database rules
- Every schema change is a new file in supabase/migrations/. Never edit an old migration.
- Every new migration must also update docs/sql/CHECK-database-is-current.sql
  and add a row to docs/migration-ledger.md. CI fails if either is missing.
- Bundle each migration into docs/sql/<date>-<name>-RUN-THIS.sql for pasting into
  the Supabase SQL editor.
- Table and column names: search src/integrations/supabase/types.ts.
