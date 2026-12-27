# KARSAVENA API — Phase 3A (Authentication & Project Management)

All endpoints are implemented as Next.js Route Handlers and require the
caller's Supabase session cookie unless marked public.

## Response envelope

Success:

```json
{ "data": <payload> }
```

Paginated lists add `meta`:

```json
{ "data": [ ... ], "meta": { "page": 1, "pageSize": 20, "total": 42, "totalPages": 3 } }
```

Error:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [ ... ] } }
```

`details` is present only for validation errors and contains safe
`{ path, message }` issues. Internal errors never include provider messages,
stack traces, or SQL details.

All responses carry `Cache-Control: private, no-store`.

### Error codes and HTTP statuses

| Code | HTTP | When |
|---|---|---|
| `UNAUTHENTICATED` | 401 | Missing/invalid session, bad login credentials |
| `FORBIDDEN` | 403 | Authenticated member lacks the required role; email not confirmed; self-modification; owner-role protection |
| `NOT_FOUND` | 404 | Resource does not exist **or** caller is not a member (no existence leak) |
| `VALIDATION_ERROR` | 422 | Zod validation failed, malformed JSON, malformed UUID |
| `CONFLICT` | 409 | Duplicate email on register, duplicate membership |
| `RATE_LIMITED` | 429 | Supabase Auth rate limit |
| `AUTH_UNAVAILABLE` | 503 | Unexpected Supabase Auth/provider failure |
| `INTERNAL_ERROR` | 500 | Unexpected server/database error |

## Authentication

### `POST /api/auth/register` (public)

Body (strict — unknown fields rejected):

```json
{ "email": "user@example.com", "password": "at-least-8-chars", "displayName": "Optional Name" }
```

`201`:

```json
{
  "data": {
    "user": { "id": "uuid", "email": "user@example.com", "emailConfirmed": true, "createdAt": "..." },
    "requiresEmailConfirmation": false,
    "sessionEstablished": true
  }
}
```

- **Email confirmation disabled** (local default): a session is created
  immediately, auth cookies are set, `sessionEstablished: true`.
- **Email confirmation enabled** (typical hosted default): no session is
  returned; `requiresEmailConfirmation: true`, `sessionEstablished: false`. The
  user must click the emailed link before logging in.
- The `profiles` row is created by the `on_auth_user_created` database trigger;
  the API never inserts a profile row (no duplicates).
- Duplicate confirmed email → `409 CONFLICT`.
- Supabase Auth errors are mapped to safe codes (`weak_password` → 422, etc.).

### `POST /api/auth/login` (public)

Body: `{ "email": "...", "password": "..." }` → `200 { data: { user } }` with
session cookies set. Invalid credentials → `401`. Unconfirmed email → `403`.

### `POST /api/auth/logout`

Signs out of the current device (`scope: "local"`), revokes the refresh token
and clears cookies. Idempotent: `204` even without a session.

### `GET /api/auth/me`

Requires authentication. Verifies the session with `supabase.auth.getUser()`
(not `getSession()`).

`200`:

```json
{ "data": { "user": { ... }, "profile": { "id": "...", "displayName": "...", "avatarUrl": null, "createdAt": "...", "updatedAt": "..." } } }
```

### `PATCH /api/auth/profile`

Body (strict, at least one field): `{ "displayName"?: string, "avatarUrl"?: http(s) URL | null }`.
Only the caller's own profile can be updated (id comes from the verified
session; RLS `profiles_update_self` enforces the same). `200 { data: Profile }`.

## Projects

All project endpoints require authentication. Non-members receive `404` (RLS
hides the project); members without permission receive `403`.

### `GET /api/projects`

Query parameters (strict allowlist):

| Param | Values | Default |
|---|---|---|
| `page` | integer ≥ 1 | `1` |
| `pageSize` | integer 1–100 | `20` |
| `status` | `draft` \| `active` \| `archived` | – |
| `sort` | `created_at` \| `updated_at` \| `name` \| `status` | `updated_at` |
| `order` | `asc` \| `desc` | `desc` |

Returns projects the caller is a member of, each with the caller's `role`.

### `POST /api/projects`

Body (strict): `{ "name": string(1..200), "description"?: string|null, "status"?: "draft"|"active" }`.
`owner_id` is never accepted from the client; it is always the authenticated
user. `201 { data: ProjectWithRole }`. The owner membership is created by the
database trigger.

### `GET /api/projects/[id]`

`200 { data: ProjectWithRole }` (any member).

### `PATCH /api/projects/[id]`

Body (strict, at least one field): `{ "name"?, "description"?, "status"? }`.
Requires `project:update` (owner/admin). Setting `status: "archived"` archives
the project. `200 { data: ProjectWithRole }`.

### `DELETE /api/projects/[id]`

Requires `project:delete` (owner only). `204`. Cascades to all project data.

## Project members

### `GET /api/projects/[id]/members`

Any member. `200 { data: ProjectMemberView[] }` including profile summary
(`displayName`, `avatarUrl`).

### `POST /api/projects/[id]/members`

Body (strict): `{ "userId": uuid, "role": "admin" | "editor" | "viewer" }`
(default `viewer`). Requires `member:manage` (owner/admin).

Rules:
- A member can only assign roles strictly below their own; `owner` is never
  assignable.
- Self-add is forbidden (`403`).
- Duplicate membership → `409`; unknown user → `404`.
- `201 { data: ProjectMemberView }`.

### `PATCH /api/projects/[id]/members/[userId]`

Body (strict): `{ "role": "admin" | "editor" | "viewer" }`.
Requires `member:manage`. The target's current role must rank strictly below
the actor's; the actor cannot change their own role; the owner membership can
never be changed or demoted; ownership cannot be assigned/transferred here.
`200 { data: ProjectMemberView }`.

### `DELETE /api/projects/[id]/members/[userId]`

Requires `member:manage`. Target must rank strictly below the actor; cannot
remove the owner; cannot remove yourself. `204`.

## Role matrix

| Action | owner | admin | editor | viewer |
|---|:--:|:--:|:--:|:--:|
| Read project / list members | ✅ | ✅ | ✅ | ✅ |
| Update/archive project | ✅ | ✅ | ❌ | ❌ |
| Delete project | ✅ | ❌ | ❌ | ❌ |
| Add member (below own role) | ✅ | ✅ | ❌ | ❌ |
| Change/remove member (below own role) | ✅ | ✅ | ❌ | ❌ |
| Change own role / remove self | ❌ | ❌ | ❌ | ❌ |
| Assign or transfer owner | ❌ | ❌ | ❌ | ❌ |

## Notes on membership creation

Members are added by Supabase Auth user id (`userId`), not email. There is no
email invitation flow: the existing schema has no invitation table, and adding
one is out of scope for Phase 3A. The target user must already have an account
(profile row); the profile FK rejects unknown ids (`404`). A user who is not a
collaborator cannot be looked up through RLS, so the API does not expose an
account-existence check beyond the FK error.

---

# Phase 3B — Ideas, Versions, References & Extracted Elements

All endpoints require authentication and use the caller's RLS-enforced
Supabase client. Non-members receive `404`; members without the required
role receive `403`. Reads require `content:read` (all roles); writes require
`content:write` (owner/admin/editor). Responses use the same `{ data }` /
`{ error }` envelopes and `Cache-Control: private, no-store`.

## Ideas

Fields mirror `public.ideas`. Client-controlled: `title`, `rawIdea`,
`problemDescription`, `targetUsers`, `status`. Never accepted from the client:
`projectId`, `createdBy`, `currentVersion`, and the AI `analysis*` fields.

### `POST /api/projects/[id]/ideas`

Body (strict): `{ title (1..200), rawIdea (1..10000), problemDescription?, targetUsers?, status?: "draft"|"active" }`.
`201 { data: Idea }`. `created_by` is the session user; the database trigger
creates version 1.

### `GET /api/projects/[id]/ideas`

Query (strict allowlist): `page`, `pageSize` (1..100), `status`, `sort`
(`created_at|updated_at|title|status`), `order` (`asc|desc`).
`200 { data: Idea[], meta }`.

### `GET /api/ideas/[id]` · `PATCH /api/ideas/[id]` · `DELETE /api/ideas/[id]`

- `PATCH` accepts any subset of the create fields plus `status: "draft"|"active"|"archived"`.
  Archiving is `PATCH { "status": "archived" }`.
- **Versioning:** a `PATCH` that changes `title`, `rawIdea`, `problemDescription`
  or `targetUsers` makes the database trigger bump `current_version` and insert
  a new `idea_versions` row. A status-only change does not create a version.
  The service never writes `idea_versions`.
- `DELETE` → `204`. `idea_versions` cascade; `references.idea_id` and
  `concepts.idea_id` are set null.

## Idea version history (immutable)

### `GET /api/ideas/[id]/versions`

Returns versions newest-first: `{ id, ideaId, versionNumber, title, rawIdea,
problemDescription, targetUsers, changeSummary, createdBy, createdAt }`.

### `GET /api/ideas/[id]/versions/[versionId]`

Returns one version. Scoped by `idea_id`, so a version cannot be read through
another idea's URL. There are no write endpoints for versions; migration 0012
adds a trigger making `idea_versions` immutable even for privileged roles.

## References

Fields mirror `public.references`.

### `POST /api/projects/[id]/references`

Body (strict): `{ title (1..300), sourceType (1..60), sourceUrl? (http/https),
author?, publication?, publishedAt? (YYYY-MM-DD), summary?,
relevanceExplanation?, ideaId? }`.

- At least one real source identifier (`sourceUrl`, `publication` or `author`)
  is required (mirrors `references_has_source_info`).
- `ideaId` must belong to the same project (`404` otherwise).
- New references always start `status: "suggested"`, `origin: "human"`, with no
  approval metadata. `status`, `approvedBy`, `approvedAt`, `origin`, `createdBy`,
  `projectId` are rejected by the strict schema.

### `GET /api/projects/[id]/references`

Query: `page`, `pageSize`, `status`, `ideaId`, `sort`
(`created_at|updated_at|title|status`), `order`.

### `GET /api/references/[id]` · `PATCH /api/references/[id]` · `DELETE /api/references/[id]`

`PATCH` edits bibliographic fields and the `ideaId` link only; it never changes
approval status. Removing the last source identifier is a `422`. `DELETE`
cascades to extracted elements.

### `POST /api/references/[id]/decision`

Body: `{ "decision": "approve" | "reject" }`. The only way to change approval
status: approve sets `status: "approved"`, `approvedBy` = caller,
`approvedAt` = now; reject sets `status: "rejected"` and clears approval
metadata. Requires `content:write`. AI-suggested references cannot be approved
without a human approver (DB trigger).

## Extracted elements

Fields mirror `public.extracted_elements`. The source reference comes from the
route (or listing parent) — never from the body. The element inherits the
reference's project.

### `GET /api/references/[id]/elements`

Query: `page`, `pageSize`, `elementType`, `sort`
(`created_at|updated_at|label|element_type`), `order`. `200 { data, meta }`.

### `POST /api/references/[id]/elements`

Body (strict): `{ label (1..200), elementType? (1..60, default "other"),
content (1..5000), rationale? }`. `201 { data: ExtractedElement }`.

### `GET /api/elements/[id]` · `PATCH /api/elements/[id]` · `DELETE /api/elements/[id]`

`PATCH` updates `label`, `elementType`, `content`, `rationale`. `DELETE` → `204`.

## Integrity enforced in migration 0012

- `idea_versions` immutable (UPDATE/DELETE blocked except FK cascade).
- `ideas`, `references`, `extracted_elements` cannot change `project_id`.
- `references.idea_id` must reference an idea in the same project.
- `extracted_elements.reference_id` must reference a reference in the same project.
- AI-suggested references cannot transition to approved without an approver.

---

# Phase 3C — Concepts, Branching, Decisions & Selection

All endpoints require authentication and use the caller's RLS-enforced client.
Non-members receive `404`; members without `content:read`/`content:write`
receive `403`. Response envelopes and `Cache-Control: private, no-store` are
unchanged.

## Concepts

Fields mirror `public.concepts`. Client-controlled: `title`, `description`,
`differences`, `benefits`, `limitations`, `nextSteps`, `status` (create:
`draft|active`; update: `draft|active|archived`), and optional
`parentConceptId` (same-project concept). Never accepted from the client:
`projectId`, `ideaId`, `createdBy`, `origin`, `approvedBy`, `generation*`.

### `GET /api/ideas/[id]/concepts`

Query: `page`, `pageSize` (1..100), `status`, `sort`
(`created_at|updated_at|title|status`), `order`. `200 { data: Concept[], meta }`.

### `POST /api/ideas/[id]/concepts`

Body (strict): `{ title (1..200), description (1..10000), differences?,
benefits?, limitations?, nextSteps?, status?: "draft"|"active",
parentConceptId? }`. `project_id` is derived from the idea; `created_by` is the
session user. `201 { data: Concept }`. Creating alternatives never modifies
existing concepts.

### `GET /api/concepts/[id]` · `PATCH /api/concepts/[id]` · `DELETE /api/concepts/[id]`

- `PATCH` updates concept fields; `status: "archived"` archives.
- `DELETE` → `204`; **`409 CONFLICT`** when the concept has dependent history
  (branches, child concepts, decisions or selections) — archive instead.

## Branching

### `GET /api/concepts/[id]/branches`

`200 { data: { outgoing: Branch[], incoming: Branch[] } }`.

### `POST /api/concepts/[id]/branches`

Body (strict), exactly one of:
- `{ targetConceptId: uuid }` — link an existing concept in the same project; or
- `{ newConcept: { title, description, differences?, benefits?, limitations?, nextSteps? } }`
  — create a new child concept (`parentConceptId = source`) and link it.

Optional `branchReason` (≤3000). `201 { data: { branch, targetConceptId,
createdConcept } }`.

Rejections: self-branch `422`; duplicate edge `409`; target in another project
or unknown `404`; cycle (e.g. A→B→C→A) `409`. Graph rules are enforced in the
database (migration 0013): same-project endpoints, no self-loop, no duplicate,
no cycle (recursive CTE `private.concept_path_exists`), serialized per project
with `pg_advisory_xact_lock`. Branch rows are append-only.

### `DELETE /api/concepts/[id]/branches/[branchId]`

Removes the branch edge only; the child concept and deeper branches are
preserved. `204`. The branch must originate from the concept in the URL (`404`
otherwise).

## Comparison

### `POST /api/projects/[id]/concepts/compare`

Body (strict): `{ conceptIds: uuid[] }` — 2 to 5 unique concepts in the project.
`200 { data: { projectId, concepts: [{ id, title, description, differences,
benefits, limitations, nextSteps, status, parentConceptId, createdAt,
updatedAt }] } }` in **request order**. Cross-project or unknown ids → `404`;
invalid/duplicate/out-of-range → `422`. Returns stored fields only — no scores
or AI analysis.

## Decisions (append-only)

Fields mirror `public.decisions`. `decided_by` is always the session user;
`title` and `rationale` are required; `outcome` is one of `selected`,
`rejected`, `needs_revision`, `alternative_chosen`, or null.

### `GET /api/concepts/[id]/decisions`

Newest first. `200 { data: Decision[] }`.

### `POST /api/concepts/[id]/decisions`

Body (strict): `{ title (1..200), rationale (1..5000), outcome? }`.
`201 { data: Decision }`. There are no update/delete endpoints; migration 0013
makes decisions append-only even for privileged roles.

### `GET /api/projects/[id]/decisions`

Query: `page`, `pageSize`, `outcome`, `conceptId`, `order` (`asc|desc`).
`200 { data: Decision[], meta }`.

## Concept selection

### `POST /api/concepts/[id]/selection`

Body (strict): `{ reason (1..2000) }`. Appends a `concept_selections` row
(latest row per idea is the current selection) and an accompanying decision
with `outcome: "selected"`. `201 { data: { selection, decision } }`. Competing
concepts are untouched. `concept_selections` is append-only with RLS (members
select, editors insert as themselves).

## Idea deletion policy (changed in Phase 3C)

`DELETE /api/ideas/[id]` is now **owner-only** (`project:delete`) and is
refused with `409 CONFLICT` while the idea has dependent history (concepts,
references or evaluations). Archive with `PATCH { "status": "archived" }`
instead. Deleting an idea with no dependents still removes its version history.

---

# Phase 4B.1 — Idea Analysis

`POST /api/ideas/[id]/analysis` turns one existing idea version into a
structured AI analysis. Analysis runs are **immutable, provenance-pinned, and
always marked as AI suggestions** — the idea and its version history are never
modified.

## `POST /api/ideas/[id]/analysis`

Headers (required):
- `Idempotency-Key`: 8–200 chars of `[A-Za-z0-9._:-]`. A repeated request with
  the same key, user, project and payload never triggers a second paid provider
  call: a completed request is replayed (`200`, `replay: true`); an identical
  request still running returns `409`; reusing a key with a different payload
  returns `409`; a failed request may be retried with the same key.

Body (optional, strict): `{ "ideaVersionId"?: uuid }` — defaults to the idea's
current version. A version that does not belong to the idea is `404`.

Authorization: authenticated, project member with `content:write`
(owner/admin/editor). Viewers `403`; non-members `404` (no existence leak).
Archived ideas are rejected with `409` (restore to `draft`/`active` first).

Limits: `AI_MAX_INPUT_CHARS` (422 before any paid work), per-user/per-project
request quotas, concurrency and estimated-cost budgets (`429 RATE_LIMITED`).
Provider preflight runs before any paid call (missing key, unknown pricing,
missing logging client → `502 AI_UNAVAILABLE`).

`201` (new) / `200` (idempotent replay):

```json
{
  "data": {
    "analysis": {
      "id": "uuid",
      "projectId": "uuid",
      "ideaId": "uuid",
      "ideaVersionId": "uuid",
      "ideaVersionNumber": 1,
      "createdBy": "uuid",
      "analysisType": "idea_analysis",
      "origin": "ai_suggestion",
      "output": {
        "summary": "…",
        "purpose": "…",
        "problemSpace": "…",
        "targetAudience": ["…"],
        "keyCharacteristics": ["…"],
        "potentialStrengths": ["…"],
        "assumptionsToValidate": ["…"],
        "uncertainties": ["…"],
        "explorationQuestions": ["…"],
        "provenance": {
          "providedByUser": ["…"],
          "aiInferences": ["…"],
          "unknowns": ["…"],
          "needsValidation": ["…"]
        }
      },
      "promptId": "idea.analysis",
      "promptVersion": "2.0.0",
      "modelId": "vendor/model-x",
      "requestGroupId": "uuid",
      "corrected": false,
      "reviewStatus": "unreviewed",
      "reviewedBy": null,
      "reviewedAt": null,
      "createdAt": "2026-01-01T00:00:00.000Z"
    },
    "replay": false
  }
}
```

Errors: `401` unauthenticated, `403` viewer, `404` idea/version not found,
`409` archived idea / idempotency in progress / payload conflict, `422`
validation or input-size limit, `429` quota or budget, `502 AI_UNAVAILABLE`
(provider/preflight failure) or `AI_INVALID_OUTPUT` (AI output invalid after at
most one correction attempt), `500` persistence failure (never reported as
saved).

## `GET /api/ideas/[id]/analysis?page=&pageSize=&order=asc|desc`

Lists previous immutable analysis runs for the idea (newest first by default),
paginated with `meta`. Requires `content:read` (any member); non-members `404`.

## Persistence and traceability (migration 0018)

- `idea_analyses`: `id`, `project_id`, `idea_id`, `idea_version_id` (the exact
  analysed snapshot), `created_by`, `analysis_type`, `origin`
  (always `ai_suggestion`), `output` (jsonb), `prompt_id`, `prompt_version`,
  `model_id`, `request_group_id`, `corrected`, `review_status` (starts
  `unreviewed`; human review is a later workflow), `reviewed_by`/`reviewed_at`,
  `created_at`.
- Immutable: trigger blocks UPDATE/DELETE except review metadata and FK
  cascades; unique index on `request_group_id`.
- Lineage (recorded atomically on insert): a `RAW_IDEA` node for the version
  (`idea_versions`) ← `DERIVED_FROM` ← an `ANALYSIS` node (`idea_analyses`),
  both the analysis node and the edge marked `ai_suggestion` / `pending`.
- Idea hard-deletion is refused (`409`) once the idea has analyses.
