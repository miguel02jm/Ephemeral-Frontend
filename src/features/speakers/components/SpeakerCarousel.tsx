import { m, useReducedMotion } from "motion/react";
import type { Speaker } from "../types/Speaker";
import type { SpeakerRelationship } from "../client/speakerApi";
import SpeakerCarouselCard from "./SpeakerCarouselCard";

const EMPTY_RELATIONSHIPS: SpeakerRelationship[] = [];

interface SpeakerCarouselProps {
  speakers: Speaker[];
  selectedSpeakerId: string | null;
  onSelect: (speakerId: string) => void;
  relationships?: SpeakerRelationship[];
}

export default function SpeakerCarousel({
  speakers,
  selectedSpeakerId,
  onSelect,
  relationships = EMPTY_RELATIONSHIPS,
}: SpeakerCarouselProps) {
  const maxSpeakers = 10;
  const shouldReduceMotion = useReducedMotion();

  const getRelationshipWithSpeaker = (speakerId: string) => {
    if (selectedSpeakerId === speakerId) return null;
    return relationships.find(
      (r) => r.other_speaker_id === speakerId
    ) || null;
  };

  return (
    <div className="relative z-20 w-full px-4 pb-6 pt-2 sm:px-8">
      <div className="mx-auto max-w-425 rounded-md border border-border bg-surface-page/90 shadow-floating backdrop-blur-md">
        <div className="flex items-center justify-end border-b border-border px-4 py-3">
          <span className="font-heading text-lg font-black tracking-widest text-foreground/85 sm:text-xl md:text-2xl">
            {speakers.length}/{maxSpeakers}
          </span>
        </div>
        <div className="flex max-w-full gap-3 overflow-x-auto p-4 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-text-secondary [&::-webkit-scrollbar-thumb]:rounded-full">
          {speakers.map((speaker, index) => (
            <m.div
              key={speaker.speaker_id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: shouldReduceMotion ? 0 : index * 0.06 }}
            >
              <SpeakerCarouselCard
                speaker={speaker}
                isSelected={speaker.speaker_id === selectedSpeakerId}
                onClick={onSelect}
                relationship={getRelationshipWithSpeaker(speaker.speaker_id)}
              />
            </m.div>
          ))}
        </div>
      </div>
    </div>
  );
}
