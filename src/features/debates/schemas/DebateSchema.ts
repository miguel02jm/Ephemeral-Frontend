import { z } from "zod";

export const debateStatusSchema = z.enum([
  "PENDING",
  "GENERATING_SCRIPT",
  "GENERATING_AUDIO",
  "PROCESSING",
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
  processing_started_at: z.string().nullable(),
  processing_finished_at: z.string().nullable(),
  audio_file_key: z.string().nullable(),
  audio_url: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string().nullable(),
});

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
