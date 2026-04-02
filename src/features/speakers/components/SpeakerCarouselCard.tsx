import type { Speaker } from "../types/Speaker";

interface SpeakerCarouselCardProps {
  speaker: Speaker;
  isSelected: boolean;
  onClick: (speakerId: string) => void;
}

export default function SpeakerCarouselCard({
  speaker,
  isSelected,
  onClick,
}: SpeakerCarouselCardProps) {
  return (
    <div
      onClick={() => onClick(speaker.speaker_id)}
      className={`relative w-40 h-56 flex-shrink-0 cursor-pointer transition-all duration-300 overflow-hidden rounded-sm group ${
        isSelected
          ? "border-[3px] border-primary scale-105 z-10 shadow-[0_0_20px_rgba(233,61,130,0.4)]"
          : "border border-border opacity-70 hover:opacity-100"
      }`}
    >
      <img
        src={
          speaker.avatar_download_url ??
          "https://placehold.co/160x224/0a0f18/ffffff?text=?"
        }
        alt={speaker.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />

      <div className="absolute bottom-0 left-0 right-0 p-3 flex flex-col items-center">
        <span
          className={`text-2xl font-heading uppercase tracking-wider ${
            isSelected ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {speaker.name}
        </span>
      </div>
    </div>
  );
}
