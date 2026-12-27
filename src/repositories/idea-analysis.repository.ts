import "server-only";
import type { AppSupabaseClient } from "@/lib/supabase/server";
import type { Tables, TablesInsert, Json } from "@/types/database";
import type { IdeaAnalysis, IdeaAnalysisReviewStatus } from "@/types/idea-analysis";
import type { IdeaAnalysisOutput } from "@/prompts/idea/idea-analysis.prompt";
import type { ListIdeaAnalysesQuery } from "@/schemas/idea-analysis.schema";
import { databaseError } from "@/lib/errors/database";

/**
 * Immutable idea-analysis repository.
 *
 * Writes use the caller's authenticated Supabase client: the RLS insert
 * policy requires `can_edit_project(project_id)` and `created_by = auth.uid()`.
 * The database compensates: `idea_analyses_validate` checks same-project /
 * same-idea links, `idea_analyses_protect_mutation` makes rows immutable, and
 * `idea_analyses_record_lineage` records the traceability chain atomically in
 * the same insert. There are deliberately no update/delete functions.
 */

const ANALYSIS_COLUMNS =
  "id, project_id, idea_id, idea_version_id, created_by, analysis_type, origin, output, prompt_id, prompt_version, model_id, request_group_id, corrected, review_status, reviewed_by, reviewed_at, created_at, idea_versions!idea_analyses_idea_version_id_fkey(version_number)";

type AnalysisRow = Tables<"idea_analyses"> & {
  idea_versions: { version_number: number } | null;
};

function mapAnalysis(row: AnalysisRow): IdeaAnalysis {
  return {
    id: row.id,
    projectId: row.project_id,
    ideaId: row.idea_id,
    ideaVersionId: row.idea_version_id,
    ideaVersionNumber: row.idea_versions?.version_number ?? null,
    createdBy: row.created_by,
    analysisType: row.analysis_type as IdeaAnalysis["analysisType"],
    origin: row.origin as IdeaAnalysis["origin"],
    output: row.output as unknown as IdeaAnalysisOutput,
    promptId: row.prompt_id,
    promptVersion: row.prompt_version,
    modelId: row.model_id,
    requestGroupId: row.request_group_id,
    corrected: row.corrected,
    reviewStatus: row.review_status as IdeaAnalysisReviewStatus,
    reviewedBy: row.reviewed_by,
    reviewedAt: row.reviewed_at,
    createdAt: row.created_at,
  };
}

export async function insertIdeaAnalysis(
  supabase: AppSupabaseClient,
  input: Pick<
    TablesInsert<"idea_analyses">,
    | "project_id"
    | "idea_id"
    | "idea_version_id"
    | "created_by"
    | "analysis_type"
    | "output"
    | "prompt_id"
    | "prompt_version"
    | "model_id"
    | "request_group_id"
    | "corrected"
  >,
): Promise<IdeaAnalysis> {
  const { data, error } = await supabase
    .from("idea_analyses")
    .insert({
      ...input,
      output: input.output as unknown as NonNullable<Json>,
      origin: "ai_suggestion",
      review_status: "unreviewed",
    })
    .select(ANALYSIS_COLUMNS)
    .single();

  if (error) throw databaseError("idea_analyses.insert", error);
  return mapAnalysis(data as AnalysisRow);
}

export async function findIdeaAnalysisById(
  supabase: AppSupabaseClient,
  ideaId: string,
  analysisId: string,
): Promise<IdeaAnalysis | null> {
  const { data, error } = await supabase
    .from("idea_analyses")
    .select(ANALYSIS_COLUMNS)
    .eq("idea_id", ideaId)
    .eq("id", analysisId)
    .maybeSingle();

  if (error) throw databaseError("idea_analyses.find", error);
  return data ? mapAnalysis(data as AnalysisRow) : null;
}

export async function listIdeaAnalyses(
  supabase: AppSupabaseClient,
  ideaId: string,
  query: ListIdeaAnalysesQuery,
): Promise<{ analyses: IdeaAnalysis[]; total: number }> {
  const from = (query.page - 1) * query.pageSize;
  const to = from + query.pageSize - 1;

  const { data, error, count } = await supabase
    .from("idea_analyses")
    .select(ANALYSIS_COLUMNS, { count: "exact" })
    .eq("idea_id", ideaId)
    .order("created_at", { ascending: query.order === "asc" })
    .range(from, to);

  if (error) throw databaseError("idea_analyses.list", error);
  return {
    analyses: ((data ?? []) as AnalysisRow[]).map(mapAnalysis),
    total: count ?? 0,
  };
}
