import { AppError, conflict, isAppError, validationError } from "@/lib/errors/app-error";

/**
 * Convert an unexpected database/PostgREST error into an INTERNAL_ERROR whose
 * message is safe to return. The original error is kept only as the internal
 * cause (logged server-side, never serialized to clients).
 */
export function databaseError(operation: string, cause: unknown): AppError {
  return new AppError("INTERNAL_ERROR", "A database error occurred", {
    cause: { operation, cause },
  });
}

/** Extract a Postgres/PostgREST error code from an unknown error value. */
export function errorCodeOf(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

/**
 * Extract the underlying PostgREST error code from a raw error or from the
 * `{ operation, cause }` wrapper stored in an AppError's internal cause.
 */
export function postgrestCodeOf(error: unknown): string | undefined {
  if (isAppError(error)) {
    if (typeof error.cause === "object" && error.cause !== null) {
      return errorCodeOf((error.cause as { cause?: unknown }).cause);
    }
    return undefined;
  }
  return errorCodeOf(error);
}

/**
 * Translate known database integrity errors (from migration 0013 triggers and
 * unique constraints) into safe client-facing AppErrors. Unknown errors are
 * returned unchanged so callers surface them as INTERNAL_ERROR.
 */
const INTEGRITY_ERROR_MAP: Array<{
  pattern: RegExp;
  build: () => AppError;
}> = [
  { pattern: /would create a cycle/i, build: () => conflict("Branch would create a concept cycle") },
  { pattern: /cannot branch into itself/i, build: () => validationError([{ path: "targetConceptId", message: "A concept cannot branch into itself" }]) },
  { pattern: /branch concepts are not available in this project/i, build: () => validationError([{ path: "targetConceptId", message: "Branch concepts must belong to the same project" }]) },
  { pattern: /duplicate key value violates unique constraint "concept_branches_source_target_key"/i, build: () => conflict("This branch already exists") },
  { pattern: /parent concept is not available in this project/i, build: () => validationError([{ path: "parentConceptId", message: "Parent concept must belong to the same project" }]) },
  { pattern: /a concept cannot be its own parent/i, build: () => validationError([{ path: "parentConceptId", message: "A concept cannot be its own parent" }]) },
  { pattern: /concept hierarchy cannot contain a cycle/i, build: () => conflict("Parent relationship would create a cycle") },
  { pattern: /concept idea is not available in this project/i, build: () => validationError([{ path: "ideaId", message: "Idea must belong to the same project" }]) },
  { pattern: /decision concept is not available in this project/i, build: () => validationError([{ path: "conceptId", message: "Concept must belong to the same project" }]) },
  { pattern: /selected concept is not available for this idea/i, build: () => validationError([{ path: "conceptId", message: "Concept must belong to this idea" }]) },
  { pattern: /selection idea is not available in this project/i, build: () => validationError([{ path: "ideaId", message: "Idea must belong to the same project" }]) },
  { pattern: /concept has dependent history and cannot be deleted/i, build: () => conflict("Concept has dependent history and cannot be deleted; archive it instead") },
  { pattern: /idea has dependent history and cannot be deleted/i, build: () => conflict("Idea has dependent history and cannot be deleted; archive it instead") },
  { pattern: /concepts cannot be moved between projects/i, build: () => validationError([{ path: "projectId", message: "Concepts cannot be moved between projects" }]) },
  { pattern: /idea cannot be changed/i, build: () => validationError([{ path: "ideaId", message: "A concept cannot be moved to another idea" }]) },
];

function errorMessageOf(error: unknown): string | undefined {
  if (typeof error === "object" && error !== null && "message" in error) {
    const message = (error as { message?: unknown }).message;
    return typeof message === "string" ? message : undefined;
  }
  return undefined;
}

export function translateIntegrityError(error: unknown): unknown {
  const raw = isAppError(error)
    ? (error.cause as { cause?: unknown } | undefined)?.cause
    : error;
  const message = errorMessageOf(raw);
  if (!message) return error;
  for (const entry of INTEGRITY_ERROR_MAP) {
    if (entry.pattern.test(message)) return entry.build();
  }
  return error;
}
