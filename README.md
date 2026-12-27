# KARSAVENA

**Every Idea Has a Flow.**

KARSAVENA is an AI-Powered Creative Evolution & Innovation Platform. It helps
users transform raw ideas into structured innovations through AI-assisted
analysis, reference discovery, concept exploration, creative lineage tracking,
real-world evaluation, and innovation blueprint generation.

The core differentiator is **traceable creative evolution**: the system records
how an idea evolves — original idea, reference sources, extracted elements,
transformations, alternative concepts, human decisions, contributor activities,
evidence, evaluation results, and the final innovation outcome. AI assists
human creativity; it never replaces human decisions, and it never fabricates
references, testing results, contributions, or evidence.

## Status

Phase 2 (foundation) is complete: project scaffold, database schema with RLS,
Supabase clients, authorization helpers, error handling, logging, and a test
foundation.

Phase 3A (authentication & project management backend) is complete:
Supabase SSR authentication (`/api/auth/register`, `login`, `logout`, `me`,
`profile`), project CRUD with pagination and allowlisted sorting, and project
membership management with role enforcement. See [docs/api.md](docs/api.md).

Phase 3B (idea & reference management) is complete: idea CRUD with database
trigger-driven immutable version history, reference management with source
provenance and explicit human approval, extracted elements tied to their
source reference, plus migration 0012 integrity triggers.

Phase 3C (concept management & branching engine) is complete: concept CRUD,
alternative concepts, append-only branching with database-enforced cycle
prevention, deterministic concept comparison, append-only human decisions,
concept selection, and migration 0013 integrity triggers.

Phase 4A (NexRouter AI infrastructure & model routing) is complete:
centralized OpenAI-compatible client, task-based model routing, versioned
prompts with structured output validation, token/cost accounting, atomic
database-backed quota protection, and bounded RLS-scoped context preparation.
See [docs/ai-infrastructure.md](docs/ai-infrastructure.md).

Phase 4B.1 (Idea Analysis engine) is complete: `POST /api/ideas/[id]/analysis`
with required idempotency key, provider preflight, quota/budget enforcement,
immutable provenance-pinned `idea_analyses` runs and lineage traceability.
See [docs/api.md](docs/api.md).

Creative lineage graph, evaluations, blueprints, collaboration and the other
product AI features (problem identification, idea DNA, reference extraction,
concept generation, assistant) are implemented in later phases.

## Tech stack

- **Framework:** Next.js 16 (App Router, TypeScript, React 19, Tailwind CSS 4)
- **Database & Auth:** Supabase (PostgreSQL, Row Level Security, Supabase Auth)
- **Validation:** Zod 4
- **Testing:** Vitest 5 (+ `pg` for database integration tests)
- **Package manager:** pnpm 12 (Node.js 26.15.1 pinned via `devEngines.runtime`)
- **AI gateway:** NexRouter (OpenAI-compatible Chat Completions, server-only)
- **Deployment target:** Vercel

## Prerequisites

- Node.js 26.15.1 (pnpm can provision it: `pnpm install` / `pnpm runtime set node 26.15.1`)
- pnpm 12
- Docker (optional, for local Supabase)
- Supabase CLI (pinned devDependency: `supabase`, run via `pnpm exec supabase` or the `db:*` scripts)

## Setup

```bash
# 1. Install dependencies (provisions the pinned Node runtime)
pnpm install

# 2. Configure environment
cp .env.example .env.local
# fill in NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
# and, if AI features are used, NEXROUTER_API_KEY and NEXROUTER_MODEL

# 3. Start local Supabase (optional, requires Docker)
pnpm db:start
pnpm db:reset   # applies supabase/migrations + supabase/seed.sql

# 4. Run the app
pnpm dev
```

## Database

Migrations live in `supabase/migrations/` and are applied in filename order:

| Migration | Contents |
|---|---|
| `...0001_enums.sql` | Domain enums (roles, statuses, lineage types, classifications) |
| `...0002_core_identity_projects.sql` | `profiles`, `projects`, `project_members`, ownership triggers |
| `...0003_ideas_versions.sql` | `ideas`, `idea_versions`, automatic version snapshots |
| `...0004_references_elements.sql` | `references`, `extracted_elements`, source-info constraints |
| `...0005_concepts_decisions.sql` | `concepts`, `concept_branches`, `decisions` |
| `...0006_lineage.sql` | `lineage_nodes`, `lineage_edges`, referential integrity triggers |
| `...0007_evaluations_evidence.sql` | `evaluations`, `evidence_records`, provenance constraints |
| `...0008_collaboration_blueprints_ai.sql` | `comments`, `activity_logs`, `blueprints`, `ai_usage_logs` |
| `...0009_auth_helpers.sql` | `private` schema authorization helper functions |
| `...0010_rls_policies.sql` | Row Level Security policies for every table |
| `...0011_security_hardening.sql` | Trigger execute grants revoked; append-only `activity_logs` trigger |
| `...0012_phase3b_integrity.sql` | Idea version immutability; same-project reference/element links; no project moves; AI-approval guard |
| `...0013_phase3c_concept_integrity.sql` | Concept/branch/decision integrity, cycle prevention, append-only decisions & branches, concept selection table, archive-first deletion |
| `...0014_phase4a_ai_infrastructure.sql` | AI usage log extensions + INSERT policy; atomic quota ledger and functions |
| `...0015_phase4a5_hardening.sql` | Project+user quota locking, server lease, server-only usage writes, per-attempt columns, idempotency table/functions |
| `...0016_phase4a6_budget_and_attempts.sql` | Estimated-cost budget reservation/settlement; 'started' usage status |
| `...0017_phase4a6_attempt_lifecycle.sql` | Durable attempt lifecycle on ai_usage_logs (started_at/finished_at, single-finalization trigger) |
| `...0018_phase4b1_idea_analyses.sql` | Immutable idea_analyses runs, ANALYSIS lineage node type + DERIVED_FROM chain, analysis-aware idea deletion guard |

### Applying migrations to your own Supabase project

No remote project is linked by this repository. To apply migrations:

```bash
# Option A: local development
pnpm db:start
pnpm db:reset

# Option B: your hosted Supabase project
pnpm exec supabase login
pnpm exec supabase link --project-ref <your-project-ref>
pnpm db:push
```

Then regenerate TypeScript types from your project:

```bash
pnpm db:types   # supabase gen types typescript --schema public > src/types/database.ts
```

### Authorization model

- Every table has RLS enabled and forced.
- Roles: `owner` > `admin` > `editor` > `viewer`.
- Policy helpers live in the non-exposed `private` schema (`private.is_project_member`,
  `private.can_edit_project`, `private.can_manage_project`, `private.is_project_owner`,
  etc.) and read `auth.uid()`.
- The project owner membership is protected by triggers and cannot be removed or
  demoted; `projects.owner_id` cannot be changed directly.
- Lineage nodes that reference real records are validated against the backing
  table and must belong to the same project; edges must connect nodes in the same
  project.
- AI predictions cannot be recorded as `verified_fact`; AI-originated lineage
  records are marked `ai_suggestion` until approved by a human.
- `service_role` bypasses RLS and is only exposed through `src/lib/supabase/admin.ts`,
  which is server-only and lint-restricted.

## Environment variables

See `.env.example`. Rules:

- Only `NEXT_PUBLIC_*` variables reach the browser; they are never secrets.
- `SUPABASE_SERVICE_ROLE_KEY` and `NEXROUTER_*` are server-only.
- Never commit `.env.local`; it is git-ignored.
- No credentials are hardcoded; model IDs, API keys, and prices are never in source.

## Scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | Start the Next.js dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript (`tsc --noEmit`) |
| `pnpm test` | Run all Vitest tests |
| `pnpm test:db` | Run database integration tests (optional mode: skips if no DB) |
| `pnpm test:db:required` | Run database integration tests (required mode: fails without a DB) |
| `pnpm db:types` | Regenerate Supabase database types (pinned Supabase CLI) |
| `pnpm db:start` / `db:stop` / `db:reset` / `db:push` | Local Supabase lifecycle and migration push |

## Testing

```bash
pnpm test              # unit tests always run; integration tests self-skip without a DB
pnpm test:db           # optional DB mode: runs integration tests, skips if no DB
pnpm test:db:required  # required DB mode: fails if TEST_DATABASE_URL is missing/unreachable
```

Integration tests default to the local Supabase database
(`postgresql://postgres:postgres@127.0.0.1:54322/postgres`) and can be pointed at
any migrated Postgres via `TEST_DATABASE_URL`. They exercise RLS isolation,
role permissions, version snapshots, lineage integrity, provenance constraints,
and (when the local Supabase stack is running) real Supabase Auth + PostgREST
JWT flows.

`pnpm test:db:required` sets `KARSAVENA_REQUIRE_DB=1`; in that mode a missing
`TEST_DATABASE_URL` or an unreachable database is a hard failure and no test may
be skipped. Use it for database verification and CI:

```bash
TEST_DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:54322/postgres" pnpm test:db:required
```

The Supabase CLI is pinned as a devDependency (`supabase`), so `pnpm db:types`
and the `db:*` scripts run reproducibly with `pnpm exec` without `pnpm dlx`.

## Project structure

```
src/
  app/
    api/auth/           register, login, logout, me, profile
    api/projects/       project CRUD + members routes
  lib/
    api/                Route handler wrapper, pagination meta, JSON envelopes
    auth/               roles, session, authorization, membership rules, auth errors
    env/                public/server environment validation
    errors/             AppError, error envelope, database error helper
    security/           structured, redacting logger
    supabase/           server, browser, and admin clients
    validation/         Zod input parsing helpers
  repositories/         database access (projects, members, profiles)
  schemas/              Zod schemas (auth, project, member, common)
  services/             business logic (auth, profile, project, member)
  proxy.ts              Next.js 16 proxy (session refresh)
  types/                domain types + generated database types
supabase/
  config.toml           Local Supabase configuration
  migrations/           Version-controlled SQL migrations
  seed.sql              Local seed (intentionally empty)
docs/
  api.md                Phase 3A API reference
  authorization-test-plan.md
tests/
  unit/                 Pure unit tests (schemas, rules, services)
  integration/          DB/RLS, Supabase Auth E2E, and HTTP API E2E tests
  stubs/                Test-only module stubs
```

## Security notes

- Never trust a user-provided `project_id` without checking membership
  (`requireProjectPermission`).
- Never log API keys, tokens, prompts, or request bodies (the logger redacts
  sensitive keys defensively).
- Secrets never appear in `NEXT_PUBLIC_*` variables.
- `.env.local` is ignored by Git; `.env.example` holds placeholders only.
