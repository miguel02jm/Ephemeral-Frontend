export interface Source {
  id: number;
  name: string;
  url: string;
  userId: number;
  speakerIds: number[];
  createdAt: string;
  belongsToAllUsersSpeakers: boolean;
}

export interface SourceResponse {
  source_id: number;
  source_name: string;
  source_url: string;
  user_id: number;
  speaker_ids: number[];
  created_at: string;
  belongs_to_all_users_speakers: boolean;
}
