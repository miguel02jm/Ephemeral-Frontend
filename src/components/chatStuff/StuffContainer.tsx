import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ConversationContainer from "./ConversationContainer";
import SourcesContainer from "./SourcesContainer";
import ChatModal from "../modals/chatmodal/ChatModal";
import type { ModalView } from "../../pages/Chat";

const sections = ["CONVERSATIONS", "SOURCES"];

export default function StuffContainer() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState<ModalView | null>(null);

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
      <div className="bg-[#1a1a1a] text-white h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
          <button
            onClick={goToPrevSection}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Previous section"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-sm font-medium tracking-wider text-gray-300">
            {sections[currentSection]}
          </h2>
          <button
            onClick={goToNextSection}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Next section"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {currentSection === 0 ? (
          <ConversationContainer />
        ) : (
          <SourcesContainer openModal={openModal} />
        )}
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
