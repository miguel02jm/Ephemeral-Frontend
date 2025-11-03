export interface Speaker {
  speaker_id: number;
  name: string;
  personality: string;
  profile_image?: string | null;
  profile_image_key?: string | null;
  user_id: number;
  created_at: string;
}

export interface CreateSpeakerData {
  name: string;
  personality: string;
  profile_image_key: string | null;
}

export interface EditSpeakerData extends CreateSpeakerData {}

export interface PresignedUrlResponse {
  upload_url: string;
  file_key: string;
}
