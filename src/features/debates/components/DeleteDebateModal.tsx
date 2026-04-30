import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";
import { useTranslation, Trans } from "react-i18next";

import { useDeleteDebateMutation } from "../api/mutations";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import ErrorMessage from "@/components/ErrorMessage";
import type { Debate } from "../../types/Debate";

interface DeleteDebateModalProps {
  isOpen: boolean;
  debate: Debate | null;
  onClose: () => void;
}

export default function DeleteDebateModal({
  isOpen,
  debate,
  onClose,
}: DeleteDebateModalProps) {
  const { t } = useTranslation();
  const deleteDebateMutation = useDeleteDebateMutation();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!debate) return;
    setIsDeleting(true);
    setError(null);

    try {
      await deleteDebateMutation.mutateAsync(debate.debate_id);
      onClose();
    } catch (err: any) {
      setError(err.message || t("debates.delete_debate_failed"));
    }

    setIsDeleting(false);
  };

  const handleClose = () => {
    if (isDeleting) return;
    setError(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
        >
          <DialogPanel className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
                {t("debates.delete_debate")}
              </DialogTitle>
            </div>

            <p className="font-body text-sm text-text-secondary">
              <Trans
                i18nKey="debates.delete_debate_confirmation"
                values={{ title: debate?.title }}
                components={{
                  strong: <span className="font-bold text-foreground" />,
                }}
              />
            </p>

            {error && <ErrorMessage message={error} />}

            <div className="flex justify-end gap-3 mt-2">
              <RippleEffectButton
                text={isDeleting ? t("debates.deleting") : t("debates.delete")}
                onClick={handleConfirm}
                disabled={isDeleting}
                className="h-14 rounded-md border border-rose-400/40 bg-rose-500/10 px-8 py-4 text-base font-heading font-black uppercase tracking-widest text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200"
              />
            </div>
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}