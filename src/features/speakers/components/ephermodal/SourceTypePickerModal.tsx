import { useState } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m } from "motion/react";
import { useTranslation } from "react-i18next";
import { Globe, Upload } from "lucide-react";
import type { Speaker } from "../../types/Speaker";
import CreateSourceModal from "./CreateSourceModal";
import CreateRemoteSourceModal from "./CreateRemoteSourceModal";

interface SourceTypePickerModalProps {
  isOpen: boolean;
  speaker: Speaker | null;
  onClose: () => void;
}

export default function SourceTypePickerModal({
  isOpen,
  speaker,
  onClose,
}: SourceTypePickerModalProps) {
  const { t } = useTranslation();
  const [sourceType, setSourceType] = useState<"web" | "file" | null>(null);

  const handleClose = () => {
    setSourceType(null);
    onClose();
  };

  const handleBack = () => {
    setSourceType(null);
  };

  if (!speaker) return null;

  if (sourceType === "file") {
    return (
      <CreateSourceModal isOpen={isOpen} speaker={speaker} onClose={handleClose} />
    );
  }

  if (sourceType === "web") {
    return (
      <CreateRemoteSourceModal
        isOpen={isOpen}
        speaker={speaker}
        onClose={handleClose}
        onBack={handleBack}
      />
    );
  }

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-md rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
        >
          <DialogPanel className="p-6 flex flex-col gap-5">
            <DialogTitle className="font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
              {t("source.add_source")}
            </DialogTitle>

            <p className="-mt-3 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
              {t("speaker.assigned_to", { name: speaker.name })}
            </p>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setSourceType("web")}
                className="flex items-center gap-4 rounded-md border border-border bg-surface-page/80 px-4 py-4 text-left transition-colors hover:border-focus-ring hover:bg-surface-quiet"
              >
                <Globe size={20} className="shrink-0 text-text-secondary" />
                <div>
                  <p className="font-body text-sm font-black uppercase tracking-widest text-foreground">
                    {t("source.type_web_url")}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-tertiary">
                    {t("source.type_web_url_desc")}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSourceType("file")}
                className="flex items-center gap-4 rounded-md border border-border bg-surface-page/80 px-4 py-4 text-left transition-colors hover:border-focus-ring hover:bg-surface-quiet"
              >
                <Upload size={20} className="shrink-0 text-text-secondary" />
                <div>
                  <p className="font-body text-sm font-black uppercase tracking-widest text-foreground">
                    {t("source.type_upload_file")}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-tertiary">
                    {t("source.type_upload_file_desc")}
                  </p>
                </div>
              </button>
            </div>
          </DialogPanel>
        </m.div>
      </div>
    </Dialog>
  );
}
