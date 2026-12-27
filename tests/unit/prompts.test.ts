import { describe, expect, it } from "vitest";
import { z } from "zod";
import { ideaAnalysisPrompt } from "@/prompts/idea/idea-analysis.prompt";
import { problemIdentificationPrompt } from "@/prompts/idea/problem-identification.prompt";
import { ideaDnaPrompt } from "@/prompts/idea/idea-dna.prompt";
import { elementExtractionPrompt } from "@/prompts/references/element-extraction.prompt";
import { conceptGenerationPrompt } from "@/prompts/concepts/concept-generation.prompt";
import { conceptComparisonPrompt } from "@/prompts/concepts/concept-comparison.prompt";
import { projectAssistantPrompt } from "@/prompts/assistant/project-assistant.prompt";
import type { PromptDefinition } from "@/prompts/types";

const ALL_PROMPTS: PromptDefinition<z.ZodType>[] = [
  ideaAnalysisPrompt,
  problemIdentificationPrompt,
  ideaDnaPrompt,
  elementExtractionPrompt,
  conceptGenerationPrompt,
  conceptComparisonPrompt,
  projectAssistantPrompt,
];

describe("prompt registry", () => {
  it("every prompt has a unique id and version plus the required metadata", () => {
    const ids = new Set<string>();
    for (const prompt of ALL_PROMPTS) {
      expect(prompt.id).toMatch(/^[a-z]+\.[a-z_]+$/);
      expect(prompt.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(ids.has(prompt.id)).toBe(false);
      ids.add(prompt.id);

      for (const field of ["purpose", "inputSpec", "outputSpec", "limitations", "system"] as const) {
        expect(prompt[field].trim().length).toBeGreaterThan(0);
      }
      expect(prompt.schema).toBeDefined();
      expect(prompt.temperature).toBeGreaterThanOrEqual(0);
      expect(prompt.temperature).toBeLessThanOrEqual(1);
    }
  });

  it("every prompt embeds the shared anti-fabrication and untrusted-data rules", () => {
    for (const prompt of ALL_PROMPTS) {
      expect(prompt.system).toContain("Never invent references");
      expect(prompt.system).toContain("<untrusted_data>");
      expect(prompt.system).toContain("human");
    }
  });

  it("every prompt's Zod schema converts to a JSON Schema object", () => {
    for (const prompt of ALL_PROMPTS) {
      const schema = z.toJSONSchema(prompt.schema) as Record<string, unknown>;
      expect(schema.type).toBe("object");
      expect(schema.properties).toBeDefined();
    }
  });

  it("validates representative structured outputs", () => {
    expect(
      ideaAnalysisPrompt.schema.safeParse({
        summary: "s",
        purpose: "p",
        problemSpace: "ps",
        targetAudience: ["a"],
        keyCharacteristics: ["k"],
        potentialStrengths: ["s"],
        assumptionsToValidate: ["a"],
        uncertainties: ["u"],
        explorationQuestions: ["q"],
        provenance: {
          providedByUser: ["p"],
          aiInferences: ["i"],
          unknowns: ["u"],
          needsValidation: ["n"],
        },
      }).success,
    ).toBe(true);
    expect(ideaAnalysisPrompt.schema.safeParse({ summary: "only" }).success).toBe(false);
    expect(conceptComparisonPrompt.schema.safeParse({ summary: "s", dimensions: [], tradeoffs: [], recommendationNote: "n" }).success).toBe(true);
    expect(projectAssistantPrompt.schema.safeParse({ answer: "a", citations: [], limitations: [] }).success).toBe(true);
  });
});
