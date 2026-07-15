export type SourceType = "file" | "remote";
export type ProcessingStatus = "PENDING" | "PROCESSING" | "SUCCEEDED" | "FAILED";

export interface SourceSummary {
  source_id: string;
  name: string;
  source_type: "file" | "remote";
  is_shared: boolean;
  associated_speaker_id: string | null;
  processing_status?: ProcessingStatus;
}

export type Source = SourceSummary;

export interface SourceFileUploadUrlResponse {
  presigned_url: string;
  file_key: string;
}

export interface CreateSourceData {
  name: string;
  file_key: string;
  is_shared?: boolean;
  speaker_id?: string | null;
}

export interface RemoteSourceData {
  url: string;
  name: string;
  is_shared?: boolean;
  speaker_id?: string | null;
}

export interface SourceCreateResponse {
  status: string;
  message: string;
  source_id: string;
}

export interface UpdateSourceData {
  name?: string;
}

export interface SourceUpdateResponse {
  status: string;
  message: string;
  source_id: string;
}

export interface SourceDeleteResponse {
  status: string;
  message: string;
  source_id: string;
}

export type SourceDeleteScope = "speaker" | "global";

export type PresignedUrlResponseSource = SourceFileUploadUrlResponse;
