import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useChatStore } from "../../stores/chatStore";
import { useSpeakerStore } from "../../features/speakers/store/speakerStore";
import ButtonRippleEffect from "../shadcn-studio/button/ButtonRippleEffect";
import SourcesCollapsible from "../shadcn-studio/collapsible/SourcesCollapsible";
import { IconPlus } from "@tabler/icons-react";
import type { Source } from "../../features/speakers/types/Source";

interface SourcesContainerProps {
  openModal: () => void;
}

export default function SourcesContainer({ openModal }: SourcesContainerProps) {
  const { t } = useTranslation();

  const getSources = useChatStore((state) => state.getSources);
  const deleteSource = useChatStore((state) => state.deleteSource);
  const speakers = useSpeakerStore((state) => state.speakers);
  const getSpeakers = useSpeakerStore((state) => state.getSpeakers);
  const [sources, setSources] = useState<Source[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      await getSpeakers();
      const { success, data, error } = await getSources();
      if (success && data) {
        setSources(data);
      } else {
        console.error("Error fetching sources:", error);
      }
    };
    fetchData();
  }, [getSources, getSpeakers]);

  const handleDelete = async (id: number) => {
    try {
      const { success, error } = await deleteSource(id);

      if (success) {
        setSources((prev) => prev.filter((source) => source.id !== id));
      } else {
        console.error("Error deleting source:", error);
        // TODO: Mostrar toast o mensaje de error al usuario
      }
    } catch (err) {
      console.error("Error deleting source:", err);
    }
  };

  return (
    <div className="flex flex-col bg-bg-secondary rounded h-full">
      {/* Add Source Button */}
      <div className="p-4 border-b border-text-tertiary/20 flex-shrink-0">
        <ButtonRippleEffect
          onClick={openModal}
          className="w-full px-4 py-2 bg-primary text-text-primary rounded flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
          icon={
            <>
              <IconPlus className="w-5 h-5" />
              <span className="font-medium">
                {t("add_source") || "Add Source"}
              </span>
            </>
          }
        />
      </div>

      {/* Sources List */}
      {sources.length > 0 && speakers.length > 0 ? (
        <div className="flex-1 overflow-y-auto min-h-0">
          <SourcesCollapsible
            speakers={speakers}
            sources={sources}
            onDeleteSource={handleDelete}
          />
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center flex-col gap-3 px-4">
          <p className="font-primary text-text-tertiary text-center text-sm">
            {sources.length === 0
              ? t("sources_initial_description") ||
                "No sources yet. Add your first source!"
              : "Create an Epher first to organize your sources"}
          </p>
        </div>
      )}
    </div>
  );
}
