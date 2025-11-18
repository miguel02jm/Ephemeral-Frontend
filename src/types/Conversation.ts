export interface ConversationRequest {
  topic: string;
}

export interface ConversationResponse {
  conversation_id: number;
  topic: string;
  created_at: string;
  user_id?: number;
}

export interface Conversation {
  id: number;
  title: string;
  createdAt: string;
  userId?: number;
}
