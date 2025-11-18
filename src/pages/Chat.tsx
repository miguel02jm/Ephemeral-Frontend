import { useState, useRef, useEffect } from "react";
import MessagesContainer from "../components/chatMessages/MessagesContainer";
import SecondaryInput from "../components/inputs/SecondaryInput";
import { useTranslation } from "react-i18next";

import type { Message } from "../types/Message";
import { useChatStore } from "../stores/chatStore";
import StuffContainer from "../components/chatStuff/StuffContainer";

export type ModalView =
  | { type: "addSource" }
  | { type: "addText" }
  | { type: "addYoutube" }
  | { type: "addDocument" }
  | { type: "addImage" };

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messageIdCounter = useRef(0);
  const { t } = useTranslation();

  const sendMessage = useChatStore((state) => state.sendMessage);
  const getMessages = useChatStore((state) => state.getMessages);
  const selectedConversationId = useChatStore(
    (state) => state.selectedConversationId
  );

  // Cargar mensajes cuando se selecciona una conversación
  useEffect(() => {
    const loadMessages = async () => {
      if (selectedConversationId) {
        const { success, data, error } = await getMessages(
          selectedConversationId
        );
        if (success && data) {
          setMessages(data);
        } else {
          console.error("Error loading messages:", error);
          setMessages([]);
        }
      } else {
        setMessages([]);
      }
    };
    loadMessages();
  }, [selectedConversationId, getMessages]);

  const triggerBotResponse = async (userText: string) => {
    setIsTyping(true);

    const { success, data, error } = await sendMessage({ text: userText });

    setIsTyping(false);

    if (success && data) {
      const botMessage: Message = {
        message_id: messageIdCounter.current++,
        text: data.content,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } else {
      console.error("Failed to get bot response:", error);
      const errorMessage: Message = {
        message_id: messageIdCounter.current++,
        text: "Lo siento, no pude obtener una respuesta. Inténtalo de nuevo.",
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    }
  };

  useEffect(() => {
    const lastMessage = messages[messages.length - 1];

    if (lastMessage && lastMessage.sender === "user" && !isTyping) {
      triggerBotResponse(lastMessage.text);
    }
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-bg-primary p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-4 w-full">
          {/* Columna principal - Chat */}
          <div className="w-full lg:w-3/4">
            <div className="bg-bg-secondary h-96 sm:h-[28rem] md:h-[32rem] lg:h-[38rem] flex flex-col">
              {/* Contenedor de mensajes */}
              <div className="flex-1 overflow-y-auto p-2 sm:p-3 md:p-4">
                {selectedConversationId ? (
                  <>
                    <MessagesContainer messages={messages} />
                    {isTyping && (
                      <div className="text-text-primary text-sm italic p-2">
                        Bot está escribiendo...
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full flex-col gap-3">
                    <p className="text-4xl font-primary text-text-tertiary">
                      {t("chat_initial_greeting")}
                    </p>
                    <p className="text font-primary text-text-tertiary">
                      Selecciona una conversación para comenzar
                    </p>
                  </div>
                )}
              </div>

              <SecondaryInput
                messages={messages}
                setMessages={setMessages}
                isTyping={isTyping}
                className="w-full"
              />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-bg-secondary rounded h-64 sm:h-80 lg:h-[38rem]">
              <StuffContainer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
