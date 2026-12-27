import type { ConceptStatus } from "@/schemas/concept.schema";
import type { LineageOrigin } from "@/types/common";

/** Domain types for concepts, branches, decisions and selections. */

export interface Concept {
  id: string;
  projectId: string;
  ideaId: string | null;
  parentConceptId: string | null;
  createdBy: string | null;
  title: string;
  description: string;
  differences: string | null;
  benefits: string | null;
  limitations: string | null;
  nextSteps: string | null;
  status: ConceptStatus;
  origin: LineageOrigin;
  generationModel: string | null;
  generationPromptVersion: string | null;
  generationInstructions: string | null;
  approvedBy: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ConceptListResult {
  concepts: Concept[];
  total: number;
}
