import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ConversationContainer from "./ConversationContainer";
import SourcesContainer from "./SourcesContainer";
import ChatModal from "../modals/chatmodal/ChatModal";

export default function StuffContainer() {
  const { t } = useTranslation();
  const [currentSection, setCurrentSection] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState<{ type: string } | null>(null);

  const sections = [
    { key: "conversations", label: t("conversations") || "CONVERSATIONS" },
    { key: "sources", label: t("sources") || "SOURCES" },
  ];

  const goToPrevSection = () =>
    setCurrentSection((prev) => (prev - 1 + sections.length) % sections.length);
  const goToNextSection = () =>
    setCurrentSection((prev) => (prev + 1) % sections.length);

  const openModal = () => {
    setModalView({ type: "addSource" });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalView(null);
  };

  return (
    <>
      <div className="bg-bg-secondary text-text-primary rounded h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-text-tertiary flex-shrink-0">
          <button
            onClick={goToPrevSection}
            className="p-2 hover:bg-gray-800 rounded"
            aria-label="Previous section"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text font-primary text-text-primary uppercase">
            {sections[currentSection].label}
          </h2>
          <button
            onClick={goToNextSection}
            className="p-2 hover:bg-gray-800 rounded"
            aria-label="Next section"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-h-0">
          {sections[currentSection].key === "conversations" ? (
            <ConversationContainer />
          ) : (
            <SourcesContainer openModal={openModal} />
          )}
        </div>
      </div>

      <ChatModal
        isOpen={isModalOpen}
        setIsOpen={setIsModalOpen}
        view={modalView}
        closeModal={closeModal}
      />
    </>
  );
}
