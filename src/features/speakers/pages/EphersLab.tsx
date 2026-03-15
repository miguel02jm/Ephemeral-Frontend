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
import { useSourceStore } from "../store/SourceStore";
import EpherModal from "../components/ephermodal/EpherModal";
import EpherDeleteModal from "../components/ephermodal/DeleteEpherModal";
import CreateSourceModal from "../components/ephermodal/CreateSourceModal";
import type { ModalView } from "../types/ModalView";
import SpeakerCarousel from "../components/SpeakerCarousel";

export default function EphersLab() {
  const { speakers, getSpeakers } = useSpeakerStore();
  const { sources, getSources } = useSourceStore();
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();
  const [selectedSpeakerId, setSelectedSpeakerId] = useState<string | null>(
    null,
  );

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalView, setModalView] = useState<ModalView | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<(typeof speakers)[0] | null>(
    null,
  );
  const [addSourceTarget, setAddSourceTarget] = useState<
    (typeof speakers)[0] | null
  >(null);

  const openCreate = () => {
    setModalView({ type: "create" });
    setIsModalOpen(true);
  };

  const openEdit = () => {
    if (!selectedChar) return;
    setModalView({ type: "edit", speaker: selectedChar });
    setIsModalOpen(true);
  };

  const openDelete = () => {
    if (!selectedChar) return;
    setDeleteTarget(selectedChar);
  };

  const closeModal = () => setIsModalOpen(false);
  const closeDelete = () => setDeleteTarget(null);

  const openAddSource = () => {
    if (!selectedChar) return;
    setAddSourceTarget(selectedChar);
  };

  useEffect(() => {
    getSpeakers();
    getSources();
  }, []);

  useEffect(() => {
    if (speakers.length > 0 && selectedSpeakerId === null) {
      setSelectedSpeakerId(speakers[0].speaker_id);
    }
  }, [speakers]);

  const selectedChar =
    speakers.find((s) => s.speaker_id === selectedSpeakerId) ?? speakers[0];

  if (!isAuthenticated) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <p className="font-heading text-muted-foreground text-4xl uppercase">
          {t("speaker.no_speakers_found")}
        </p>
      </div>
    );
  }

  if (!selectedChar) {
    return (
      <div className="w-full h-full bg-[#0a0f18] text-white flex items-center justify-center">
        <p className="font-heading text-muted-foreground text-4xl uppercase">
          {t("speaker.no_speakers_found")}
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#0a0f18] text-white overflow-hidden font-sans select-none flex flex-col justify-between">
      <div className="absolute inset-0 z-0">
        <img
          src={selectedChar.avatar_url ?? undefined}
          alt={selectedChar.name}
          className="w-full h-full object-cover object-center opacity-40 transition-opacity duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f18] via-transparent to-[#0a0f18] opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0f18] opacity-100" />
      </div>

      <div className="relative z-10 p-8 pt-12 flex-1 flex flex-col">
        <div className="flex justify-between items-start w-full max-w-[1600px] mx-auto">
          <div className="w-[400px] flex flex-col">
            <h1 className="text-9xl leading-none font-heading uppercase text-foreground">
              {selectedChar.name}
            </h1>

            <p className="text-base text-muted-foreground leading-relaxed mb-6 pr-4">
              {selectedChar.personality}
            </p>

            <div className="mb-6">
              <AudioPlayer>
                <AudioPlayerElement src={selectedChar.voice_url ?? ""} />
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
            </div>
          </div>

          <EpherSourcesPanel
            speakerId={selectedChar.speaker_id}
            sources={sources}
            onAddSource={openAddSource}
          />
        </div>
      </div>

      <div className="relative z-20 flex justify-center gap-3 px-8 pb-3">
        <ButtonRippleEffect
          icon={<Plus className="w-4 h-4" />}
          text="New Epher"
          variant="default"
          size="sm"
          onClick={openCreate}
        />
        <ButtonRippleEffect
          icon={<Pencil className="w-4 h-4" />}
          text="Edit"
          variant="outline"
          size="sm"
          onClick={openEdit}
        />
        <ButtonRippleEffect
          icon={<Trash2 className="w-4 h-4" />}
          text="Delete"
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
