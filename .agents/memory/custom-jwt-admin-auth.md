---
name: Custom JWT admin auth pattern
description: Reusable pattern for building a hidden admin panel with custom JWT + bcrypt auth instead of Replit Auth/Clerk
---

When a product explicitly requires custom auth (not Replit Auth / Clerk) for a hidden admin
panel — e.g. a single-admin CMS-style backend — this pattern works cleanly in the pnpm
monorepo/Express/Drizzle stack:

- Reuse the existing `SESSION_SECRET` env var as the JWT signing secret instead of requesting
  a new secret — it's already provisioned in most Replit projects and serves the same purpose.
- `bcryptjs` (pure JS) avoids native-binary build issues that `bcrypt` can hit in esbuild bundling
  (the api-server build config already externalizes `bcrypt` as a known-unbundleable package —
  bcryptjs sidesteps needing that entirely).
- Single `admin_users` table + a one-time seed script that generates a random password, hashes
  it, and prints the plaintext password to the console exactly once (never stored in code/logs
  after that run). Seed script checks for an existing admin row first so re-running is a no-op.
- Express middleware (`requireAdmin`) reads `Authorization: Bearer <token>`, verifies with
  `jsonwebtoken`, and attaches the decoded payload to `req.admin`. Frontend stores the token in
  localStorage and attaches it via the API client's auth-header hook.

**Why:** This keeps the admin auth fully self-contained (no external identity provider), matches
explicit "not Replit Auth" requirements, and avoids leaking credentials — the generated password
is surfaced to the user exactly once via seed script stdout, not persisted anywhere in plaintext.
