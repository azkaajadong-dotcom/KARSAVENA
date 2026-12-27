import { z } from "zod";
import { SHARED_SYSTEM_PREAMBLE } from "@/prompts/shared/system.prompt";
import { SAFETY_AND_PROVENANCE_RULES } from "@/prompts/shared/safety.prompt";
import type { PromptDefinition } from "@/prompts/types";

const problemIdentificationSchema = z
  .object({
    coreProblem: z.string(),
    affectedGroups: z.array(z.string()),
    currentAlternatives: z.array(z.string()),
    assumptions: z.array(z.string()),
    openQuestions: z.array(z.string()),
  })
  .strict();

export type ProblemIdentificationOutput = z.infer<typeof problemIdentificationSchema>;

export const problemIdentificationPrompt: PromptDefinition<typeof problemIdentificationSchema> = {
  id: "idea.problem_identification",
  version: "1.0.0",
  purpose: "Identify the underlying problem, affected groups, alternatives and assumptions.",
  inputSpec: "Idea title, raw idea, optional problem description (untrusted data).",
  outputSpec: "JSON object matching ProblemIdentificationOutput.",
  limitations:
    "Identified problems and assumptions are AI suggestions; the model must not fabricate statistics or sources.",
  system: [
    SHARED_SYSTEM_PREAMBLE,
    "",
    SAFETY_AND_PROVENANCE_RULES,
    "",
    "Task: identify the core problem behind the idea, the affected groups, existing alternatives, explicit assumptions and open questions. Do not invent statistics, sources or user research.",
  ].join("\n"),
  schema: problemIdentificationSchema,
  temperature: 0.2,
};
