import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import EpherForm from "./EpherForm";
import EpherKnowledgeForm from "./EpherKnowledgeForm";
import AddSourceForm from "../chatmodal/AddSourceForm";
import AddTextForm from "../chatmodal/AddTextForm";
import AddYoutubeForm from "../chatmodal/AddYoutubeForm";
import AddDocumentForm from "../chatmodal/AddDocumentForm";
import AddImageForm from "../chatmodal/AddImageForm";
import type { ModalView } from "../../../pages/Ephers";

interface EpherModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  view: ModalView | null;
  closeModal: () => void;
}

export default function EpherModal({
  isOpen,
  setIsOpen,
  view,
  closeModal,
}: EpherModalProps) {
  const [currentView, setCurrentView] = useState<ModalView | null>(view);

  // Sincronizar currentView con view cuando cambie desde fuera
  useEffect(() => {
    if (view) {
      setCurrentView(view);
    }
  }, [view]);

  const goBack = () => {
    if (currentView && "speaker" in currentView) {
      setCurrentView({ type: "knowledge", speaker: currentView.speaker });
    }
  };

  const handleSetView = (newView: any) => {
    if (currentView && "speaker" in currentView) {
      setCurrentView({ ...newView, speaker: currentView.speaker });
    }
  };

  const renderContent = () => {
    if (!currentView) return null;

    switch (currentView.type) {
      case "knowledge":
        return (
          <EpherKnowledgeForm
            closeModal={closeModal}
            speaker={currentView.speaker}
            setView={handleSetView}
          />
        );

      case "addSource":
        return (
          <AddSourceForm closeModal={closeModal} setView={handleSetView} />
        );

      case "addText":
        return <AddTextForm closeModal={closeModal} goBack={goBack} />;

      case "addYoutube":
        return <AddYoutubeForm closeModal={closeModal} goBack={goBack} />;

      case "addDocument":
        return <AddDocumentForm closeModal={closeModal} goBack={goBack} />;

      case "addImage":
        return <AddImageForm closeModal={closeModal} goBack={goBack} />;

      case "create":
      case "edit":
        return (
          <EpherForm
            closeModal={closeModal}
            speaker={
              currentView.type === "edit" ? currentView.speaker : undefined
            }
          />
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <motion.div
          key={currentView?.type}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-7xl w-full bg-card rounded shadow max-h-[95vh] overflow-y-auto"
        >
          <DialogPanel className="p-6">{renderContent()}</DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
