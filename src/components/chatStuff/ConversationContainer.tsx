import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useChatStore } from "../../stores/chatStore";
import ButtonRippleEffect from "../shadcn-studio/button/ButtonRippleEffect";
import ConversationCard from "../cards/ConversationCard";
import { IconPlus } from "@tabler/icons-react";

export default function ConversationContainer() {
  const { t } = useTranslation();

  const conversations = useChatStore((state) => state.conversations);
  const getConversations = useChatStore((state) => state.getConversations);
  const selectedConversationId = useChatStore(
    (state) => state.selectedConversationId
  );
  const setSelectedConversationId = useChatStore(
    (state) => state.setSelectedConversationId
  );

  useEffect(() => {
    getConversations();
  }, [getConversations]);

  const handleCreateConversation = () => {
    setSelectedConversationId(null);
  };

  const handleSelectConversation = (id: number) => {
    setSelectedConversationId(id);
  };

  return (
    <div className="flex flex-col bg-bg-secondary rounded h-full">
      {/* Add Conversation Button */}
      <div className="p-4 border-b border-text-tertiary/20 flex-shrink-0">
        <ButtonRippleEffect
          onClick={handleCreateConversation}
          className="w-full px-4 py-2 bg-primary text-text-primary rounded flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
          icon={
            <>
              <IconPlus className="w-5 h-5" />
              <span className="font-medium">
                {t("add_conversation") || "Nueva Conversación"}
              </span>
            </>
          }
        />
      </div>

      {/* Conversations List */}
      {conversations.length > 0 ? (
        <div className="p-3 space-y-2 overflow-y-auto min-h-0">
          {conversations.map((conversation) => (
            <ConversationCard
              key={conversation.id}
              conversation={conversation}
              isSelected={selectedConversationId === conversation.id}
              onSelect={() => handleSelectConversation(conversation.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center flex-col gap-3 px-4">
          <p className="font-primary text-text-tertiary text-center text-sm">
            {t("conversations_initial_description") ||
              "No hay conversaciones aún. ¡Comienza una nueva!"}
          </p>
        </div>
      )}
    </div>
  );
}
