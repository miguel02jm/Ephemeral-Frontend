import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { CheckIcon, Sparkles } from "lucide-react";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSpeakerStore } from "../../../features/speakers/store/speakerStore";
import { useChatStore } from "../../../features/debates/store/debateStore";
import type { Speaker } from "../../../features/speakers/types/Speaker";

export default function DropdownMenuSpeakerSwitcher() {
  const { t } = useTranslation();
  const speakers = useSpeakerStore((state) => state.speakers);
  const getSpeakers = useSpeakerStore((state) => state.getSpeakers);
  const selectedSpeakerId = useChatStore((state) => state.selectedSpeakerId);
  const setSelectedSpeakerId = useChatStore(
    (state) => state.setSelectedSpeakerId,
  );
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  useEffect(() => {
    getSpeakers();
  }, [getSpeakers]);

  useEffect(() => {
    if (speakers.length > 0) {
      if (selectedSpeakerId) {
        const speaker = speakers.find(
          (s) => s.speaker_id === selectedSpeakerId,
        );
        if (speaker) {
          setSelectedSpeaker(speaker);
          return;
        }
      }
      // No establecer speaker por defecto, mantener null para modo General
      if (selectedSpeakerId === null) {
        setSelectedSpeaker(null);
      }
    }
  }, [speakers, selectedSpeakerId]);

  const handleSelectGeneral = () => {
    setSelectedSpeaker(null);
    setSelectedSpeakerId(null);
  };

  const handleSelectSpeaker = (speaker: Speaker) => {
    setSelectedSpeaker(speaker);
    setSelectedSpeakerId(speaker.speaker_id);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Vista para modo General
  if (!selectedSpeaker) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2.5 hover:bg-secondary/80 transition-colors">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div className="flex flex-col gap-1 text-start leading-none">
            <span className="text-sm leading-none font-semibold">
              {t("general_mode")}
            </span>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-66">
          <DropdownMenuLabel>{t("epher_selected")}</DropdownMenuLabel>

          {/* Opción General */}
          <DropdownMenuItem
            onClick={handleSelectGeneral}
            className="cursor-pointer"
          >
            <div className="flex items-center gap-2 flex-1">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col gap-1 text-start leading-none">
                <span className="text-sm leading-none font-semibold">
                  {t("general_mode") || "General"}
                </span>
              </div>
            </div>
            <CheckIcon className="ml-auto w-4 h-4" />
          </DropdownMenuItem>

          {speakers.length > 0 && <DropdownMenuSeparator />}

          {/* Lista de Ephers */}
          {speakers.map((speaker) => (
            <DropdownMenuItem
              key={speaker.speaker_id}
              onClick={() => handleSelectSpeaker(speaker)}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-2 flex-1">
                <Avatar className="w-8 h-8">
                  <AvatarImage
                    src={speaker.profile_image || undefined}
                    alt={speaker.name}
                    className="object-cover"
                  />
                  <AvatarFallback className="text-xs">
                    {getInitials(speaker.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col gap-1 text-start leading-none">
                  <span className="max-w-[17ch] truncate text-sm leading-none font-semibold">
                    {speaker.name}
                  </span>
                </div>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  // Vista para Epher seleccionado
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="bg-secondary flex items-center gap-2 rounded-lg px-3 py-2.5 hover:bg-secondary/80 transition-colors">
        <Avatar className="w-8 h-8">
          <AvatarImage
            src={selectedSpeaker.profile_image || undefined}
            alt={selectedSpeaker.name}
            className="object-cover"
          />
          <AvatarFallback className="text-xs">
            {getInitials(selectedSpeaker.name)}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-1 text-start leading-none">
          <span className="max-w-[17ch] truncate text-sm leading-none font-semibold">
            {selectedSpeaker.name}
          </span>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-66">
        <DropdownMenuLabel>{t("epher_selected")}</DropdownMenuLabel>

        {/* Opción General */}
        <DropdownMenuItem
          onClick={handleSelectGeneral}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-2 flex-1">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <div className="flex flex-col gap-1 text-start leading-none">
              <span className="text-sm leading-none font-semibold">
                {t("general_mode") || "General"}
              </span>
            </div>
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Lista de Ephers */}
        {speakers.map((speaker) => (
          <DropdownMenuItem
            key={speaker.speaker_id}
            onClick={() => handleSelectSpeaker(speaker)}
            className="cursor-pointer"
          >
            <div className="flex items-center gap-2 flex-1">
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={speaker.profile_image || undefined}
                  alt={speaker.name}
                  className="object-cover"
                />
                <AvatarFallback className="text-xs">
                  {getInitials(speaker.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1 text-start leading-none">
                <span className="max-w-[17ch] truncate text-sm leading-none font-semibold">
                  {speaker.name}
                </span>
              </div>
            </div>
            {selectedSpeaker.speaker_id === speaker.speaker_id && (
              <CheckIcon className="ml-auto w-4 h-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
