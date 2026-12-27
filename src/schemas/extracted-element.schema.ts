import { z } from "zod";
import { textSchema } from "@/schemas/common.schema";
import { DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE } from "@/schemas/project.schema";

/**
 * Extracted element schemas. Fields mirror public.extracted_elements exactly.
 *
 * The source reference is always a route parameter or the parent reference
 * of the listing route — never accepted from the client body. An element
 * always belongs to the same project as its reference (DB trigger).
 */

export const ELEMENT_SORT_FIELDS = [
  "created_at",
  "updated_at",
  "label",
  "element_type",
] as const;

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be at most ${max} characters`)
    .nullable()
    .optional();

export const createExtractedElementSchema = z
  .object({
    label: textSchema(1, 200, "Label"),
    elementType: textSchema(1, 60, "Element type").optional(),
    content: textSchema(1, 5000, "Content"),
    rationale: optionalText(3000, "Rationale"),
  })
  .strict();

export const updateExtractedElementSchema = z
  .object({
    label: textSchema(1, 200, "Label").optional(),
    elementType: textSchema(1, 60, "Element type").optional(),
    content: textSchema(1, 5000, "Content").optional(),
    rationale: optionalText(3000, "Rationale"),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field must be provided",
  });

export const listElementsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce
      .number()
      .int()
      .min(1)
      .max(MAX_PAGE_SIZE)
      .default(DEFAULT_PAGE_SIZE),
    elementType: z.string().trim().min(1).max(60).optional(),
    sort: z.enum(ELEMENT_SORT_FIELDS).default("created_at"),
    order: z.enum(["asc", "desc"]).default("asc"),
  })
  .strict();

export type CreateExtractedElementInput = z.infer<
  typeof createExtractedElementSchema
>;
export type UpdateExtractedElementInput = z.infer<
  typeof updateExtractedElementSchema
>;
export type ListElementsQuery = z.infer<typeof listElementsQuerySchema>;
