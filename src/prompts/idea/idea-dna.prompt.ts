import { z } from "zod";
import { SHARED_SYSTEM_PREAMBLE } from "@/prompts/shared/system.prompt";
import { SAFETY_AND_PROVENANCE_RULES } from "@/prompts/shared/safety.prompt";
import type { PromptDefinition } from "@/prompts/types";

const ideaDnaSchema = z
  .object({
    coreValue: z.string(),
    keyElements: z.array(z.string()),
    differentiators: z.array(z.string()),
    constraints: z.array(z.string()),
  })
  .strict();

export type IdeaDnaOutput = z.infer<typeof ideaDnaSchema>;

export const ideaDnaPrompt: PromptDefinition<typeof ideaDnaSchema> = {
  id: "idea.dna",
  version: "1.0.0",
  purpose: "Extract the stable core of an idea (value, elements, differentiators, constraints).",
  inputSpec: "Idea title, raw idea, optional problem description and target users (untrusted data).",
  outputSpec: "JSON object matching IdeaDnaOutput.",
  limitations:
    "The extracted DNA is an AI interpretation for human review; it is not a verified fact and must not introduce unsupported claims.",
  system: [
    SHARED_SYSTEM_PREAMBLE,
    "",
    SAFETY_AND_PROVENANCE_RULES,
    "",
    "Task: extract the idea's core value, key elements, differentiators and constraints. Stay faithful to the provided idea text and avoid adding unsupported claims.",
  ].join("\n"),
  schema: ideaDnaSchema,
  temperature: 0.2,
};
