export type DebateStatus =
	| "PENDING"
	| "GENERATING_SCRIPT"
	| "GENERATING_AUDIO"
	| "PROCESSING"
	| "FAILED"
	| "COMPLETED";

export interface DebateSpeaker {
	speaker_id: string;
	name: string;
	personality: string;
	avatar_file_key: string | null;
	voice_file_key: string;
	created_at: string;
	updated_at: string;
	user_id: string;
	avatar_download_url: string | null;
	voice_download_url: string | null;
}

export interface Debate {
  debate_id: string;
  title: string;
  speakers: DebateSpeaker[];
  website_url: string | null;
  status: DebateStatus;
  processing_started_at: string | null;
  processing_finished_at: string | null;
  audio_file_key: string | null;
  audio_url: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface DeleteDebateResponse {
	status: string;
	message: string;
	debate_id: string;
}

export interface DebateIntervention {
	intervention_id: string;
	debate_id: string;
	speaker_id: string | null;
	content: string;
	emotion: string;
	intensity: number;
	order: number;
	created_at: string;
}
