import { z } from "zod";
import { apiClient } from "@/lib/axios";
import { toApiErrorMessage } from "@/lib/apiError";
import type {
  CreateSpeakerData,
  EditSpeakerData,
  PresignedUrlRequest,
  PresignedUrlResponse,
  SpeakerAvatarPreviewRequest,
  SpeakerAvatarPreviewResponse,
  Speaker,
  SpeakerDeletedResponse,
} from "../types/Speaker";

const speakerApiSchema = z
  .object({
    speaker_id: z.string(),
    name: z.string(),
    personality: z.string(),
    avatar_file_key: z.string().nullable(),
    voice_file_key: z.string(),
    audio_language: z.string().nullable().optional(),
    user_id: z.string(),
    avatar_download_url: z.string().nullable().optional(),
    voice_download_url: z.string().nullable().optional(),
    created_at: z.string(),
    updated_at: z.string(),
  })
  .passthrough();

const speakersListSchema = z.array(speakerApiSchema);

const presignedUploadUrlSchema: z.ZodType<PresignedUrlResponse> = z.object({
  presigned_url: z.string().url(),
  file_key: z.string(),
});

const speakerMutationResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  speaker_id: z.string(),
});

const speakerAvatarPreviewResponseSchema: z.ZodType<SpeakerAvatarPreviewResponse> =
  z.object({
    technical_prompt: z.string(),
    image_base64: z.string().min(1),
    mime_type: z.string().min(1),
  });

function mapSpeaker(apiSpeaker: z.infer<typeof speakerApiSchema>): Speaker {
  return {
    speaker_id: apiSpeaker.speaker_id,
    name: apiSpeaker.name,
    personality: apiSpeaker.personality,
    avatar_file_key: apiSpeaker.avatar_file_key,
    voice_file_key: apiSpeaker.voice_file_key,
    audio_language: apiSpeaker.audio_language ?? null,
    created_at: apiSpeaker.created_at,
    updated_at: apiSpeaker.updated_at,
    user_id: apiSpeaker.user_id,
    avatar_download_url: apiSpeaker.avatar_download_url ?? null,
    voice_download_url: apiSpeaker.voice_download_url ?? null,
  };
}

export async function getSpeakerUploadUrl(request: PresignedUrlRequest) {
  try {
    const response = await apiClient.post("/speakers/files/upload-url", request);
    return presignedUploadUrlSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to get upload URL"));
  }
}

export async function generateSpeakerAvatarPreview(
  request: SpeakerAvatarPreviewRequest,
) {
  try {
    const response = await apiClient.post(
      "/speakers/generate-avatar-preview",
      request,
    );
    return speakerAvatarPreviewResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(
      toApiErrorMessage(error, "Failed to generate speaker avatar preview"),
    );
  }
}

export async function getSpeakers() {
  try {
    const response = await apiClient.get("/speakers/list-speakers");
    const parsed = speakersListSchema.parse(response.data);
    return parsed.map(mapSpeaker);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to fetch speakers"));
  }
}

export async function createSpeaker(speakerData: CreateSpeakerData) {
  try {
    const payload = {
      name: speakerData.name,
      personality: speakerData.personality,
      avatar_file_key: speakerData.avatar_file_key,
      voice_file_key: speakerData.voice_file_key,
      audio_language: speakerData.audio_language,
      include_shared_sources: speakerData.include_shared_sources,
    };

    const response = await apiClient.post("/speakers/create-speaker", payload);
    return speakerMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to create speaker"));
  }
}

export async function editSpeaker(speakerId: string, speakerData: EditSpeakerData) {
  try {
    const payload = {
      ...(speakerData.name !== undefined && { name: speakerData.name }),
      ...(speakerData.personality !== undefined && {
        personality: speakerData.personality,
      }),
      ...(speakerData.avatar_file_key !== undefined && {
        avatar_file_key: speakerData.avatar_file_key,
      }),
      ...(speakerData.voice_file_key !== undefined && {
        voice_file_key: speakerData.voice_file_key,
      }),
      ...(speakerData.audio_language !== undefined && {
        audio_language: speakerData.audio_language,
      }),
      ...(speakerData.include_shared_sources !== undefined && {
        include_shared_sources: speakerData.include_shared_sources,
      }),
    };

    const response = await apiClient.patch(
      `/speakers/edit-speaker/${speakerId}`,
      payload,
    );

    return speakerMutationResponseSchema.parse(response.data);
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to edit speaker"));
  }
}

export async function deleteSpeaker(speakerId: string) {
  try {
    const response = await apiClient.delete(`/speakers/delete-speaker/${speakerId}`);
    const parsed = speakerMutationResponseSchema.parse(response.data);

    const result: SpeakerDeletedResponse = {
      status: parsed.status,
      message: parsed.message,
      speaker_id: parsed.speaker_id,
    };

    return result;
  } catch (error) {
    throw new Error(toApiErrorMessage(error, "Failed to delete speaker"));
  }
}

export interface SpeakerRelationship {
  relationship_id: string;
  other_speaker_id: string;
  other_speaker_name: string;
  affinity_score: number;
  tension_level: number;
  episodic_memory: Array<{
    date: string;
    debate_id: string;
    summary: string;
  }>;
}

const speakerRelationshipSchema = z.object({
  relationship_id: z.string().uuid(),
  other_speaker_id: z.string().uuid(),
  other_speaker_name: z.string(),
  affinity_score: z.number().min(-100).max(100),
  tension_level: z.number().min(0).max(100),
  episodic_memory: z.array(
    z.object({
      date: z.string(),
      debate_id: z.string(),
      summary: z.string(),
    })
  ),
});

const speakerRelationshipsListSchema = z.array(speakerRelationshipSchema);

export async function getSpeakerRelationships(speakerId: string) {
  try {
    const response = await apiClient.get(
      `/speakers/${speakerId}/relationships`
    );
    const parsed = speakerRelationshipsListSchema.parse(response.data);
    return parsed;
  } catch (error) {
    throw new Error(
      toApiErrorMessage(error, "Failed to fetch speaker relationships")
    );
  }
}
