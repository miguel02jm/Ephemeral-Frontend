import { useState, useEffect } from "react";
import ConversationCard from "../cards/ConversationCard";
import { useTranslation } from "react-i18next";
import { useChatStore } from "../../stores/chatStore";
import ButtonRippleEffect from "../shadcn-studio/button/ButtonRippleEffect";
import type { Source } from "../../types/Source";
import { IconPlus } from "@tabler/icons-react";
import { Button } from "@headlessui/react";

interface SourcesContainerProps {
  openModal: () => void;
}

export default function SourcesContainer({ openModal }: SourcesContainerProps) {
  const { t } = useTranslation();
  const [sources, setSources] = useState<Source[]>([]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const getSources = useChatStore((state) => state.getSources);

  useEffect(() => {
    const fetchSources = async () => {
      const { success, data, error } = await getSources();
      if (success && data) {
        setSources(data);
      } else {
        console.error("Error fetching sources:", error);
      }
    };
    fetchSources();
  }, [getSources]);

  const handleEdit = (id: number, currentTitle: string) => {
    setEditingId(id);
    setEditTitle(currentTitle);
    setActiveMenu(null);
  };

  const handleSaveEdit = (id: number) => {
    setSources(
      sources.map((item) =>
        item.id === id ? { ...item, name: editTitle } : item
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
    setSources(sources.filter((src) => src.id !== id));
    setActiveMenu(null);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Add Source Button */}
      <div className="p-4 border-b border-gray-800">
        <ButtonRippleEffect
          onClick={openModal}
          className="w-full px-4 py-2 bg-primary text-text-primary rounded hover:bg-primary/80 flex items-center justify-center gap-2"
          icon={
            <>
              <IconPlus className="w-5 h-5" />
              <span>{t("add_source") || "Add Source"}</span>
            </>
          }
        />
      </div>

      {sources.length > 0 ? (
        <div className="p-4 space-y-3">
          {sources.map((item) => (
            <ConversationCard
              key={item.id}
              id={item.id}
              title={item.name}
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
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-full flex-col gap-3 px-4">
          <p className="text font-primary text-text-tertiary text-center">
            {t("sources_initial_description") ||
              "No sources yet. Add your first source!"}
          </p>
        </div>
      )}
    </div>
  );
}
