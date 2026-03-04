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
  return (
    <div className="relative z-20 w-full bg-gradient-to-t from-black/80 to-transparent pb-6 pt-4 flex justify-center overflow-y-hidden">
      <div className="flex gap-3 max-w-full overflow-x-auto px-8 py-2 custom-scrollbar">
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
  );
}
