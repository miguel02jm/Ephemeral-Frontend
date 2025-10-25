import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import CreateEpherForm from "./CreateEpherForm";

type View = "create_epher";

export default function EpherModal({
  isOpen,
  setIsOpen,
  initialView = "create_epher",
}: {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  initialView: View;
}) {
  const [view, setView] = useState<View>("create_epher");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
    }
  }, [isOpen, initialView]);

  const closeModal = () => {
    setIsOpen(false);
    setError(null);
  };

  return (
    <>
      <Dialog open={isOpen} onClose={closeModal} className="relative z-50">
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-7xl w-full bg-bg-primary rounded shadow max-h-[90vh] overflow-y-auto"
          >
            <DialogPanel className="p-6">
              {" "}
              {view === "create_epher" && (
                <CreateEpherForm closeModal={closeModal} />
              )}
            </DialogPanel>
          </motion.div>
        </div>
      </Dialog>
    </>
  );
}
