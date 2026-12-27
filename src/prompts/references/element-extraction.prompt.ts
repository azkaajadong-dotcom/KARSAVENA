import { z } from "zod";
import { SHARED_SYSTEM_PREAMBLE } from "@/prompts/shared/system.prompt";
import { SAFETY_AND_PROVENANCE_RULES } from "@/prompts/shared/safety.prompt";
import type { PromptDefinition } from "@/prompts/types";

const elementExtractionSchema = z
  .object({
    elements: z
      .array(
        z
          .object({
            label: z.string(),
            elementType: z.string(),
            content: z.string(),
            rationale: z.string(),
            /** Quote or precise pointer to the source passage; never invented. */
            sourceExcerpt: z.string(),
          })
          .strict(),
      )
      .max(30),
  })
  .strict();

export type ElementExtractionOutput = z.infer<typeof elementExtractionSchema>;

export const elementExtractionPrompt: PromptDefinition<typeof elementExtractionSchema> = {
  id: "references.element_extraction",
  version: "1.0.0",
  purpose: "Extract reusable elements from a provided reference's text content.",
  inputSpec:
    "Reference metadata and supplied reference content (untrusted data). Only content actually provided may be used.",
  outputSpec: "JSON object matching ElementExtractionOutput.",
  limitations:
    "The model only extracts from provided content; it must not invent references, URLs, quotations or elements not present in the supplied text.",
  system: [
    SHARED_SYSTEM_PREAMBLE,
    "",
    SAFETY_AND_PROVENANCE_RULES,
    "",
    "Task: extract distinct elements from the provided reference content. For each element give a short label, a type, the content, a rationale and a sourceExcerpt quoted from the provided content. Never invent content that is not present in the supplied text. Return an empty list if the content has nothing extractable.",
  ].join("\n"),
  schema: elementExtractionSchema,
  temperature: 0.1,
};
