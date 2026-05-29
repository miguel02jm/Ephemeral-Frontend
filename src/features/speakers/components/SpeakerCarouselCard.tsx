import { m, useReducedMotion } from "motion/react";
import type { Speaker } from "../types/Speaker";
import type { SpeakerRelationship } from "../client/speakerApi";
import { cn } from "@/core/lib/utils";

interface SpeakerCarouselCardProps {
  speaker: Speaker;
  isSelected: boolean;
  onClick: (speakerId: string) => void;
  className?: string;
  relationship?: SpeakerRelationship | null;
}

function getRelationshipColor(affinity: number, tension: number): string {
  if (affinity >= 0 && tension <= 50) return "text-green-400";
  if (affinity >= 0 && tension > 50) return "text-yellow-400";
  if (affinity < 0 && tension <= 50) return "text-gray-400";
  return "text-red-400";
}

function getRelationshipLabel(affinity: number, tension: number): string {
  if (affinity >= 0 && tension <= 50) return "Ally";
  if (affinity >= 0 && tension > 50) return "Rival";
  if (affinity < 0 && tension <= 50) return "Cold";
  if (affinity >= 0 && tension > 50) return "Hostile";
  return "Neutral";
}

export default function SpeakerCarouselCard({
  speaker,
  isSelected,
  onClick,
  className,
  relationship,
}: SpeakerCarouselCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div
      role="button"
      tabIndex={0}
      onClick={() => onClick(speaker.speaker_id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(speaker.speaker_id);
        }
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={cn(
        "group relative h-53 w-38 shrink-0 cursor-pointer overflow-hidden rounded-none transition-all duration-300",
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
        
        {relationship && !isSelected && (
          <div className="mt-1 flex items-center justify-center gap-2">
            <span
              className={cn(
                "text-[10px] font-bold uppercase tracking-wider",
                getRelationshipColor(
                  relationship.affinity_score,
                  relationship.tension_level
                )
              )}
            >
              {relationship.affinity_score > 0 ? "+" : ""}
              {relationship.affinity_score}
            </span>
            <span className="text-[8px] text-text-secondary">
              |
            </span>
            <span
              className={cn(
                "text-[10px] font-bold uppercase tracking-wider",
                getRelationshipColor(
                  relationship.affinity_score,
                  relationship.tension_level
                )
              )}
            >
              {relationship.tension_level}
            </span>
          </div>
        )}
      </div>
    </m.div>
  );
}
