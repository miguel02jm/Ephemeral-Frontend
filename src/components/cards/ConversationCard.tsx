import { useState } from "react";
import { IconEdit, IconTrash, IconCheck, IconX } from "@tabler/icons-react";
import type { Conversation } from "../../types/Conversation";
import { useChatStore } from "../../stores/chatStore";

interface ConversationCardProps {
  conversation: Conversation;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ConversationCard({
  conversation,
  isSelected,
  onSelect,
}: ConversationCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(conversation.title);

  const editConversation = useChatStore((state) => state.editConversation);
  const deleteConversation = useChatStore((state) => state.deleteConversation);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.stopPropagation();

    if (editedTitle.trim() === "") {
      setEditedTitle(conversation.title);
      setIsEditing(false);
      return;
    }

    const { success, error } = await editConversation(
      conversation.id,
      editedTitle
    );

    if (success) {
      setIsEditing(false);
    } else {
      console.error("Error editing conversation:", error);
      setEditedTitle(conversation.title);
    }
  };

  const handleCancel = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditedTitle(conversation.title);
    setIsEditing(false);
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();

    const { success, error } = await deleteConversation(conversation.id);

    if (!success) {
      console.error("Error deleting conversation:", error);
    }
  };

  return (
    <div
      onClick={onSelect}
      className={`p-3 rounded cursor-pointer transition-all duration-200 ${
        isSelected
          ? "bg-primary/20 border-2 border-primary"
          : "bg-bg-primary hover:bg-bg-primary/80 border-2 border-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        {isEditing ? (
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave(e as any);
              if (e.key === "Escape") handleCancel(e as any);
            }}
            className="flex-1 bg-bg-secondary border border-text-tertiary/30 rounded px-2 py-1 text-text-primary text-sm focus:outline-none focus:border-primary"
            autoFocus
          />
        ) : (
          <h3 className="flex-1 text-text-primary font-medium text-sm truncate">
            {conversation.title}
          </h3>
        )}

        <div className="flex gap-1">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-1 hover:bg-primary/20 rounded transition-colors"
              >
                <IconCheck className="w-4 h-4 text-green-500" />
              </button>
              <button
                onClick={handleCancel}
                className="p-1 hover:bg-primary/20 rounded transition-colors"
              >
                <IconX className="w-4 h-4 text-red-500" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className="p-1 hover:bg-primary/20 rounded transition-colors"
              >
                <IconEdit className="w-4 h-4 text-text-secondary" />
              </button>
              <button
                onClick={handleDelete}
                className="p-1 hover:bg-primary/20 rounded transition-colors"
              >
                <IconTrash className="w-4 h-4 text-text-secondary" />
              </button>
            </>
          )}
        </div>
      </div>

      <p className="text-text-tertiary text-xs mt-1">
        {new Date(conversation.createdAt).toLocaleDateString()}
      </p>
    </div>
  );
}
