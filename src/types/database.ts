
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "activity_logs": {
                  Row: {
                    "action": string,"actor_id": string | null,"created_at": string,"entity_id": string | null,"entity_type": string | null,"id": string,"metadata": NonNullable<Json>,"project_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "action": string,"actor_id"?: string | null,"created_at"?: string,"entity_id"?: string | null,"entity_type"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"project_id": string
                  }
                  Update: {
                    "action"?: string,"actor_id"?: string | null,"created_at"?: string,"entity_id"?: string | null,"entity_type"?: string | null,"id"?: string,"metadata"?: NonNullable<Json>,"project_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "activity_logs_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "activity_logs_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"ai_idempotency_keys": {
                  Row: {
                    "created_at": string,"error_code": string | null,"expires_at": string,"id": string,"idempotency_key": string,"project_id": string | null,"request_hash": string,"response": Json | null,"scope": string,"status": string,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"error_code"?: string | null,"expires_at": string,"id"?: string,"idempotency_key": string,"project_id"?: string | null,"request_hash": string,"response"?: Json | null,"scope": string,"status"?: string,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"error_code"?: string | null,"expires_at"?: string,"id"?: string,"idempotency_key"?: string,"project_id"?: string | null,"request_hash"?: string,"response"?: Json | null,"scope"?: string,"status"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_idempotency_keys_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ai_idempotency_keys_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"ai_quota_reservations": {
                  Row: {
                    "created_at": string,"expires_at": string,"feature_name": string,"id": string,"project_id": string | null,"reserved_cost_usd": number,"settled_cost_usd": number | null,"status": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"expires_at"?: string,"feature_name": string,"id"?: string,"project_id"?: string | null,"reserved_cost_usd"?: number,"settled_cost_usd"?: number | null,"status"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"expires_at"?: string,"feature_name"?: string,"id"?: string,"project_id"?: string | null,"reserved_cost_usd"?: number,"settled_cost_usd"?: number | null,"status"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_quota_reservations_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ai_quota_reservations_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"ai_usage_logs": {
                  Row: {
                    "attempt_index": number,"created_at": string,"duration_ms": number | null,"error_code": string | null,"estimated_cost": number | null,"fallback_from_model": string | null,"fallback_used": boolean,"feature_name": string,"finished_at": string | null,"id": string,"input_tokens": number | null,"model_id": string,"output_tokens": number | null,"pricing_version": string | null,"project_id": string | null,"prompt_id": string | null,"prompt_version": string | null,"provider_request_id": string | null,"request_group_id": string | null,"request_status": Database["public"]['Enums']["ai_request_status"],"retry_count": number,"started_at": string,"task_tier": string | null,"total_tokens": number | null,"user_id": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "attempt_index"?: number,"created_at"?: string,"duration_ms"?: number | null,"error_code"?: string | null,"estimated_cost"?: number | null,"fallback_from_model"?: string | null,"fallback_used"?: boolean,"feature_name": string,"finished_at"?: string | null,"id"?: string,"input_tokens"?: number | null,"model_id": string,"output_tokens"?: number | null,"pricing_version"?: string | null,"project_id"?: string | null,"prompt_id"?: string | null,"prompt_version"?: string | null,"provider_request_id"?: string | null,"request_group_id"?: string | null,"request_status": Database["public"]['Enums']["ai_request_status"],"retry_count"?: number,"started_at"?: string,"task_tier"?: string | null,"total_tokens"?: number | null,"user_id"?: string | null
                  }
                  Update: {
                    "attempt_index"?: number,"created_at"?: string,"duration_ms"?: number | null,"error_code"?: string | null,"estimated_cost"?: number | null,"fallback_from_model"?: string | null,"fallback_used"?: boolean,"feature_name"?: string,"finished_at"?: string | null,"id"?: string,"input_tokens"?: number | null,"model_id"?: string,"output_tokens"?: number | null,"pricing_version"?: string | null,"project_id"?: string | null,"prompt_id"?: string | null,"prompt_version"?: string | null,"provider_request_id"?: string | null,"request_group_id"?: string | null,"request_status"?: Database["public"]['Enums']["ai_request_status"],"retry_count"?: number,"started_at"?: string,"task_tier"?: string | null,"total_tokens"?: number | null,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_usage_logs_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ai_usage_logs_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"blueprints": {
                  Row: {
                    "content": NonNullable<Json>,"created_at": string,"created_by": string | null,"generation_model": string | null,"generation_prompt_version": string | null,"generation_type": Database["public"]['Enums']["blueprint_generation_type"],"id": string,"project_id": string,"source_generated_at": string,"title": string,"updated_at": string,"version": number
                  }
                  ComputedFields: never
                  Insert: {
                    "content": NonNullable<Json>,"created_at"?: string,"created_by"?: string | null,"generation_model"?: string | null,"generation_prompt_version"?: string | null,"generation_type"?: Database["public"]['Enums']["blueprint_generation_type"],"id"?: string,"project_id": string,"source_generated_at"?: string,"title": string,"updated_at"?: string,"version"?: number
                  }
                  Update: {
                    "content"?: NonNullable<Json>,"created_at"?: string,"created_by"?: string | null,"generation_model"?: string | null,"generation_prompt_version"?: string | null,"generation_type"?: Database["public"]['Enums']["blueprint_generation_type"],"id"?: string,"project_id"?: string,"source_generated_at"?: string,"title"?: string,"updated_at"?: string,"version"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "blueprints_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "blueprints_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"comments": {
                  Row: {
                    "author_id": string,"body": string,"created_at": string,"id": string,"parent_comment_id": string | null,"project_id": string,"target_id": string,"target_type": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "author_id": string,"body": string,"created_at"?: string,"id"?: string,"parent_comment_id"?: string | null,"project_id": string,"target_id": string,"target_type": string,"updated_at"?: string
                  }
                  Update: {
                    "author_id"?: string,"body"?: string,"created_at"?: string,"id"?: string,"parent_comment_id"?: string | null,"project_id"?: string,"target_id"?: string,"target_type"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "comments_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "comments_parent_comment_id_fkey"
      columns: ["parent_comment_id"]
isOneToOne: false
      referencedRelation: "comments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "comments_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"concept_branches": {
                  Row: {
                    "branch_reason": string | null,"created_at": string,"created_by": string | null,"id": string,"project_id": string,"source_concept_id": string,"target_concept_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "branch_reason"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"project_id": string,"source_concept_id": string,"target_concept_id": string
                  }
                  Update: {
                    "branch_reason"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"project_id"?: string,"source_concept_id"?: string,"target_concept_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "concept_branches_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_branches_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_branches_source_concept_id_fkey"
      columns: ["source_concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_branches_target_concept_id_fkey"
      columns: ["target_concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    }
                  ]
                },"concept_selections": {
                  Row: {
                    "concept_id": string,"created_at": string,"id": string,"idea_id": string,"project_id": string,"reason": string,"selected_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "concept_id": string,"created_at"?: string,"id"?: string,"idea_id": string,"project_id": string,"reason": string,"selected_by"?: string | null
                  }
                  Update: {
                    "concept_id"?: string,"created_at"?: string,"id"?: string,"idea_id"?: string,"project_id"?: string,"reason"?: string,"selected_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "concept_selections_concept_id_fkey"
      columns: ["concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_selections_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_selections_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concept_selections_selected_by_fkey"
      columns: ["selected_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"concepts": {
                  Row: {
                    "approved_at": string | null,"approved_by": string | null,"benefits": string | null,"created_at": string,"created_by": string | null,"description": string,"differences": string | null,"generation_instructions": string | null,"generation_model": string | null,"generation_prompt_version": string | null,"id": string,"idea_id": string | null,"limitations": string | null,"next_steps": string | null,"origin": Database["public"]['Enums']["lineage_origin"],"parent_concept_id": string | null,"project_id": string,"status": Database["public"]['Enums']["concept_status"],"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"benefits"?: string | null,"created_at"?: string,"created_by"?: string | null,"description": string,"differences"?: string | null,"generation_instructions"?: string | null,"generation_model"?: string | null,"generation_prompt_version"?: string | null,"id"?: string,"idea_id"?: string | null,"limitations"?: string | null,"next_steps"?: string | null,"origin"?: Database["public"]['Enums']["lineage_origin"],"parent_concept_id"?: string | null,"project_id": string,"status"?: Database["public"]['Enums']["concept_status"],"title": string,"updated_at"?: string
                  }
                  Update: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"benefits"?: string | null,"created_at"?: string,"created_by"?: string | null,"description"?: string,"differences"?: string | null,"generation_instructions"?: string | null,"generation_model"?: string | null,"generation_prompt_version"?: string | null,"id"?: string,"idea_id"?: string | null,"limitations"?: string | null,"next_steps"?: string | null,"origin"?: Database["public"]['Enums']["lineage_origin"],"parent_concept_id"?: string | null,"project_id"?: string,"status"?: Database["public"]['Enums']["concept_status"],"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "concepts_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concepts_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concepts_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concepts_parent_concept_id_fkey"
      columns: ["parent_concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "concepts_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"decisions": {
                  Row: {
                    "concept_id": string | null,"created_at": string,"decided_at": string,"decided_by": string | null,"id": string,"outcome": string | null,"project_id": string,"rationale": string,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "concept_id"?: string | null,"created_at"?: string,"decided_at"?: string,"decided_by"?: string | null,"id"?: string,"outcome"?: string | null,"project_id": string,"rationale": string,"title": string
                  }
                  Update: {
                    "concept_id"?: string | null,"created_at"?: string,"decided_at"?: string,"decided_by"?: string | null,"id"?: string,"outcome"?: string | null,"project_id"?: string,"rationale"?: string,"title"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "decisions_concept_id_fkey"
      columns: ["concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "decisions_decided_by_fkey"
      columns: ["decided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "decisions_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"evaluations": {
                  Row: {
                    "concept_id": string | null,"content": string,"created_at": string,"created_by": string | null,"data_classification": Database["public"]['Enums']["data_classification"],"evaluation_type": Database["public"]['Enums']["evaluation_type"],"id": string,"idea_id": string | null,"project_id": string,"score": number | null,"source_model": string | null,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "concept_id"?: string | null,"content": string,"created_at"?: string,"created_by"?: string | null,"data_classification": Database["public"]['Enums']["data_classification"],"evaluation_type": Database["public"]['Enums']["evaluation_type"],"id"?: string,"idea_id"?: string | null,"project_id": string,"score"?: number | null,"source_model"?: string | null,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "concept_id"?: string | null,"content"?: string,"created_at"?: string,"created_by"?: string | null,"data_classification"?: Database["public"]['Enums']["data_classification"],"evaluation_type"?: Database["public"]['Enums']["evaluation_type"],"id"?: string,"idea_id"?: string | null,"project_id"?: string,"score"?: number | null,"source_model"?: string | null,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "evaluations_concept_id_fkey"
      columns: ["concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evaluations_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evaluations_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evaluations_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"evidence_records": {
                  Row: {
                    "collected_at": string,"collected_by": string | null,"concept_id": string | null,"created_at": string,"description": string,"evaluation_id": string | null,"evidence_type": Database["public"]['Enums']["evidence_type"],"id": string,"project_id": string,"provenance": string,"source_url": string | null,"title": string,"updated_at": string,"verification_status": Database["public"]['Enums']["evidence_verification_status"],"verified_at": string | null,"verified_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "collected_at"?: string,"collected_by"?: string | null,"concept_id"?: string | null,"created_at"?: string,"description": string,"evaluation_id"?: string | null,"evidence_type"?: Database["public"]['Enums']["evidence_type"],"id"?: string,"project_id": string,"provenance": string,"source_url"?: string | null,"title": string,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["evidence_verification_status"],"verified_at"?: string | null,"verified_by"?: string | null
                  }
                  Update: {
                    "collected_at"?: string,"collected_by"?: string | null,"concept_id"?: string | null,"created_at"?: string,"description"?: string,"evaluation_id"?: string | null,"evidence_type"?: Database["public"]['Enums']["evidence_type"],"id"?: string,"project_id"?: string,"provenance"?: string,"source_url"?: string | null,"title"?: string,"updated_at"?: string,"verification_status"?: Database["public"]['Enums']["evidence_verification_status"],"verified_at"?: string | null,"verified_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "evidence_records_collected_by_fkey"
      columns: ["collected_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evidence_records_concept_id_fkey"
      columns: ["concept_id"]
isOneToOne: false
      referencedRelation: "concepts"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evidence_records_evaluation_id_fkey"
      columns: ["evaluation_id"]
isOneToOne: false
      referencedRelation: "evaluations"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evidence_records_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "evidence_records_verified_by_fkey"
      columns: ["verified_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"extracted_elements": {
                  Row: {
                    "approved_at": string | null,"approved_by": string | null,"content": string,"created_at": string,"created_by": string | null,"element_type": string,"id": string,"label": string,"origin": Database["public"]['Enums']["lineage_origin"],"project_id": string,"rationale": string | null,"reference_id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"content": string,"created_at"?: string,"created_by"?: string | null,"element_type"?: string,"id"?: string,"label": string,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id": string,"rationale"?: string | null,"reference_id": string,"updated_at"?: string
                  }
                  Update: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"content"?: string,"created_at"?: string,"created_by"?: string | null,"element_type"?: string,"id"?: string,"label"?: string,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id"?: string,"rationale"?: string | null,"reference_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "extracted_elements_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "extracted_elements_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "extracted_elements_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "extracted_elements_reference_id_fkey"
      columns: ["reference_id"]
isOneToOne: false
      referencedRelation: "references"
      referencedColumns: ["id"]
    }
                  ]
                },"idea_analyses": {
                  Row: {
                    "analysis_type": string,"corrected": boolean,"created_at": string,"created_by": string | null,"id": string,"idea_id": string,"idea_version_id": string,"model_id": string,"origin": Database["public"]['Enums']["lineage_origin"],"output": NonNullable<Json>,"project_id": string,"prompt_id": string,"prompt_version": string,"request_group_id": string | null,"review_status": string,"reviewed_at": string | null,"reviewed_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "analysis_type"?: string,"corrected"?: boolean,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id": string,"idea_version_id": string,"model_id": string,"origin"?: Database["public"]['Enums']["lineage_origin"],"output": NonNullable<Json>,"project_id": string,"prompt_id": string,"prompt_version": string,"request_group_id"?: string | null,"review_status"?: string,"reviewed_at"?: string | null,"reviewed_by"?: string | null
                  }
                  Update: {
                    "analysis_type"?: string,"corrected"?: boolean,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id"?: string,"idea_version_id"?: string,"model_id"?: string,"origin"?: Database["public"]['Enums']["lineage_origin"],"output"?: NonNullable<Json>,"project_id"?: string,"prompt_id"?: string,"prompt_version"?: string,"request_group_id"?: string | null,"review_status"?: string,"reviewed_at"?: string | null,"reviewed_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "idea_analyses_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "idea_analyses_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "idea_analyses_idea_version_id_fkey"
      columns: ["idea_version_id"]
isOneToOne: false
      referencedRelation: "idea_versions"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "idea_analyses_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "idea_analyses_reviewed_by_fkey"
      columns: ["reviewed_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"idea_versions": {
                  Row: {
                    "change_summary": string | null,"created_at": string,"created_by": string | null,"id": string,"idea_id": string,"problem_description": string | null,"raw_idea": string,"target_users": string | null,"title": string,"version_number": number
                  }
                  ComputedFields: never
                  Insert: {
                    "change_summary"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id": string,"problem_description"?: string | null,"raw_idea": string,"target_users"?: string | null,"title": string,"version_number": number
                  }
                  Update: {
                    "change_summary"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id"?: string,"problem_description"?: string | null,"raw_idea"?: string,"target_users"?: string | null,"title"?: string,"version_number"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "idea_versions_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "idea_versions_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    }
                  ]
                },"ideas": {
                  Row: {
                    "analysis": Json | null,"analysis_generated_at": string | null,"analysis_model": string | null,"analysis_prompt_version": string | null,"created_at": string,"created_by": string | null,"current_version": number,"id": string,"problem_description": string | null,"project_id": string,"raw_idea": string,"status": Database["public"]['Enums']["idea_status"],"target_users": string | null,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "analysis"?: Json | null,"analysis_generated_at"?: string | null,"analysis_model"?: string | null,"analysis_prompt_version"?: string | null,"created_at"?: string,"created_by"?: string | null,"current_version"?: number,"id"?: string,"problem_description"?: string | null,"project_id": string,"raw_idea": string,"status"?: Database["public"]['Enums']["idea_status"],"target_users"?: string | null,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "analysis"?: Json | null,"analysis_generated_at"?: string | null,"analysis_model"?: string | null,"analysis_prompt_version"?: string | null,"created_at"?: string,"created_by"?: string | null,"current_version"?: number,"id"?: string,"problem_description"?: string | null,"project_id"?: string,"raw_idea"?: string,"status"?: Database["public"]['Enums']["idea_status"],"target_users"?: string | null,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ideas_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ideas_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"lineage_edges": {
                  Row: {
                    "actor_id": string | null,"approval_status": Database["public"]['Enums']["approval_status"],"approved_at": string | null,"approved_by": string | null,"created_at": string,"edge_type": Database["public"]['Enums']["lineage_edge_type"],"id": string,"label": string | null,"metadata": NonNullable<Json>,"origin": Database["public"]['Enums']["lineage_origin"],"project_id": string,"source_node_id": string,"target_node_id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_id"?: string | null,"approval_status"?: Database["public"]['Enums']["approval_status"],"approved_at"?: string | null,"approved_by"?: string | null,"created_at"?: string,"edge_type": Database["public"]['Enums']["lineage_edge_type"],"id"?: string,"label"?: string | null,"metadata"?: NonNullable<Json>,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id": string,"source_node_id": string,"target_node_id": string,"updated_at"?: string
                  }
                  Update: {
                    "actor_id"?: string | null,"approval_status"?: Database["public"]['Enums']["approval_status"],"approved_at"?: string | null,"approved_by"?: string | null,"created_at"?: string,"edge_type"?: Database["public"]['Enums']["lineage_edge_type"],"id"?: string,"label"?: string | null,"metadata"?: NonNullable<Json>,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id"?: string,"source_node_id"?: string,"target_node_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "lineage_edges_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_edges_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_edges_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_edges_source_node_id_fkey"
      columns: ["source_node_id"]
isOneToOne: false
      referencedRelation: "lineage_nodes"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_edges_target_node_id_fkey"
      columns: ["target_node_id"]
isOneToOne: false
      referencedRelation: "lineage_nodes"
      referencedColumns: ["id"]
    }
                  ]
                },"lineage_nodes": {
                  Row: {
                    "actor_id": string | null,"approval_status": Database["public"]['Enums']["approval_status"],"approved_at": string | null,"approved_by": string | null,"created_at": string,"description": string | null,"id": string,"label": string,"metadata": NonNullable<Json>,"node_type": Database["public"]['Enums']["lineage_node_type"],"origin": Database["public"]['Enums']["lineage_origin"],"project_id": string,"ref_id": string | null,"ref_table": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_id"?: string | null,"approval_status"?: Database["public"]['Enums']["approval_status"],"approved_at"?: string | null,"approved_by"?: string | null,"created_at"?: string,"description"?: string | null,"id"?: string,"label": string,"metadata"?: NonNullable<Json>,"node_type": Database["public"]['Enums']["lineage_node_type"],"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id": string,"ref_id"?: string | null,"ref_table"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "actor_id"?: string | null,"approval_status"?: Database["public"]['Enums']["approval_status"],"approved_at"?: string | null,"approved_by"?: string | null,"created_at"?: string,"description"?: string | null,"id"?: string,"label"?: string,"metadata"?: NonNullable<Json>,"node_type"?: Database["public"]['Enums']["lineage_node_type"],"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id"?: string,"ref_id"?: string | null,"ref_table"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "lineage_nodes_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_nodes_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "lineage_nodes_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "avatar_url": string | null,"created_at": string,"display_name": string,"id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name": string,"id": string,"updated_at"?: string
                  }
                  Update: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string,"id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"project_members": {
                  Row: {
                    "created_at": string,"id": string,"invited_by": string | null,"project_id": string,"role": Database["public"]['Enums']["project_role"],"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"id"?: string,"invited_by"?: string | null,"project_id": string,"role"?: Database["public"]['Enums']["project_role"],"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"id"?: string,"invited_by"?: string | null,"project_id"?: string,"role"?: Database["public"]['Enums']["project_role"],"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "project_members_invited_by_fkey"
      columns: ["invited_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "project_members_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "project_members_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"projects": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"name": string,"owner_id": string,"status": Database["public"]['Enums']["project_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name": string,"owner_id": string,"status"?: Database["public"]['Enums']["project_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"name"?: string,"owner_id"?: string,"status"?: Database["public"]['Enums']["project_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "projects_owner_id_fkey"
      columns: ["owner_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"references": {
                  Row: {
                    "approved_at": string | null,"approved_by": string | null,"author": string | null,"created_at": string,"created_by": string | null,"id": string,"idea_id": string | null,"origin": Database["public"]['Enums']["lineage_origin"],"project_id": string,"publication": string | null,"published_at": string | null,"relevance_explanation": string | null,"source_type": string,"source_url": string | null,"status": Database["public"]['Enums']["reference_status"],"summary": string | null,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"author"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id"?: string | null,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id": string,"publication"?: string | null,"published_at"?: string | null,"relevance_explanation"?: string | null,"source_type": string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["reference_status"],"summary"?: string | null,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "approved_at"?: string | null,"approved_by"?: string | null,"author"?: string | null,"created_at"?: string,"created_by"?: string | null,"id"?: string,"idea_id"?: string | null,"origin"?: Database["public"]['Enums']["lineage_origin"],"project_id"?: string,"publication"?: string | null,"published_at"?: string | null,"relevance_explanation"?: string | null,"source_type"?: string,"source_url"?: string | null,"status"?: Database["public"]['Enums']["reference_status"],"summary"?: string | null,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "references_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "references_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "references_idea_id_fkey"
      columns: ["idea_id"]
isOneToOne: false
      referencedRelation: "ideas"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "references_project_id_fkey"
      columns: ["project_id"]
isOneToOne: false
      referencedRelation: "projects"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "begin_ai_idempotency":
{ Args: { "p_key": string,"p_lease_seconds": number,"p_project_id": string,"p_request_hash": string,"p_scope": string,"p_user_id": string }; Returns: {
              "record_id": string,"response": Json,"state": string
            }[]
                           },
"complete_ai_quota":
{ Args: { "p_reservation_id": string,"p_settled_cost_usd"?: number,"p_status": string }; Returns: boolean
                           },
"consume_ai_quota":
{ Args: { "p_concurrent_limit": number,"p_feature_name": string,"p_lease_seconds": number,"p_project_daily_budget_usd"?: number,"p_project_daily_limit": number,"p_project_id": string,"p_reserved_cost_usd"?: number,"p_user_daily_budget_usd"?: number,"p_user_daily_limit": number,"p_user_id": string }; Returns: {
              "allowed": boolean,"reason": string,"reservation_id": string
            }[]
                           },
"finish_ai_idempotency":
{ Args: { "p_error_code": string,"p_record_id": string,"p_response": Json,"p_retention_seconds": number,"p_status": string }; Returns: boolean
                           }
          }
          Enums: {
            "ai_request_status": "success"|"error"|"timeout"|"rate_limited"|"invalid_output"|"started","approval_status": "pending"|"approved"|"rejected","blueprint_generation_type": "ai"|"manual","concept_status": "draft"|"active"|"archived","data_classification": "verified_fact"|"user_provided"|"assumption"|"ai_prediction","evaluation_type": "feasibility"|"user_feedback"|"testing"|"risk"|"sustainability"|"improvement","evidence_type": "user_test"|"measurement"|"external_source"|"observation"|"other","evidence_verification_status": "unverified"|"verified"|"disputed","idea_status": "draft"|"active"|"archived","lineage_edge_type": "DERIVED_FROM"|"INSPIRED_BY"|"EXTRACTED_FROM"|"TRANSFORMED_INTO"|"SELECTED_AS"|"VALIDATED_BY"|"CONTRIBUTED_TO","lineage_node_type": "RAW_IDEA"|"REFERENCE"|"EXTRACTED_ELEMENT"|"TRANSFORMATION"|"CONCEPT"|"DECISION"|"EVIDENCE"|"EVALUATION"|"OUTCOME"|"ANALYSIS","lineage_origin": "human"|"ai_suggestion","project_role": "owner"|"admin"|"editor"|"viewer","project_status": "draft"|"active"|"archived","reference_status": "suggested"|"approved"|"rejected"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "ai_request_status": ["success", "error", "timeout", "rate_limited", "invalid_output", "started"],"approval_status": ["pending", "approved", "rejected"],"blueprint_generation_type": ["ai", "manual"],"concept_status": ["draft", "active", "archived"],"data_classification": ["verified_fact", "user_provided", "assumption", "ai_prediction"],"evaluation_type": ["feasibility", "user_feedback", "testing", "risk", "sustainability", "improvement"],"evidence_type": ["user_test", "measurement", "external_source", "observation", "other"],"evidence_verification_status": ["unverified", "verified", "disputed"],"idea_status": ["draft", "active", "archived"],"lineage_edge_type": ["DERIVED_FROM", "INSPIRED_BY", "EXTRACTED_FROM", "TRANSFORMED_INTO", "SELECTED_AS", "VALIDATED_BY", "CONTRIBUTED_TO"],"lineage_node_type": ["RAW_IDEA", "REFERENCE", "EXTRACTED_ELEMENT", "TRANSFORMATION", "CONCEPT", "DECISION", "EVIDENCE", "EVALUATION", "OUTCOME", "ANALYSIS"],"lineage_origin": ["human", "ai_suggestion"],"project_role": ["owner", "admin", "editor", "viewer"],"project_status": ["draft", "active", "archived"],"reference_status": ["suggested", "approved", "rejected"]
          }
        }
} as const
