import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Brain, Pencil, Trash2 } from "lucide-react";

import EpherModal from "../components/modals/ephermodal/EpherModal";
import { useSpeakerStore } from "../stores/speakerStore";
import type { Speaker } from "../types/Speaker";
import { CardContainer, CardBody, CardItem } from "../components/ui/3d-card";
import ButtonRippleEffect from "../components/shadcn-studio/button/ButtonRippleEffect";

export type ModalView =
  | { type: "create" }
  | { type: "edit"; speaker: Speaker }
  | { type: "knowledge"; speaker: Speaker }
  | { type: "addSource"; speaker: Speaker }
  | { type: "addText"; speaker: Speaker }
  | { type: "addYoutube"; speaker: Speaker }
  | { type: "addDocument"; speaker: Speaker }
  | { type: "addImage"; speaker: Speaker };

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

  const openKnowledgeEpher = (speaker: Speaker) => {
    setModalView({ type: "knowledge", speaker: speaker });
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-end py-3">
            <ButtonRippleEffect
              className="bg-primary"
              onClick={openCreateEpher}
            >
              {t("ephers.manage_ephers")}
            </ButtonRippleEffect>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-2">
            {speakers.map((speaker) => (
              <CardContainer key={speaker.speaker_id}>
                <CardBody className="bg-card relative group/card hover:shadow-2xl hover:shadow-primary/[0.1] border-border w-full rounded p-6 border min-h-[550px] flex flex-col">
                  <div className="flex justify-between items-center relative z-10 mb-4">
                    <CardItem
                      translateZ="120"
                      className="text-xl font-bold text-foreground"
                    >
                      {speaker.name}
                    </CardItem>

                    <CardItem translateZ="120" className="flex gap-2">
                      <ButtonRippleEffect
                        icon={<Brain size={16} />}
                        onClick={() => openKnowledgeEpher(speaker)}
                        className="bg-primary"
                      />
                      <ButtonRippleEffect
                        icon={<Pencil size={16} />}
                        onClick={() => openEditEpher(speaker)}
                        className="bg-primary"
                      />
                      <ButtonRippleEffect
                        icon={<Trash2 size={16} />}
                        onClick={() => deleteSpeaker(speaker.speaker_id)}
                        className="bg-destructive"
                      />
                    </CardItem>
                  </div>

                  <CardItem translateZ="100" className="w-full">
                    <img
                      src={
                        speaker.profile_image ??
                        "https://placehold.co/400x400/1a1a1a/ffffff?text=No+Image"
                      }
                      height="1000"
                      width="1000"
                      className="h-80 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                      alt={speaker.name}
                    />
                  </CardItem>

                  <CardItem
                    as="p"
                    translateZ="60"
                    className="text-muted-foreground text-sm max-w-sm mt-2 line-clamp-2"
                  >
                    {speaker.personality}
                  </CardItem>
                </CardBody>
              </CardContainer>
            ))}
          </div>
        </div>

        <EpherModal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          view={modalView}
          closeModal={closeModal}
        />
      </div>
    </>
  );
}
