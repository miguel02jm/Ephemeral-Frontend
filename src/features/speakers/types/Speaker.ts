export interface Speaker {
  speaker_id: string;
  name: string;
  personality: string;
  avatar_file_key: string | null;
  voice_file_key: string;
  audio_language: string | null;
  created_at: string;
  updated_at: string;
  user_id: string;
  avatar_download_url: string | null;
  voice_download_url: string | null;
}

export interface CreateSpeakerData {
  name: string;
  personality: string;
  avatar_file_key: string | null;
  voice_file_key: string;
  audio_language: string;
  include_shared_sources: boolean;
}

export interface EditSpeakerData {
  name?: string;
  personality?: string;
  avatar_file_key?: string | null;
  voice_file_key?: string;
  audio_language?: string;
  include_shared_sources?: boolean;
}

export interface SpeakerDeletedResponse {
  status: string;
  message: string;
  speaker_id: string;
}

export interface PresignedUrlResponse {
  presigned_url: string;
  file_key: string;
}

export interface SpeakerAvatarPreviewRequest {
  prompt: string;
}

export interface SpeakerAvatarPreviewResponse {
  technical_prompt: string;
  image_base64: string;
  mime_type: string;
}

export type PresignedUrlRequest =
  | { file_type: "avatar"; content_type: string }
  | { file_type: "voice"; content_type: string };
