import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { m } from "motion/react";
import { useTranslation } from "react-i18next";

import type { SpeakerSourcesResponse } from "../types/Debate";

interface RagSourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
  debateTitle: string;
  data: SpeakerSourcesResponse[] | undefined;
  isLoading: boolean;
}

export default function RagSourcesModal({
  isOpen,
  onClose,
  debateTitle,
  data,
  isLoading,
}: RagSourcesModalProps) {
  const { t } = useTranslation();

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
        <m.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-full max-w-lg rounded-md border border-border bg-surface-page/95 text-foreground shadow-floating backdrop-blur-md"
        >
          <DialogPanel className="flex max-h-[80vh] flex-col gap-4 p-6">
            <DialogTitle className="truncate font-heading text-4xl font-black leading-none tracking-[0.08em] uppercase text-foreground">
              {t("debates.sources_title")}
            </DialogTitle>

            <p className="truncate font-mono text-xs uppercase tracking-widest text-text-secondary">
              {debateTitle}
            </p>

            <div className="-mx-6 -mr-6 min-h-0 flex-1 overflow-y-auto px-6">
              {isLoading ? (
                <p className="py-12 text-center font-mono text-xs uppercase tracking-widest text-text-secondary">
                  {t("common.loading")}
                </p>
              ) : !data || data.length === 0 ? (
                <p className="py-12 text-center font-mono text-xs uppercase tracking-widest text-text-secondary">
                  {t("debates.no_sources_data")}
                </p>
              ) : (
                <div className="flex flex-col gap-6 py-4">
                  {data.map((speaker) => (
                    <div key={speaker.speaker_id}>
                      <h3 className="mb-2 font-heading text-lg font-black uppercase tracking-[0.08em] text-foreground">
                        {speaker.speaker_name}
                      </h3>
                      {speaker.sources.length === 0 ? (
                        <p className="font-mono text-[11px] uppercase tracking-widest text-text-secondary">
                          {t("debates.no_speaker_sources")}
                        </p>
                      ) : (
                        <ul className="flex flex-col gap-1.5">
                          {speaker.sources.map((source) => (
                            <li
                              key={source.source_id}
                              className="flex items-center gap-2 rounded-none border border-border bg-surface-muted px-3 py-2"
                            >
                              <span className="min-w-0 flex-1 truncate font-mono text-xs text-foreground">
                                {source.name}
                              </span>
                              <span className="shrink-0 rounded-none bg-surface-page px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-text-secondary">
                                {source.source_type}
                              </span>
                              {source.remote_url && (
                                <a
                                  href={source.remote_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-brand-orange underline transition-colors hover:text-brand-orange/80"
                                >
                                  {t("debates.open_source_link")}
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </DialogPanel>
        </m.div>
      </div>
    </Dialog>
  );
}
