import { useState, useEffect } from "react";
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
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/store/authStore";
import { Plus, Pencil, Trash2 } from "lucide-react";
import EpherSourcesPanel from "../components/EpherSourcesPanel";
import { useSpeakerStore } from "../store/speakerStore";
import { useSpeakersQuery } from "../api/useSpeakers";
import EpherModal from "../components/ephermodal/EpherModal";
import EpherDeleteModal from "../components/ephermodal/DeleteEpherModal";
import CreateSourceModal from "../components/ephermodal/CreateSourceModal";
import type { ModalView } from "../types/ModalView";
import type { Speaker } from "../types/Speaker";
import SpeakerCarousel from "../components/SpeakerCarousel";
import SpeakerCarouselCard from "../components/SpeakerCarouselCard";

export default function EphersLab() {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  const { data: speakers = [], isLoading: isSpeakersLoading } =
    useSpeakersQuery();
  const selectedSpeakerId = useSpeakerStore((state) => state.selectedSpeakerId);
  const setSelectedSpeakerId = useSpeakerStore(
    (state) => state.setSelectedSpeakerId,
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
      if (selectedSpeakerId !== null) {
        setSelectedSpeakerId(null);
      }
      return;
    }

    const hasSelected = speakers.some(
      (s) => s.speaker_id === selectedSpeakerId,
    );
    if (!hasSelected) {
      setSelectedSpeakerId(speakers[0].speaker_id);
    }
  }, [isAuthenticated, speakers, selectedSpeakerId, setSelectedSpeakerId]);

  const selected =
    speakers.find((s) => s.speaker_id === selectedSpeakerId) ??
    (speakers.length > 0 ? speakers[0] : undefined);
  const selectedName = selected?.name ?? "";
  const selectedNameLength = Math.max(1, selectedName.length);
  const selectedNameFluidVw = Math.max(
    1.2,
    Math.min(8.6, 122 / selectedNameLength),
  );
  const selectedNameMaxRem = Math.max(
    1,
    Math.min(8.25, 42 / selectedNameLength),
  );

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
      <div className="w-full h-full bg-background flex items-center justify-center">
        <div className="mx-4 w-full max-w-2xl rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-8 text-center text-retro-ink shadow-retro-panel">
          <h2 className="mb-2 font-heading text-4xl font-black uppercase tracking-widest text-retro-ink">
            {t("speaker.guest_heading")}
          </h2>
          <p className="mx-auto max-w-xl font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/65">
            {t("speaker.guest_subtext")}
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && isSpeakersLoading) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/65">
          {t("common.loading")}
        </p>
      </div>
    );
  }

  if (isAuthenticated && speakers.length === 0) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <div className="mx-4 flex w-full max-w-2xl flex-col items-center gap-6 rounded-none border border-retro-ink/20 bg-retro-canvas/90 p-8 text-retro-ink shadow-retro-panel">
          <h2 className="font-heading text-4xl font-black uppercase tracking-widest text-retro-ink">
            {t("speaker.no_speakers_yet")}
          </h2>
          <p className="max-w-lg text-center font-mono text-xs uppercase tracking-[0.12em] text-retro-ink/65">
            {t(
              "speaker.no_speakers_yet_sub",
              "Crea tu primer Epher para empezar a generar voces y contenidos.",
            )}
          </p>

          <ButtonRippleEffect
            icon={<Plus className="w-4 h-4" />}
            text={t("speaker.create_epher")}
            variant="outline"
            size="sm"
            className="h-10 rounded-none border border-retro-ink/60 bg-retro-canvas/95 px-4 font-heading text-xs font-black tracking-widest uppercase text-retro-ink shadow-retro-button hover:bg-retro-panel-hover hover:text-retro-ink"
            onClick={openCreate}
          />
        </div>
        <EpherModal
          isOpen={isModalOpen}
          view={modalView}
          closeModal={closeModal}
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-0 flex-col justify-between overflow-y-auto bg-background font-sans text-retro-ink select-none lg:overflow-hidden">
      <div className="relative z-10 flex flex-1 flex-col p-4 pt-6 md:p-8 md:pt-12">
        <div className="mx-auto grid w-full max-w-425 grid-cols-1 gap-6 md:gap-8 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:items-start xl:gap-16 2xl:gap-24">
          <div className="w-full min-w-0 max-w-full md:max-w-120 xl:justify-self-start">
            <h1
              className="w-full whitespace-nowrap font-heading uppercase leading-none text-retro-ink"
              style={{
                fontSize: `clamp(0.5rem, min(${selectedNameFluidVw}vw, ${selectedNameMaxRem}rem), 8.25rem)`,
              }}
              title={selectedName}
            >
              {selectedName}
            </h1>

            <p className="mb-6 pr-0 text-sm leading-relaxed text-retro-ink/70 md:pr-4 md:text-base">
              {selected?.personality}
            </p>

            <div className="mb-6">
              {selected?.voice_download_url ? (
                <div className="overflow-visible rounded-none border border-retro-ink/20 bg-retro-canvas/95 px-4 py-4 shadow-retro-panel backdrop-blur-md">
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
              ) : (
                <p className="text-[10px] uppercase tracking-widest text-retro-ink/60">
                  {t("speaker.no_preview")}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center self-center md:px-3 xl:px-6 2xl:px-8">
            {selected ? (
              <SpeakerCarouselCard
                speaker={selected}
                isSelected={true}
                onClick={() => {}}
                className="h-72 w-52 cursor-default opacity-100 sm:h-80 sm:w-56 md:h-96 md:w-64 xl:h-112 xl:w-72"
              />
            ) : null}
          </div>

          <div className="w-full min-w-0 max-w-full md:max-w-100 xl:justify-self-end">
            <EpherSourcesPanel
              speakerId={selected!.speaker_id}
              onAddSource={openAddSource}
            />
          </div>
        </div>
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-425 flex-wrap justify-center gap-3 px-4 pb-3 sm:px-8">
        <ButtonRippleEffect
          icon={<Plus className="w-4 h-4" />}
          text={t("speaker.create_epher")}
          variant="outline"
          size="sm"
          className="h-10 w-full rounded-none border border-retro-ink/60 bg-retro-canvas/95 px-4 font-heading text-xs font-black tracking-widest uppercase text-retro-ink shadow-retro-button hover:bg-retro-panel-hover hover:text-retro-ink sm:w-auto"
          onClick={openCreate}
        />
        <ButtonRippleEffect
          icon={<Pencil className="w-4 h-4" />}
          text={t("speaker.edit")}
          variant="outline"
          size="sm"
          className="h-10 w-full rounded-none border border-retro-ink/35 bg-retro-canvas/90 px-4 font-heading text-xs font-black tracking-widest uppercase text-retro-ink hover:bg-retro-ink/10 hover:text-retro-ink sm:w-auto"
          onClick={openEdit}
        />
        <ButtonRippleEffect
          icon={<Trash2 className="w-4 h-4" />}
          text={t("speaker.delete")}
          variant="destructive"
          size="sm"
          className="h-10 w-full rounded-none border border-rose-400/40 bg-rose-500/10 px-4 font-heading text-xs font-black tracking-widest uppercase text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 sm:w-auto"
          onClick={openDelete}
        />
      </div>

      <SpeakerCarousel
        speakers={speakers}
        selectedSpeakerId={selectedSpeakerId}
        onSelect={setSelectedSpeakerId}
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

      <CreateSourceModal
        isOpen={addSourceTarget !== null}
        speaker={addSourceTarget}
        onClose={() => setAddSourceTarget(null)}
      />
    </div>
  );
}
