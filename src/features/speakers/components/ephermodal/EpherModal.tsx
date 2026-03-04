import { Dialog, DialogPanel } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import EpherForm from "./CreateEpherForm";
import EpherKnowledgeForm from "./EpherKnowledgeForm";
import AddSourceForm from "../../../../components/modals/chatmodal/AddSourceForm";
import AddTextForm from "../../../../components/modals/chatmodal/AddTextForm";
import AddYoutubeForm from "../../../../components/modals/chatmodal/AddYoutubeForm";
import AddDocumentForm from "../../../../components/modals/chatmodal/AddDocumentForm";
import AddImageForm from "../../../../components/modals/chatmodal/AddImageForm";
import type { ModalView } from "../../types/ModalView";

interface EpherModalProps {
  isOpen: boolean;
  view: ModalView | null;
  closeModal: () => void;
}

export default function EpherModal({
  isOpen,
  view,
  closeModal,
}: EpherModalProps) {
  const [currentView, setCurrentView] = useState<ModalView | null>(view);

  useEffect(() => {
    if (view) setCurrentView(view);
  }, [view]);

  const speaker =
    currentView && "speaker" in currentView ? currentView.speaker : undefined;

  const props = {
    closeModal,
    switchView: setCurrentView,
    speaker,
  };

  const goBack = () => {
    if (speaker) setCurrentView({ type: "knowledge", speaker });
  };

  const handleSetView = (newView: any) => {
    if (speaker) setCurrentView({ ...newView, speaker });
  };

  const views: Partial<Record<ModalView["type"], React.ReactNode>> = {
    create: <EpherForm closeModal={props.closeModal} />,
    edit: <EpherForm closeModal={props.closeModal} speaker={speaker} />,
    knowledge: speaker ? (
      <EpherKnowledgeForm
        closeModal={props.closeModal}
        speaker={speaker}
        setView={handleSetView}
      />
    ) : null,
    addSource: (
      <AddSourceForm closeModal={props.closeModal} setView={handleSetView} />
    ),
    addText: <AddTextForm closeModal={props.closeModal} goBack={goBack} />,
    addYoutube: (
      <AddYoutubeForm closeModal={props.closeModal} goBack={goBack} />
    ),
    addDocument: (
      <AddDocumentForm closeModal={props.closeModal} goBack={goBack} />
    ),
    addImage: <AddImageForm closeModal={props.closeModal} goBack={goBack} />,
  };

  const currentContent = currentView ? views[currentView.type] : null;

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-7xl bg-card rounded shadow max-h-[95vh] overflow-y-auto"
        >
          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView?.type}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.15 }}
              >
                {currentContent}
              </motion.div>
            </AnimatePresence>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
