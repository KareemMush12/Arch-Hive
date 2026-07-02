# ArchHive

A bilingual (Arabic/English, RTL/LTR) architect portfolio website with a hidden custom-auth admin panel for managing all site content.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server
- `pnpm --filter @workspace/archhive run dev` — run the frontend (via workflow, not directly)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed` — seed admin user + default bilingual content (idempotent; prints a one-time generated admin password to the console if no admin exists yet)
- Required env: `DATABASE_URL` — Postgres connection string; `SESSION_SECRET` — used as the JWT signing secret for admin auth

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5, custom JWT (jsonwebtoken) + bcrypt (bcryptjs) auth — NOT Replit Auth/Clerk
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Frontend: React + Vite, shadcn/ui, framer-motion, react-helmet-async, wouter
- Object storage: Replit App Storage for logo/hero/gallery/avatar uploads
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for all API contracts
- `lib/db/src/schema/*` — Drizzle schema (settings, seo, services, projects, testimonials, contactMessages, analytics/pageviews, adminUsers)
- `artifacts/api-server/src/routes/*` — Express route handlers (one file per resource)
- `artifacts/api-server/src/lib/auth.ts` — JWT sign/verify + bcrypt helpers + `requireAdmin` middleware
- `artifacts/api-server/src/lib/objectStorage.ts`, `routes/storage.ts` — object storage upload/serve endpoints
- `artifacts/archhive/src/pages/*` — public pages (Home, About, Services, Portfolio, Testimonials, Contact, ProjectDetail)
- `artifacts/archhive/src/pages/admin/*` — admin panel (Login, AdminLayout, Dashboard, Settings, Seo, Services, Projects, Testimonials, Messages, ChangePassword)
- `artifacts/archhive/src/hooks/use-language.tsx` — bilingual `t(en, ar)` helper + RTL/LTR toggling
- `artifacts/archhive/src/lib/auth.ts` — admin token storage (localStorage) used by the frontend

## Architecture decisions

- Admin auth is fully custom (JWT + bcrypt), per explicit product requirement — not Replit Auth or Clerk. `SESSION_SECRET` doubles as the JWT signing secret.
- Projects are fetched publicly by slug (`/projects/:slug`, increments view count) but mutated by numeric id under `/projects/by-id/:id` to avoid slug/id path ambiguity.
- `/api/settings` and `/api/seo` auto-create a default row/rows on first read (singleton-with-lazy-seed pattern) so the frontend never has to handle "no settings yet".
- Analytics is minimal by design: a `pageviews` table keyed by page + optional projectSlug, summarized as `{ totalPageviews, mostViewedProjects }`.

## Product

Public: bilingual Home/About/Services/Portfolio (with category filters, lightbox, before/after slider, case-study detail pages with social share)/Testimonials/Contact (with WhatsApp floating button), dark/light mode, animated stat counters, scroll reveal animations, per-page SEO meta + sitemap.xml.

Admin (`/admin-login`, hidden): manage logo/hero media, all bilingual site copy, SEO fields, services, projects (incl. gallery/before-after images), testimonials, contact messages (read/unread), basic analytics, and admin password.

## User preferences

_None recorded yet._

## Gotchas

- Always run `pnpm --filter @workspace/scripts run seed` after a fresh DB push — the app has no default admin user or content otherwise. The seed script only prints the generated admin password once, on first creation.
- OpenAPI param naming is authoritative — e.g. `GetProjectParams` uses `slug` (not `id`); don't assume REST path shapes without checking `lib/api-zod/src/generated/api.ts`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
