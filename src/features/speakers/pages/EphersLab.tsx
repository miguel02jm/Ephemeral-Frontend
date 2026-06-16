import { useState, useEffect, useCallback } from "react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import {
  AudioPlayer,
  AudioPlayerElement,
  AudioPlayerPlayButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerDurationDisplay,
  AudioPlayerMuteButton,
  AudioPlayerVolumeRange,
} from "@/components/ai-elements/audio-player";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/store/authStore";
import { Plus, Pencil, Trash2, Fingerprint } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import EpherSourcesPanel from "../components/EpherSourcesPanel";
import { useSpeakerStore } from "../store/speakerStore";
import { useSpeakersQuery, useSpeakerRelationshipsQuery } from "../api/useSpeakers";
import EpherModal from "../components/ephermodal/EpherModal";
import EpherDeleteModal from "../components/ephermodal/DeleteEpherModal";
import SourceTypePickerModal from "../components/ephermodal/SourceTypePickerModal";
import type { ModalView } from "../types/ModalView";
import type { Speaker } from "../types/Speaker";
import SpeakerCarousel from "../components/SpeakerCarousel";
import { SpeakerLanguageBadge } from "@/components/SpeakerLanguageBadge";

export default function EphersLab() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  const { data: speakers = [], isLoading: isSpeakersLoading } =
    useSpeakersQuery();
  const selectedSpeakerId = useSpeakerStore((state) => state.selectedSpeakerId);
  const setSelectedSpeakerId = useSpeakerStore(
    (state) => state.setSelectedSpeakerId,
  );

  const { data: relationships = [] } = useSpeakerRelationshipsQuery(
    selectedSpeakerId
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState<ModalView | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Speaker | null>(null);
  const [addSourceTarget, setAddSourceTarget] = useState<Speaker | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      setSelectedSpeakerId(null);
      return;
    }

    if (speakers.length === 0) {
      setSelectedSpeakerId(null);
      return;
    }

    const currentId = useSpeakerStore.getState().selectedSpeakerId;
    const hasSelected = speakers.some(
      (s) => s.speaker_id === currentId,
    );
    if (!hasSelected) {
      setSelectedSpeakerId(speakers[0].speaker_id);
    }
  }, [isAuthenticated, speakers, setSelectedSpeakerId]);

  const selected =
    speakers.find((s) => s.speaker_id === selectedSpeakerId) ??
    (speakers.length > 0 ? speakers[0] : undefined);
  const selectedName = selected?.name ?? "";

  const [tilt, setTilt] = useState({ x: 0, y: 0, active: false });
  const shouldReduceMotion = useReducedMotion();

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

  const handleCardMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 8,
      y: (px - 0.5) * 8,
      active: true,
    });
  }, []);

  const handleCardMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, active: false });
  }, []);

  const openCreate = () => {
    setModalView({ type: "create" });
    setIsModalOpen(true);
  };

  const openEdit = () => {
    if (!selected) return;
    setModalView({ type: "edit", speaker: selected });
    setIsModalOpen(true);
  };

  const openDelete = () => {
    if (!selected) return;
    setDeleteTarget(selected);
  };

  const closeModal = () => setIsModalOpen(false);
  const closeDelete = () => setDeleteTarget(null);

  const openAddSource = () => {
    if (!selected) return;
    setAddSourceTarget(selected);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-background">
        <div className="mx-4 w-full max-w-2xl rounded-md border border-border bg-surface-page/90 p-8 text-center text-foreground shadow-floating">
          <h2 className="mb-2 font-heading text-4xl font-semibold uppercase tracking-[0.08em] text-foreground">
            {t("speaker.guest_heading")}
          </h2>
          <p className="mx-auto max-w-xl font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
            {t("speaker.guest_subtext")}
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && isSpeakersLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-background">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  if (isAuthenticated && speakers.length === 0) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex h-full w-full items-center justify-center bg-background">
        <div className="mx-4 flex w-full max-w-2xl flex-col items-center gap-6 rounded-md border border-border bg-surface-page/90 px-8 py-16 text-foreground shadow-floating text-center">
          <h2 className="font-heading text-4xl font-semibold uppercase tracking-[0.08em] text-foreground">
            {t("speaker.no_speakers_yet")}
          </h2>
          <p className="max-w-lg font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
            {t(
              "speaker.no_speakers_yet_sub",
              "Create your first Epher to start generating voices and content.",
            )}
          </p>

          <RippleEffectButton
            icon={<Plus className="size-4" />}
            text={t("speaker.create_epher")}
            variant="outline"
            size="sm"
            className="h-10 rounded-md border border-border bg-surface-page/95 px-4 font-body text-xs font-black tracking-widest uppercase text-foreground shadow-floating transition-colors hover:bg-surface-quiet hover:text-brand-orange"
            onClick={openCreate}
          />
        </div>
        <EpherModal
          isOpen={isModalOpen}
          view={modalView}
          closeModal={closeModal}
        />
      </m.div>
    );
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col bg-background font-sans text-foreground select-none">
      <div className="relative z-10 flex flex-1 min-h-0 flex-col overflow-y-auto p-4 pt-6 md:p-8 md:pt-12">
        <div className="mx-auto grid h-full w-full max-w-425 grid-cols-1 gap-6 md:grid-rows-[minmax(0,1fr)_auto] md:gap-8 md:grid-cols-[1.1fr_1fr_1fr] xl:gap-12">

          {/* Column 1: Name + Language + Personality + Audio Player */}
          <m.div
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(0) }}
            className="w-full min-w-0 flex flex-col"
          >
            <div className="flex items-center justify-between rounded-md border border-border bg-surface-page/90 px-4 py-3 shadow-floating backdrop-blur-md">
              <h1
                className="truncate font-heading text-2xl font-black uppercase leading-none tracking-[0.08em] text-foreground md:text-3xl xl:text-4xl"
                title={selectedName}
              >
                {selectedName}
              </h1>
              <SpeakerLanguageBadge
                audioLanguage={selected?.audio_language ?? null}
              />
            </div>

            <div className="mt-4 flex-1 overflow-hidden rounded-md border border-border bg-surface-page/90 shadow-floating backdrop-blur-md">
              <div className="flex flex-col gap-3 px-4 pb-2 pt-3">
                <div className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-foreground">
                  <Fingerprint size={13} />
                  <span>{t("speaker.personality")}</span>
                </div>
              </div>

              <Separator className="bg-border" />

              <div className="h-full overflow-y-auto px-4 pb-3 pt-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-text-secondary [&::-webkit-scrollbar-thumb]:rounded-full">
                <AnimatePresence mode="wait">
                  <m.p
                    key={selected?.speaker_id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="text-sm leading-relaxed text-text-secondary md:text-base"
                  >
                    {selected?.personality}
                  </m.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 shrink-0">
              <AnimatePresence mode="wait">
                {selected?.voice_download_url ? (
                  <m.div
                    key={selected.speaker_id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <div className="overflow-visible rounded-md border border-border bg-surface-page/95 p-4 shadow-floating backdrop-blur-md">
                      <AudioPlayer className="w-full flex flex-col gap-4 overflow-visible">
                        <AudioPlayerElement src={selected.voice_download_url} />

                        <div className="w-full flex items-center gap-4">
                          <AudioPlayerTimeDisplay />
                          <div className="flex-1 h-1 relative flex items-center">
                            <AudioPlayerTimeRange />
                          </div>
                          <AudioPlayerDurationDisplay />
                        </div>

                        <div className="flex items-center justify-between overflow-visible mt-4">
                          <div className="w-1/3" />
                          <div className="w-1/3 flex items-center justify-center overflow-visible">
                            <AudioPlayerPlayButton className="relative z-10 overflow-visible [&::part(icon)]:w-6! [&::part(icon)]:h-6!" />
                          </div>
                          <div className="w-1/3 flex items-center justify-end gap-3">
                            <AudioPlayerMuteButton className="[&::part(icon)]:w-5! [&::part(icon)]:h-5!" />
                            <div className="w-20">
                              <AudioPlayerVolumeRange />
                            </div>
                          </div>
                        </div>
                      </AudioPlayer>
                    </div>
                  </m.div>
                ) : (
                  <m.p
                    key="no-preview"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="text-[10px] uppercase tracking-widest text-text-secondary"
                  >
                    {t("speaker.no_preview")}
                  </m.p>
                )}
              </AnimatePresence>
            </div>
          </m.div>

          {/* Column 2: 3D Avatar Card */}
          <m.div
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(1) }}
            className="w-full min-w-0 overflow-hidden md:self-stretch"
          >
            <div style={{ perspective: "1000px" }} className="flex h-full items-center justify-center">
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.active ? 1.01 : 1})`,
                  transition: tilt.active ? "transform 80ms ease-out" : "transform 400ms ease-out",
                  transformStyle: "preserve-3d",
                }}
                className="group relative h-[92%] w-full overflow-hidden rounded-md border border-border shadow-floating"
              >
                <AnimatePresence mode="wait">
                  {selected?.avatar_download_url ? (
                    <m.img
                      key={selected.speaker_id}
                      src={selected.avatar_download_url}
                      alt={selectedName}
                      onError={(e) => { e.currentTarget.src = ""; }}
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <m.div
                      key="fallback"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute inset-0 flex h-full w-full items-center justify-center bg-surface-page text-text-secondary"
                    >
                      <span className="font-heading text-6xl font-black uppercase">{selectedName.charAt(0) || "?"}</span>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </m.div>

          {/* Column 3: Sources */}
          <m.div
            {...fadeInUp}
            transition={{ duration: 0.35, ease: "easeOut", delay: staggerDelay(2) }}
            className="flex min-h-0 w-full min-w-0 flex-col md:self-stretch md:justify-self-end"
          >
            <EpherSourcesPanel
              speakerId={selected!.speaker_id}
              onAddSource={openAddSource}
            />
          </m.div>
        </div>
      </div>

      <m.div
        {...fadeInUp}
        transition={{ duration: 0.3, ease: "easeOut", delay: staggerDelay(3) }}
        className="relative z-20 mx-auto flex w-full max-w-425 flex-wrap justify-center gap-3 px-4 pb-3 sm:px-8"
      >
        <RippleEffectButton
          icon={<Plus className="size-4" />}
          text={t("speaker.create_epher")}
          variant="outline"
          size="sm"
          className="h-10 w-full rounded-md border border-border bg-surface-page/95 px-4 font-body text-xs font-black tracking-widest uppercase text-foreground shadow-floating transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
          onClick={openCreate}
        />
        <RippleEffectButton
          icon={<Pencil className="size-4" />}
          text={t("speaker.edit")}
          variant="outline"
          size="sm"
          className="h-10 w-full rounded-md border border-border bg-surface-page/90 px-4 font-body text-xs font-black tracking-widest uppercase text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange sm:w-auto"
          onClick={openEdit}
        />
        <RippleEffectButton
          icon={<Trash2 className="size-4" />}
          text={t("speaker.delete")}
          variant="destructive"
          size="sm"
          className="h-10 w-full rounded-md border border-rose-400/40 bg-rose-500/10 px-4 font-body text-xs font-black tracking-widest uppercase text-rose-300 transition-colors hover:bg-rose-500/20 hover:text-rose-200 sm:w-auto"
          onClick={openDelete}
        />
      </m.div>

      <SpeakerCarousel
        speakers={speakers}
        selectedSpeakerId={selectedSpeakerId}
        onSelect={setSelectedSpeakerId}
        relationships={relationships}
      />

      <EpherModal
        isOpen={isModalOpen}
        view={modalView}
        closeModal={closeModal}
      />

      <EpherDeleteModal
        isOpen={deleteTarget !== null}
        speaker={deleteTarget}
        onClose={closeDelete}
      />

      <SourceTypePickerModal
        isOpen={addSourceTarget !== null}
        speaker={addSourceTarget}
        onClose={() => setAddSourceTarget(null)}
      />
    </div>
  );
}
