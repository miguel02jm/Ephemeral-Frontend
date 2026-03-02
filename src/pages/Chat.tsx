import { useEffect, useRef } from "react";
import { IconMessage } from "@tabler/icons-react";
import MessagesContainer from "../components/chatMessages/MessagesContainer";
import SecondaryInput from "../components/SecondaryInput";
import { useTranslation } from "react-i18next";

import type { Message } from "../types/Message";
import { useChatStore } from "../stores/chatStore";
import StuffContainer from "../components/chatStuff/StuffContainer";
import { useUserStore } from "../features/auth/store/userStore";
import DropdownMenuDemo from "../components/shadcn-studio/dropdown-menu/DropdownMenuSpeakerSwitcher";

export type ModalView =
  | { type: "addSource" }
  | { type: "addText" }
  | { type: "addYoutube" }
  | { type: "addDocument" }
  | { type: "addImage" };

export default function Chat() {
  const { t } = useTranslation();
  const skipLoadRef = useRef(false);

  const messages = useChatStore((state) => state.messages);
  const conversations = useChatStore((state) => state.conversations);
  const loadMessages = useChatStore((state) => state.loadMessages);
  const addMessage = useChatStore((state) => state.addMessage);
  const setMessages = useChatStore((state) => state.setMessages);
  const sendMessage = useChatStore((state) => state.sendMessage);
  const selectedConversationId = useChatStore(
    (state) => state.selectedConversationId,
  );
  const createConversation = useChatStore((state) => state.createConversation);
  const user = useUserStore((state) => state.user);

  useEffect(() => {
    if (skipLoadRef.current) {
      skipLoadRef.current = false;
      return;
    }

    if (selectedConversationId) {
      loadMessages(selectedConversationId);
    } else {
      setMessages([]);
    }
  }, [selectedConversationId]);

  const handleSendMessage = async (userText: string) => {
    let conversationId = selectedConversationId;

    if (!conversationId) {
      skipLoadRef.current = true;
      const { success, data } = await createConversation("Nueva conversación");
      if (success && data) {
        conversationId = data.id;
        setMessages([]);
      } else {
        skipLoadRef.current = false;
        return;
      }
    }

    const userMessage: Message = {
      message_id: Date.now(),
      text: userText,
      sender: "user",
      timestamp: new Date(),
      userId: user?.user_id ?? 0,
      conversationId: conversationId,
    };

    addMessage(userMessage);

    const { success, data } = await sendMessage(conversationId, {
      content: userText,
    });

    if (success && data) {
      const botMessage: Message = {
        message_id: data.message_id || Date.now() + 1,
        text: data.content,
        sender: "bot",
        timestamp: new Date(data.created_at || new Date()),
        userId: data.user_id,
        conversationId: data.conversation_id,
      };
      addMessage(botMessage);
    } else {
      const errorMessage: Message = {
        message_id: Date.now() + 1,
        text: "Lo siento, no pude obtener una respuesta. Inténtalo de nuevo.",
        sender: "bot",
        timestamp: new Date(),
        userId: user?.user_id || 0,
        conversationId: conversationId,
      };
      addMessage(errorMessage);
    }
  };

  return (
    <div className="flex flex-row bg-bg-primary p-3 gap-4 h-screen">
      <div className="lg:w-3/4 bg-bg-secondary flex flex-col rounded h-full">
        {/* Header */}
        {selectedConversationId && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-text-tertiary/20 flex-shrink-0">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <IconMessage className="w-5 h-5 text-primary flex-shrink-0" />
              <h2 className="text-lg font-primary text-text-primary truncate">
                {conversations.find((c) => c.id === selectedConversationId)
                  ?.title || "Conversación"}
              </h2>
            </div>
            <DropdownMenuDemo />
          </div>
        )}

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto border-b border-text-tertiary min-h-0">
          {selectedConversationId || messages.length > 0 ? (
            <MessagesContainer messages={messages} />
          ) : (
            <div className="flex items-center justify-center h-full px-4">
              <p className="text-4xl font-primary text-text-tertiary text-center">
                {t("chat_initial_greeting")}
              </p>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex-shrink-0">
          <SecondaryInput onSendMessage={handleSendMessage} isTyping={false} />
        </div>
      </div>

      <div className="lg:w-1/4 h-full">
        <StuffContainer />
      </div>
    </div>
  );
}
