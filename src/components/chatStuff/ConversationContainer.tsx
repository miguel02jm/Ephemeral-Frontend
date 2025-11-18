import { useState, useEffect } from "react";
import ConversationCard from "../cards/ConversationCard";
import { useChatStore } from "../../stores/chatStore";
import { useTranslation } from "react-i18next";
import type { Conversation } from "../../types/Conversation";

export default function ConversationContainer() {
  const { t } = useTranslation();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const getConversations = useChatStore((state) => state.getConversations);
  const selectedConversationId = useChatStore(
    (state) => state.selectedConversationId
  );
  const setSelectedConversationId = useChatStore(
    (state) => state.setSelectedConversationId
  );

  useEffect(() => {
    const fetchConversations = async () => {
      const { success, data, error } = await getConversations();
      if (success && data) {
        setConversations(data);
      } else {
        console.error("Error fetching conversations:", error);
      }
    };
    fetchConversations();
  }, [getConversations]);

  const handleEdit = (id: number, currentTitle: string) => {
    setEditingId(id);
    setEditTitle(currentTitle);
    setActiveMenu(null);
  };

  const handleSaveEdit = (id: number) => {
    setConversations(
      conversations.map((item) =>
        item.id === id ? { ...item, title: editTitle } : item
      )
    );
    setEditingId(null);
    setEditTitle("");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
  };

  const handleDelete = (id: number) => {
    setConversations(conversations.filter((conv) => conv.id !== id));
    setActiveMenu(null);
    if (selectedConversationId === id) {
      setSelectedConversationId(null);
    }
  };

  const handleSelectConversation = (id: number) => {
    setSelectedConversationId(id);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {conversations.length > 0 ? (
        <div className="p-4 space-y-3">
          {conversations.map((item) => (
            <div
              key={item.id}
              onClick={() => !editingId && handleSelectConversation(item.id)}
              className={`${
                selectedConversationId === item.id ? "ring-2 ring-primary" : ""
              }`}
            >
              <ConversationCard
                id={item.id}
                title={item.title}
                isEditing={editingId === item.id}
                editTitle={editTitle}
                activeMenu={activeMenu}
                onEdit={handleEdit}
                onSaveEdit={handleSaveEdit}
                onCancelEdit={handleCancelEdit}
                onDelete={handleDelete}
                setEditTitle={setEditTitle}
                setActiveMenu={setActiveMenu}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-full flex-col gap-3 px-4">
          <p className="text font-primary text-text-tertiary text-center">
            {t("conversations_initial_description")}
          </p>
        </div>
      )}
    </div>
  );
}
