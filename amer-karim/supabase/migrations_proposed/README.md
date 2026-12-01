# Proposed migrations (NOT applied)

Nothing here has been run. It needs the owner's explicit approval, a rollback plan, and review of the central database first.

Outline for the read-only layer:
1. Create a separate schema for public read models, with a view that selects only public columns (repo, category, lifecycle, URLs) and excludes private or personal rows.
2. Grant nothing on base tables to browser roles. Only the Edge Function (server side) reads the view.
3. Tests: anonymous and signed-in roles cannot select, insert, update or delete base tables; the view returns no private rows.
4. Rollback: drop the view and schema.
