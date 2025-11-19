import { Dialog, DialogPanel } from "@headlessui/react";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import EditProfileForm from "./EditProfileForm";
import DeleteAccountForm from "./DeleteAccountForm";
import ViewProfileForm from "./ViewProfileForm";

type View = "view_profile" | "edit_profile" | "delete_account";

export default function UserModal({
  isOpen,
  setIsOpen,
  initialView = "view_profile",
}: {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  initialView?: View;
}) {
  const [view, setView] = useState<View>("view_profile");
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
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-5xl w-full bg-bg-primary p-6 md:p-8 rounded shadow max-h-[90vh] overflow-y-auto"
          >
            <DialogPanel>
              {view === "view_profile" && (
                <ViewProfileForm closeModal={closeModal} setView={setView} />
              )}
              {view === "edit_profile" && (
                <EditProfileForm closeModal={closeModal} setView={setView} />
              )}
              {view === "delete_account" && (
                <DeleteAccountForm closeModal={closeModal} />
              )}
            </DialogPanel>
          </motion.div>
        </div>
      </Dialog>
    </>
  );
}
