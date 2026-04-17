import type { Speaker } from "../types/Speaker";
import SpeakerCarouselCard from "./SpeakerCarouselCard";

interface SpeakerCarouselProps {
  speakers: Speaker[];
  selectedSpeakerId: string | null;
  onSelect: (speakerId: string) => void;
}

export default function SpeakerCarousel({
  speakers,
  selectedSpeakerId,
  onSelect,
}: SpeakerCarouselProps) {
  const maxSpeakers = 10;

  return (
    <div className="relative z-20 w-full px-4 pb-6 pt-2 sm:px-8">
      <div className="mx-auto max-w-425 rounded-none border border-[#E8E8C6]/20 bg-[#252525]/90 shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
        <div className="flex items-center justify-end border-b border-[#E8E8C6]/15 px-4 py-3">
          <span className="font-heading text-lg font-black tracking-widest text-[#E8E8C6]/85 sm:text-xl md:text-2xl">
            {speakers.length}/{maxSpeakers}
          </span>
        </div>
        <div className="flex max-w-full gap-3 overflow-x-auto px-4 py-4 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#E8E8C6]/15 hover:[&::-webkit-scrollbar-thumb]:bg-[#E8E8C6]/30 [&::-webkit-scrollbar-thumb]:rounded-none">
          {speakers.map((speaker) => (
            <SpeakerCarouselCard
              key={speaker.speaker_id}
              speaker={speaker}
              isSelected={speaker.speaker_id === selectedSpeakerId}
              onClick={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
