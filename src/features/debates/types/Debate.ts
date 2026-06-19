export type DebateStatus =
	| "GENERATING_SCRIPT"
	| "GENERATING_AUDIO"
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
  audio_file_key: string | null;
  audio_url: string | null;
  audio_generation_progress?: {
    intervention_index: number;
    total_interventions: number;
  };
  is_favorite: boolean;
  created_at: string;
  updated_at: string | null;
  rag_relevance_threshold?: number | null;
  rag_hybrid_cosine_weight?: number | null;
  rag_hybrid_bm25_weight?: number | null;
  rag_rerank_top_k?: number | null;
  script_temperature?: number | null;
  chunks_per_speaker?: number | null;
  target_total_words?: number | null;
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

export interface DebateStatusEvent {
	type: "status";
	debate_id: string;
	status: DebateStatus;
	updated_at: string;
}

export interface DebateProgressEvent {
	type: "audio_generation_progress";
	debate_id: string;
	intervention_index: number;
	total_interventions: number;
}

export interface InterventionsAvailableEvent {
	type: "interventions_available";
	debate_id: string;
}

export type DebateStreamEvent =
	| DebateStatusEvent
	| DebateProgressEvent
	| InterventionsAvailableEvent;

export interface SourceSummary {
	source_id: string;
	name: string;
	source_type: string;
	remote_url: string | null;
}

export interface SpeakerSourcesResponse {
	speaker_id: string;
	speaker_name: string;
	sources: SourceSummary[];
}
