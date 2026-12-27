import { z } from "zod";
import { textSchema } from "@/schemas/common.schema";

/**
 * Project schemas. Fields mirror the public.projects table exactly — there is
 * no parallel model. `owner_id` is never accepted from the client: it is
 * always the authenticated user.
 */

export const PROJECT_STATUSES = ["draft", "active", "archived"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export const PROJECT_SORT_FIELDS = [
  "created_at",
  "updated_at",
  "name",
  "status",
] as const;
export type ProjectSortField = (typeof PROJECT_SORT_FIELDS)[number];

export const PROJECT_SORT_ORDERS = ["asc", "desc"] as const;
export type ProjectSortOrder = (typeof PROJECT_SORT_ORDERS)[number];

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

const descriptionSchema = z
  .string()
  .trim()
  .max(5000, "Description must be at most 5000 characters")
  .nullable()
  .optional();

export const createProjectSchema = z
  .object({
    name: textSchema(1, 200, "Project name"),
    description: descriptionSchema,
    // Clients may only create draft or active projects. Archiving is done via
    // PATCH after creation.
    status: z.enum(["draft", "active"]).optional(),
  })
  .strict();

export const updateProjectSchema = z
  .object({
    name: textSchema(1, 200, "Project name").optional(),
    description: descriptionSchema,
    status: z.enum(PROJECT_STATUSES).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const listProjectsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce
      .number()
      .int()
      .min(1)
      .max(MAX_PAGE_SIZE)
      .default(DEFAULT_PAGE_SIZE),
    status: z.enum(PROJECT_STATUSES).optional(),
    sort: z.enum(PROJECT_SORT_FIELDS).default("updated_at"),
    order: z.enum(PROJECT_SORT_ORDERS).default("desc"),
  })
  .strict();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
export type ListProjectsQuery = z.infer<typeof listProjectsQuerySchema>;
