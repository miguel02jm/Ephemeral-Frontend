import { useState, useEffect } from "react";
import {
  AudioPlayer,
  AudioPlayerElement,
  AudioPlayerControlBar,
  AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton,
  AudioPlayerSeekForwardButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerDurationDisplay,
  AudioPlayerMuteButton,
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
        <div className="text-center">
          <h2 className="font-heading text-4xl text-muted-foreground mb-2">
            {t("speaker.guest_heading")}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            {t("speaker.guest_subtext")}
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && isSpeakersLoading) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <p className="text-muted-foreground">{t("common.loading")}</p>
      </div>
    );
  }

  if (isAuthenticated && speakers.length === 0) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <h2 className="font-heading text-4xl text-muted-foreground uppercase">
            {t("speaker.no_speakers_yet")}
          </h2>
          <p className="text-muted-foreground max-w-lg text-center">
            {t(
              "speaker.no_speakers_yet_sub",
              "Crea tu primer Epher para empezar a generar voces y contenidos.",
            )}
          </p>

          <ButtonRippleEffect
            icon={<Plus className="w-4 h-4" />}
            text={t("speaker.create_epher")}
            variant="default"
            size="sm"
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
    <div className="relative w-full h-full bg-[#0a0f18] text-white overflow-hidden font-sans select-none flex flex-col justify-between">
      <div className="absolute inset-0 z-0">
        <img
          src={selected?.avatar_download_url ?? undefined}
          alt={selected?.name ?? ""}
          className="w-full h-full object-cover object-center opacity-40 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f18] via-transparent to-[#0a0f18] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0f18] opacity-100" />
      </div>

      <div className="relative z-10 p-8 pt-12 flex-1 flex flex-col">
        <div className="flex justify-between items-start w-full max-w-[1600px] mx-auto">
          <div className="w-[400px] flex flex-col">
            <h1 className="text-9xl leading-none font-heading uppercase text-foreground">
              {selected?.name}
            </h1>

            <p className="text-base text-muted-foreground leading-relaxed mb-6 pr-4">
              {selected?.personality}
            </p>

            <div className="mb-6">
              {selected?.voice_download_url ? (
                <AudioPlayer>
                  <AudioPlayerElement src={selected.voice_download_url} />
                  <AudioPlayerControlBar>
                    <AudioPlayerSeekBackwardButton />
                    <AudioPlayerPlayButton />
                    <AudioPlayerSeekForwardButton />
                    <AudioPlayerTimeDisplay />
                    <AudioPlayerTimeRange />
                    <AudioPlayerDurationDisplay />
                    <AudioPlayerMuteButton />
                  </AudioPlayerControlBar>
                </AudioPlayer>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {t("speaker.no_preview")}
                </p>
              )}
            </div>
          </div>

          <EpherSourcesPanel
            speakerId={selected!.speaker_id}
            onAddSource={openAddSource}
          />
        </div>
      </div>

      <div className="relative z-20 flex justify-center gap-3 px-8 pb-3">
        <ButtonRippleEffect
          icon={<Plus className="w-4 h-4" />}
          text={t("speaker.create_epher")}
          variant="default"
          size="sm"
          onClick={openCreate}
        />
        <ButtonRippleEffect
          icon={<Pencil className="w-4 h-4" />}
          text={t("speaker.edit")}
          variant="outline"
          size="sm"
          onClick={openEdit}
        />
        <ButtonRippleEffect
          icon={<Trash2 className="w-4 h-4" />}
          text={t("speaker.delete")}
          variant="destructive"
          size="sm"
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
