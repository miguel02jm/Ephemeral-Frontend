import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import AddSourceForm from "./AddSourceForm";
import AddTextForm from "./AddTextForm";
import AddYoutubeForm from "./AddYoutubeForm";
import AddDocumentForm from "./AddDocumentForm";
import AddImageForm from "./AddImageForm";
import type { ModalView } from "../../../pages/Chat";
import React from "react";

interface ChatModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  view: ModalView | null;
  closeModal: () => void;
}

export default function ChatModal({
  isOpen,
  setIsOpen,
  view,
  closeModal,
}: ChatModalProps) {
  const [currentView, setCurrentView] = React.useState<ModalView | null>(view);

  React.useEffect(() => {
    setCurrentView(view);
  }, [view]);

  const goBack = () => {
    setCurrentView({ type: "addSource" });
  };

  const setView = (newView: ModalView) => {
    setCurrentView(newView);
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
          className="max-w-2xl w-full bg-bg-primary rounded shadow max-h-[90vh] overflow-y-auto"
        >
          <DialogPanel className="p-6">
            {currentView?.type === "addSource" && (
              <AddSourceForm closeModal={closeModal} setView={setView} />
            )}
            {currentView?.type === "addText" && (
              <AddTextForm closeModal={closeModal} goBack={goBack} />
            )}
            {currentView?.type === "addYoutube" && (
              <AddYoutubeForm closeModal={closeModal} goBack={goBack} />
            )}
            {currentView?.type === "addDocument" && (
              <AddDocumentForm closeModal={closeModal} goBack={goBack} />
            )}
            {currentView?.type === "addImage" && (
              <AddImageForm closeModal={closeModal} goBack={goBack} />
            )}
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
