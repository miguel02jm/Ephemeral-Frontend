import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { motion } from "motion/react";
import { Trash2 } from "lucide-react";
import { useTranslation, Trans } from "react-i18next";

import { useSpeakerStore } from "../../store/speakerStore";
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
  const deleteSpeaker = useSpeakerStore((state) => state.deleteSpeaker);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (!speaker) return;
    setIsDeleting(true);
    setError(null);

    const result = await deleteSpeaker(speaker.speaker_id);

    if (result.success) {
      onClose();
    } else {
      setError(result.error || "Failed to delete the speaker.");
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
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md bg-card rounded shadow"
        >
          <DialogPanel className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <DialogTitle className="text-5xl font-heading font-bold uppercase text-foreground">
                {t("speaker.delete_epher")}
              </DialogTitle>
            </div>

            <p className="text-sm text-muted-foreground">
              <Trans
                i18nKey="speaker.delete_epher_confirmation"
                values={{ name: speaker?.name }}
                components={{
                  strong: <span className="font-semibold text-foreground" />,
                }}
              />
            </p>

            {error && <ErrorMessage message={error} />}

            <div className="flex justify-end gap-3 mt-2">
              <ButtonRippleEffect
                text={t("speaker.cancel")}
                variant="outline"
                size="sm"
                onClick={handleClose}
                disabled={isDeleting}
              />
              <ButtonRippleEffect
                text={isDeleting ? t("speaker.deleting") : t("speaker.delete")}
                variant="destructive"
                size="sm"
                icon={<Trash2 className="w-4 h-4" />}
                onClick={handleConfirm}
                disabled={isDeleting}
              />
            </div>
          </DialogPanel>
        </motion.div>
      </div>
    </Dialog>
  );
}
