import { Dialog, DialogPanel } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

import EpherForm from "./CreateEpherForm";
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

  const views: Partial<Record<ModalView["type"], React.ReactNode>> = {
    create: <EpherForm closeModal={closeModal} />,
    edit: <EpherForm closeModal={closeModal} speaker={speaker} />,
  };

  const currentContent = currentView ? views[currentView.type] : null;

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
      <div
        className="fixed inset-0 bg-retro-scrim/65 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-7xl max-h-[95vh] overflow-y-auto rounded-none border border-retro-ink/20 bg-retro-canvas/95 text-retro-ink shadow-retro-panel backdrop-blur-md"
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
