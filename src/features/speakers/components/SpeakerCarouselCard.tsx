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
          ? "z-10 scale-[1.03] border border-[#E8E8C6]/70 opacity-100 shadow-[0_0_24px_rgba(232,232,198,0.18)]"
          : "border border-[#E8E8C6]/20 opacity-75 hover:border-[#E8E8C6]/45 hover:opacity-100",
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

      <div className="absolute bottom-0 left-0 right-0 border-t border-[#E8E8C6]/15 bg-[#252525]/75 p-3">
        <span
          className={`block truncate text-center font-heading text-sm font-black uppercase tracking-[0.16em] ${
            isSelected ? "text-[#E8E8C6]" : "text-[#E8E8C6]/70"
          }`}
        >
          {speaker.name}
        </span>
      </div>
    </div>
  );
}
