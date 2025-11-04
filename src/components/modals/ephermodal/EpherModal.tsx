// src/components/modals/ephermodal/EpherModal.tsx
import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import CreateEpherForm from "./CreateEpherForm";
import EditEpherForm from "./EditEpherForm";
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
  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <motion.div
          key={view?.type}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="max-w-7xl w-full bg-bg-primary rounded shadow max-h-[90vh] overflow-y-auto"
        >
          <DialogPanel className="p-6">
            {view?.type === "create" && (
              <CreateEpherForm closeModal={closeModal} />
            )}

            {view?.type === "edit" && (
              <EditEpherForm closeModal={closeModal} speaker={view.speaker} />
            )}
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
