import type { ReferenceStatus } from "@/schemas/reference.schema";
import type { LineageOrigin } from "@/types/common";

/** Domain types for references and extracted elements. */

export interface Reference {
  id: string;
  projectId: string;
  ideaId: string | null;
  createdBy: string | null;
  title: string;
  sourceType: string;
  sourceUrl: string | null;
  author: string | null;
  publication: string | null;
  publishedAt: string | null;
  summary: string | null;
  relevanceExplanation: string | null;
  status: ReferenceStatus;
  origin: LineageOrigin;
  approvedBy: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExtractedElement {
  id: string;
  referenceId: string;
  projectId: string;
  label: string;
  elementType: string;
  content: string;
  rationale: string | null;
  origin: LineageOrigin;
  approvedBy: string | null;
  approvedAt: string | null;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReferenceListResult {
  references: Reference[];
  total: number;
}

export interface ExtractedElementListResult {
  elements: ExtractedElement[];
  total: number;
}
