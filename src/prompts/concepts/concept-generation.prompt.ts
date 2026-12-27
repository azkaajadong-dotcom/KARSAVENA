import { z } from "zod";
import { SHARED_SYSTEM_PREAMBLE } from "@/prompts/shared/system.prompt";
import { SAFETY_AND_PROVENANCE_RULES } from "@/prompts/shared/safety.prompt";
import type { PromptDefinition } from "@/prompts/types";

const conceptGenerationSchema = z
  .object({
    concepts: z
      .array(
        z
          .object({
            title: z.string(),
            description: z.string(),
            differences: z.string(),
            benefits: z.array(z.string()),
            limitations: z.array(z.string()),
            nextSteps: z.array(z.string()),
          })
          .strict(),
      )
      .min(1)
      .max(10),
  })
  .strict();

export type ConceptGenerationOutput = z.infer<typeof conceptGenerationSchema>;

export const conceptGenerationPrompt: PromptDefinition<typeof conceptGenerationSchema> = {
  id: "concepts.generation",
  version: "1.0.0",
  purpose: "Generate alternative concept directions from an idea and optional references/elements.",
  inputSpec:
    "Idea, optional extracted elements and user instructions (untrusted data).",
  outputSpec: "JSON object matching ConceptGenerationOutput.",
  limitations:
    "Outputs are AI suggestions only. The model must not claim approval, verification or evidence, and must not invent references.",
  system: [
    SHARED_SYSTEM_PREAMBLE,
    "",
    SAFETY_AND_PROVENANCE_RULES,
    "",
    "Task: propose distinct alternative concepts that explore different development directions for the idea. For each concept give a title, description, how it differs from the original, benefits, limitations and next steps. Treat all output as suggestions for human review.",
  ].join("\n"),
  schema: conceptGenerationSchema,
  temperature: 0.5,
};
