import type { Speaker } from "../types/Speaker";
import { cn } from "@/core/lib/utils";

interface SpeakerCarouselCardProps {
  speaker: Speaker;
  isSelected: boolean;
  onClick: (speakerId: string) => void;
  className?: string;
}

export default function SpeakerCarouselCard({
  speaker,
  isSelected,
  onClick,
  className,
}: SpeakerCarouselCardProps) {
  return (
    <div
      onClick={() => onClick(speaker.speaker_id)}
      className={cn(
        "group relative h-56 w-40 shrink-0 cursor-pointer overflow-hidden rounded-none transition-all duration-300",
        isSelected
          ? "z-10 scale-[1.03] border border-border opacity-100 shadow-floating"
          : "border border-border/70 opacity-80 hover:border-border hover:opacity-100",
        className,
      )}
    >
      <img
        src={
          speaker.avatar_download_url ??
          "https://placehold.co/160x224/0a0f18/ffffff?text=?"
        }
        alt={speaker.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 border-t border-border bg-surface-page/80 p-3">
        <span
          className={`block truncate text-center font-heading text-sm font-black uppercase tracking-[0.16em] ${
            isSelected ? "text-foreground" : "text-text-secondary"
          }`}
        >
          {speaker.name}
        </span>
      </div>
    </div>
  );
}
