import type { IdeaAnalysisOutput } from "@/prompts/idea/idea-analysis.prompt";

/**
 * Domain types for immutable AI idea-analysis runs.
 *
 * An analysis is always an AI-generated suggestion (origin = 'ai_suggestion'),
 * pinned to the exact immutable idea version it analysed, and starts
 * unreviewed. Human acceptance/rejection is a later workflow.
 */

export type IdeaAnalysisReviewStatus =
  | "unreviewed"
  | "accepted"
  | "rejected"
  | "revised";

export interface IdeaAnalysis {
  id: string;
  projectId: string;
  ideaId: string;
  ideaVersionId: string;
  ideaVersionNumber: number | null;
  createdBy: string | null;
  analysisType: "idea_analysis";
  origin: "ai_suggestion";
  output: IdeaAnalysisOutput;
  promptId: string;
  promptVersion: string;
  modelId: string;
  requestGroupId: string | null;
  corrected: boolean;
  reviewStatus: IdeaAnalysisReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
}

export interface IdeaAnalysisListResult {
  analyses: IdeaAnalysis[];
  total: number;
}
