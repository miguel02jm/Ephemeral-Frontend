// src/pages/Ephers.tsx
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import EpherCard from "../components/cards/EpherCard";
import CreateEpherCard from "../components/cards/CreateEpherCard";
import EpherModal from "../components/modals/ephermodal/EpherModal";
import { useSpeakerStore } from "../stores/speakerStore";
import type { Speaker } from "../types/Speaker";

export type ModalView = { type: "create" } | { type: "edit"; speaker: Speaker };

export default function Ephers() {
  const { t } = useTranslation();

  const speakers = useSpeakerStore((state) => state.speakers);
  const getSpeakers = useSpeakerStore((state) => state.getSpeakers);
  const deleteSpeaker = useSpeakerStore((state) => state.deleteSpeaker);

  const [isOpen, setIsOpen] = useState(false);

  const [modalView, setModalView] = useState<ModalView | null>(null);

  useEffect(() => {
    getSpeakers();
  }, [getSpeakers]);

  const openCreateEpher = () => {
    setModalView({ type: "create" });
    setIsOpen(true);
  };

  const openEditEpher = (speaker: Speaker) => {
    setModalView({ type: "edit", speaker: speaker });
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen bg-bg-primary p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl text-text-primary font-secondary uppercase mb-2">
          {t("my_ephers")}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((speaker) => (
            <EpherCard
              key={speaker.speaker_id}
              name={speaker.name}
              profile_image={speaker.profile_image}
              personality={speaker.personality}
              onDelete={() => deleteSpeaker(speaker.speaker_id)}
              onEdit={() => openEditEpher(speaker)}
            />
          ))}
          {speakers.length < 3 && <CreateEpherCard onClick={openCreateEpher} />}
        </div>
      </div>

      <EpherModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        view={modalView}
        closeModal={closeModal}
      />
    </div>
  );
}
