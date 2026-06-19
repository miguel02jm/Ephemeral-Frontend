import { z } from "zod";

export const debateStatusSchema = z.enum([
  "GENERATING_SCRIPT",
  "GENERATING_AUDIO",
  "FAILED",
  "COMPLETED",
]);

export const debateSpeakerSchema = z.object({
  speaker_id: z.string(),
  name: z.string(),
  personality: z.string(),
  avatar_file_key: z.string().nullable(),
  voice_file_key: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  user_id: z.string(),
  avatar_download_url: z.string().nullable(),
  voice_download_url: z.string().nullable(),
});

export const debateSchema = z.object({
  debate_id: z.string(),
  title: z.string(),
  speakers: z.array(debateSpeakerSchema),
  website_url: z.string().nullable(),
  status: debateStatusSchema,
  audio_file_key: z.string().nullable(),
  audio_url: z.string().nullable(),
  is_favorite: z.boolean(),
  created_at: z.string(),
  updated_at: z.string().nullable(),
  rag_relevance_threshold: z.number().nullable().optional(),
  rag_hybrid_cosine_weight: z.number().nullable().optional(),
  rag_hybrid_bm25_weight: z.number().nullable().optional(),
  rag_rerank_top_k: z.number().int().nullable().optional(),
  script_temperature: z.number().nullable().optional(),
  chunks_per_speaker: z.number().int().nullable().optional(),
  target_total_words: z.number().int().nullable().optional(),
});

export const toggleFavoriteResponseSchema = debateSchema;

export const debatesListSchema = z.array(debateSchema);

export const deleteDebateResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  debate_id: z.string(),
});

export const interventionSchema = z.object({
  intervention_id: z.string(),
  debate_id: z.string(),
  speaker_id: z.string().nullable(),
  content: z.string(),
  emotion: z.string(),
  intensity: z.number(),
  order: z.number(),
  created_at: z.string(),
});

export const interventionsListSchema = z.array(interventionSchema);

export const sourceSummarySchema = z.object({
	source_id: z.string(),
	name: z.string(),
	source_type: z.string(),
	remote_url: z.string().nullable(),
});

export const speakerSourcesResponseSchema = z.object({
	speaker_id: z.string(),
	speaker_name: z.string(),
	sources: z.array(sourceSummarySchema),
});

export const speakerSourcesListSchema = z.array(speakerSourcesResponseSchema);
