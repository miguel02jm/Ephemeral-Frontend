export interface Source {
  source_id: string;
  name: string;
  file_key: string;
  is_shared: boolean;
  created_at: string;
  updated_at: string;
  users_id: string;
  presigned_download_url: string;
  associated_speaker_id: string | null;
}

export interface CreateSourceData {
  name: string;
  file_key: string;
  is_shared: boolean;
  speaker_id: string | null;
}

export interface UpdateSourceData {
  name?: string;
  is_shared?: boolean;
  speaker_id?: string;
}

export interface PresignedUrlResponseSource {
  presigned_url: string;
  file_key: string;
}
