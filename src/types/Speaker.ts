export interface Speaker {
  speaker_id: number;
  name: string;
  personality: string;
  profile_image?: string | null;
  user_id: number;
  created_at: string;
}
