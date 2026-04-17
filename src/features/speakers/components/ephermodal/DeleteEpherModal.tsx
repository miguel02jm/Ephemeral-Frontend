import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";
import { Trash2 } from "lucide-react";
import { useTranslation, Trans } from "react-i18next";

import { useDeleteSpeakerMutation } from "../../api/useSpeakers";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import ErrorMessage from "../../../../components/ErrorMessage";
import type { Speaker } from "../../types/Speaker";

interface EpherDeleteModalProps {
  isOpen: boolean;
  speaker: Speaker | null;
  onClose: () => void;
}

export default function EpherDeleteModal({
  isOpen,
  speaker,
  onClose,
}: EpherDeleteModalProps) {
  const { t } = useTranslation();
  const deleteSpeakerMutation = useDeleteSpeakerMutation();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!speaker) return;
    setIsDeleting(true);
    setError(null);

    try {
      await deleteSpeakerMutation.mutateAsync(speaker.speaker_id);
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to delete the speaker.");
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
      <div className="fixed inset-0 flex items-center justify-center bg-retro-scrim/65 backdrop-blur-[2px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md rounded-none border border-retro-ink/20 bg-retro-canvas/95 text-retro-ink shadow-retro-panel backdrop-blur-md"
        >
          <DialogPanel className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <DialogTitle className="font-heading text-5xl font-black leading-none tracking-widest uppercase text-retro-ink">
                {t("speaker.delete_epher")}
              </DialogTitle>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/60">
              <Trans
                i18nKey="speaker.delete_epher_confirmation"
                values={{ name: speaker?.name }}
                components={{
                  strong: <span className="font-bold text-retro-ink" />,
                }}
              />
            </p>

            {error && <ErrorMessage message={error} />}

            <div className="flex justify-end gap-3 mt-2">
              <ButtonRippleEffect
                text={t("speaker.cancel")}
                size="sm"
                onClick={handleClose}
                disabled={isDeleting}
                className="h-10 rounded-none border border-retro-ink/35 bg-retro-canvas/90 px-4 font-heading text-[10px] font-black uppercase tracking-widest text-retro-ink hover:bg-retro-ink/10 hover:text-retro-ink"
              />
              <ButtonRippleEffect
                text={isDeleting ? t("speaker.deleting") : t("speaker.delete")}
                variant="destructive"
                size="sm"
                icon={<Trash2 className="w-4 h-4" />}
                onClick={handleConfirm}
                disabled={isDeleting}
                className="h-10 rounded-none border border-rose-400/40 bg-rose-500/10 px-4 font-heading text-[10px] font-black uppercase tracking-widest text-rose-300 hover:bg-rose-500/20 hover:text-rose-200"
              />
            </div>
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
