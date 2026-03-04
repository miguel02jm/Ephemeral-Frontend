export interface Speaker {
  speaker_id: string;
  name: string;
  personality: string;
  avatar_url?: string | null;
  voice_url?: string | null;
  affinities_active: boolean;
  users_id: string;
  created_at: string;
  updated_at: string;
}

export interface CreateSpeakerData {
  name: string;
  personality: string;
  avatar_file_key: string | null;
  voice_file_key: string;        // required by the API
  affinities_active: boolean;
}

export interface EditSpeakerData {
  name?: string;
  personality?: string;
  avatar_file_key?: string | null;
  voice_file_key?: string;
  affinities_active?: boolean;
}

export interface SpeakerDeletedResponse {
  message: string;
  speaker_id: string;
}

export interface PresignedUrlResponse {
  presigned_url: string;
  file_key: string;
}

export type AvatarContentType =
  | "image/jpeg"
  | "image/jpg"
  | "image/png"
  | "image/gif"
  | "image/webp";

export type VoiceContentType =
  | "audio/mpeg"
  | "audio/wave"
  | "audio/ogg"
  | "audio/webm"
  | "audio/mp4"
  | "audio/x-m4a";

export type PresignedUrlRequest =
  | { file_type: "avatar"; content_type: AvatarContentType }
  | { file_type: "voice"; content_type: VoiceContentType };
