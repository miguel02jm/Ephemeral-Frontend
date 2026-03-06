import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  MessageRequest,
  MessageResponse,
  Message,
} from "../types/Message";
import type { Conversation, ConversationResponse } from "../types/Conversation";
import type { Source, SourceResponse } from "../features/speakers/types/Source";
import * as chatApi from "../routes/ChatRoutes";

interface ChatState {
  conversations: Conversation[];
  messages: Message[];
  selectedConversationId: number | null;
  selectedSpeakerId: number | null;
  setSelectedConversationId: (id: number | null) => void;
  setSelectedSpeakerId: (id: number | null) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
  loadMessages: (conversationId: number) => Promise<void>;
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
  getPresignedUploadUrl: (fileType: string) => Promise<{
    upload_url: string;
    s3_url: string;
  }>;
  createSource: (sourceData: {
    source_name: string;
    s3_url: string;
    speaker_ids: number[];
  }) => Promise<{
    success: boolean;
    data?: Source;
    error?: string;
  }>;
  deleteSource: (sourceId: number) => Promise<{
    success: boolean;
    error?: string;
  }>;
  getMessages: (conversationId: number) => Promise<{
    success: boolean;
    data?: Message[];
    error?: string;
  }>;
  sendMessage: (
    conversationId: number,
    messageData: MessageRequest,
  ) => Promise<{
    success: boolean;
    data?: MessageResponse;
    error?: string;
  }>;
  createConversation: (topic: string) => Promise<{
    success: boolean;
    data?: Conversation;
    error?: string;
  }>;
  editConversation: (
    conversationId: number,
    topic: string,
  ) => Promise<{
    success: boolean;
    data?: Conversation;
    error?: string;
  }>;
  deleteConversation: (conversationId: number) => Promise<{
    success: boolean;
    error?: string;
  }>;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      conversations: [],
      messages: [],
      selectedConversationId: null,
      selectedSpeakerId: null,

      setSelectedConversationId: (id) => set({ selectedConversationId: id }),

      setSelectedSpeakerId: (id) => set({ selectedSpeakerId: id }),

      setMessages: (messages) => set({ messages }),

      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),

      loadMessages: async (conversationId: number) => {
        const { getMessages } = get();
        const { success, data } = await getMessages(conversationId);
        if (success && data) {
          set({ messages: data });
        } else {
          set({ messages: [] });
        }
      },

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

          set({ conversations });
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
            belongsToAllUsersSpeakers: source.belongs_to_all_users_speakers,
          }));

          return { success: true, data: sources };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Receiving sources failed",
          };
        }
      },

      getPresignedUploadUrl: async (fileType: string) => {
        try {
          const response = await chatApi.getPresignedUploadUrl(fileType);
          return response;
        } catch (err: any) {
          throw new Error(err.message || "Failed to get presigned URL");
        }
      },

      createSource: async (sourceData: {
        source_name: string;
        s3_url: string;
        speaker_ids: number[];
      }) => {
        try {
          const responseData: SourceResponse =
            await chatApi.createSource(sourceData);

          const newSource: Source = {
            id: responseData.source_id,
            name: responseData.source_name,
            url: responseData.source_url,
            userId: responseData.user_id,
            speakerIds: responseData.speaker_ids,
            createdAt: responseData.created_at,
            belongsToAllUsersSpeakers:
              responseData.belongs_to_all_users_speakers,
          };

          return { success: true, data: newSource };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Creating source failed",
          };
        }
      },

      deleteSource: async (sourceId: number) => {
        try {
          await chatApi.deleteSource(sourceId);
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Deleting source failed",
          };
        }
      },

      getMessages: async (conversationId: number) => {
        try {
          const responseData: MessageResponse[] =
            await chatApi.getMessages(conversationId);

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

      sendMessage: async (
        conversationId: number,
        messageData: MessageRequest,
      ) => {
        try {
          const responseData = await chatApi.sendMessage(
            conversationId,
            messageData,
          );
          return { success: true, data: responseData };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Sending Message failed",
          };
        }
      },

      createConversation: async (topic: string) => {
        try {
          const responseData: ConversationResponse =
            await chatApi.createConversation(topic);

          const newConversation: Conversation = {
            id: responseData.conversation_id,
            title: responseData.topic,
            createdAt: responseData.created_at,
            userId: responseData.user_id,
          };

          set((state) => ({
            conversations: [newConversation, ...state.conversations],
            selectedConversationId: newConversation.id,
          }));

          return { success: true, data: newConversation };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Creating Conversation failed",
          };
        }
      },

      editConversation: async (conversationId: number, topic: string) => {
        try {
          await chatApi.editConversation(conversationId, topic);

          set((state) => ({
            conversations: state.conversations.map((conv) =>
              conv.id === conversationId ? { ...conv, title: topic } : conv,
            ),
          }));

          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Editing Conversation failed",
          };
        }
      },

      deleteConversation: async (conversationId: number) => {
        try {
          await chatApi.deleteConversation(conversationId);
          set((state) => ({
            conversations: state.conversations.filter(
              (conv) => conv.id !== conversationId,
            ),
            selectedConversationId:
              state.selectedConversationId === conversationId
                ? null
                : state.selectedConversationId,
          }));
          return { success: true };
        } catch (err: any) {
          return {
            success: false,
            error: err.message || "Deleting Conversation failed",
          };
        }
      },
    }),
    {
      name: "message-storage",
      partialize: (state) => ({
        selectedConversationId: state.selectedConversationId,
        selectedSpeakerId: state.selectedSpeakerId,
      }),
    },
  ),
);
