---
name: OpenAPI param naming authority
description: Verify generated Zod schema shapes before writing Express routes in contract-first repos
---

In a contract-first repo (OpenAPI -> orval codegen -> Zod schemas), the generated param/body
schema names and shapes are the single source of truth for route paths and param keys — not
REST conventions or intuition.

**Why:** Assumed a "get by id" endpoint existed and used the wrong Zod schema (`GetProjectParams`,
which actually validates a `slug` path param for a get-by-slug route) on an `/:id` route. It
compiled fine but was semantically wrong and only surfaced via a type error on the DB query.
The actual REST shape was `/projects/{slug}` (get by slug) and `/projects/by-id/{id}` (update/delete),
which is not the naming pattern you'd guess.

**How to apply:** Before writing any route handler, grep the OpenAPI yaml path block and the
generated Zod file (e.g. `lib/api-zod/src/generated/api.ts`) for the exact operationId, path,
and param schema shape. Never infer the path/param name from the schema's TS name alone.
