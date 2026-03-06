import {
  ChevronRightIcon,
  FileTextIcon,
  TrashIcon,
  Sparkles,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import type { Source } from "../../../features/speakers/types/Source";
import type { Speaker } from "../../../features/speakers/types/Speaker";
import { useTranslation } from "react-i18next";

interface SourcesCollapsibleProps {
  speakers: Speaker[];
  sources: Source[];
  onDeleteSource: (id: number) => void;
}

export default function SourcesCollapsible({
  speakers,
  sources,
  onDeleteSource,
}: SourcesCollapsibleProps) {
  const { t } = useTranslation();

  const getSourcesForSpeaker = (speakerId: number): Source[] => {
    return sources.filter(
      (source) =>
        !source.belongsToAllUsersSpeakers &&
        source.speakerIds.includes(speakerId),
    );
  };

  // Obtener fuentes generales (pertenecen a todos los speakers del usuario)
  const getGeneralSources = (): Source[] => {
    return sources.filter((source) => source.belongsToAllUsersSpeakers);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const generalSources = getGeneralSources();

  return (
    <ul className="flex w-full flex-col gap-4 p-4 overflow-y-auto flex-1">
      {/* Sección General */}
      {
        <Collapsible asChild>
          <li className="flex flex-col gap-2">
            <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 p-2 hover:bg-bg-tertiary rounded transition-colors border border-text-tertiary">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <span className="font-primary text-text-primary">
                  {t("general_mode") || "General"}
                </span>
                <span className="font-primary text-xs text-text-tertiary">
                  ({generalSources.length})
                </span>
              </div>
              <ChevronRightIcon className="size-4 transition-transform [[data-state=open]_&]:rotate-90 text-text-tertiary" />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="flex gap-2 pt-2">
                <div className="w-0.5 bg-text-tertiary ml-4 flex-shrink-0"></div>
                <div className="flex flex-col gap-2 flex-1">
                  {generalSources.map((source) => (
                    <div
                      key={source.id}
                      className="flex items-center justify-between gap-2 p-2 rounded hover:bg-bg-tertiary group transition-colors"
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <FileTextIcon className="size-4 text-text-secondary flex-shrink-0" />
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="font-primary text-sm text-text-primary truncate">
                            {source.name}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 hover:bg-bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteSource(source.id);
                        }}
                      >
                        <TrashIcon className="size-3.5 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CollapsibleContent>
          </li>
        </Collapsible>
      }

      {/* Secciones de Speakers */}
      {speakers.map((speaker) => {
        const speakerSources = getSourcesForSpeaker(speaker.speaker_id);

        return (
          <Collapsible key={speaker.speaker_id} asChild>
            <li className="flex flex-col gap-2">
              <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 p-2 hover:bg-bg-tertiary rounded transition-colors border border-text-tertiary">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={speaker.profile_image || undefined}
                      alt={speaker.name}
                      className="object-cover"
                    />
                    <AvatarFallback className="text-xs">
                      {getInitials(speaker.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-primary text-text-primary">
                    {speaker.name}
                  </span>
                  <span className="font-primary text-xs text-text-tertiary">
                    ({speakerSources.length})
                  </span>
                </div>
                <ChevronRightIcon className="size-4 transition-transform [[data-state=open]_&]:rotate-90 text-text-tertiary" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex gap-2 pt-2">
                  <div className="w-0.5 bg-text-tertiary ml-4 flex-shrink-0"></div>
                  <div className="flex flex-col gap-2 flex-1">
                    {speakerSources.length > 0 ? (
                      speakerSources.map((source) => (
                        <div
                          key={source.id}
                          className="flex items-center justify-between gap-2 p-2 rounded hover:bg-bg-tertiary group transition-colors"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <FileTextIcon className="size-4 text-text-secondary flex-shrink-0" />
                            <div className="flex flex-col min-w-0 flex-1">
                              <span className="font-primary text-sm text-text-primary truncate">
                                {source.name}
                              </span>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0 hover:bg-bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteSource(source.id);
                            }}
                          >
                            <TrashIcon className="size-3.5 text-red-500" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-text-tertiary italic pl-2">
                        {t("no_sources_yet")}
                      </p>
                    )}
                  </div>
                </div>
              </CollapsibleContent>
            </li>
          </Collapsible>
        );
      })}
    </ul>
  );
}
