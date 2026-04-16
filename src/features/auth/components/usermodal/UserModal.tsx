import { Dialog, DialogPanel } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import DeleteAccountForm from "./DeleteAccountForm";

type View = "delete_account";

interface UserModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  initialView?: View;
}

export default function UserModal({
  isOpen,
  setIsOpen,
  initialView = "delete_account",
}: UserModalProps) {
  const [view] = useState<View>(initialView);

  const closeModal = () => setIsOpen(false);

  const views: Record<View, React.ReactNode> = {
    delete_account: <DeleteAccountForm closeModal={closeModal} />,
  };

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-70">
      <div
        className="fixed inset-0 bg-[#0a0a0a]/80 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel
          as={motion.div}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-md overflow-hidden rounded-none border border-[#E8E8C6]/20 bg-[#252525]/95 p-6 text-[#E8E8C6] shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md md:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.18 }}
            >
              {views[view]}
            </motion.div>
          </AnimatePresence>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
