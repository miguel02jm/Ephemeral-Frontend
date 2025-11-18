import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  MessageRequest,
  MessageResponse,
  Message,
} from "../types/Message";
import type { Conversation, ConversationResponse } from "../types/Conversation";
import type { Source, SourceResponse } from "../types/Source";
import * as chatApi from "../routes/ChatRoutes";

interface ChatState {
  selectedConversationId: number | null;
  setSelectedConversationId: (id: number | null) => void;
  getConversations: () => Promise<{
    success: boolean;
    data?: Conversation[];
    error?: string;
  }>;
  getSources: () => Promise<{
    success: boolean;
    data?: Source[];
    error?: string;
  }>;
  getMessages: (conversationId: number) => Promise<{
    success: boolean;
    data?: Message[];
    error?: string;
  }>;
  sendMessage: (messageData: MessageRequest) => Promise<{
    success: boolean;
    data?: MessageResponse;
    error?: string;
  }>;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      selectedConversationId: null,

      setSelectedConversationId: (id) => set({ selectedConversationId: id }),

      getConversations: async () => {
        try {
          const responseData: ConversationResponse[] =
            await chatApi.getConversations();

          const conversations: Conversation[] = responseData.map((conv) => ({
            id: conv.conversation_id,
            title: conv.topic,
            createdAt: conv.created_at,
            userId: conv.user_id,
          }));

          return { success: true, data: conversations };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Receiving conversations failed",
          };
        }
      },

      getSources: async () => {
        try {
          const responseData: SourceResponse[] = await chatApi.getSources();

          const sources: Source[] = responseData.map((source) => ({
            id: source.source_id,
            name: source.source_name,
            url: source.source_url,
            userId: source.user_id,
            speakerIds: source.speaker_ids,
            createdAt: source.created_at,
          }));

          return { success: true, data: sources };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Receiving sources failed",
          };
        }
      },

      getMessages: async (conversationId: number) => {
        try {
          const responseData: MessageResponse[] = await chatApi.getMessages(
            conversationId
          );

          const messages: Message[] = responseData.map((msg) => ({
            message_id: msg.message_id,
            text: msg.content,
            sender: msg.sender_role === "user" ? "user" : "bot",
            timestamp: new Date(msg.created_at),
            userId: msg.user_id,
            conversationId: msg.conversation_id,
          }));

          return { success: true, data: messages };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Receiving messages failed",
          };
        }
      },

      sendMessage: async (messageData: MessageRequest) => {
        try {
          const responseData = await chatApi.sendMessage(messageData);
          return { success: true, data: responseData };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Sending Message failed",
          };
        }
      },
    }),
    {
      name: "message-storage",
      partialize: (state) => ({
        selectedConversationId: state.selectedConversationId,
      }),
    }
  )
);
