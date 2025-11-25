export interface MessageResponse {
  message_id: number;
  content: string;
  sender_role: string;
  created_at: string;
  user_id: number;
  conversation_id: number;
}

export interface Message {
  message_id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  userId: number;
  conversationId: number;
}

export interface MessageRequest {
  content: string;
}
