import { useTranslation } from "react-i18next";

interface SpeakerLanguageBadgeProps {
  audioLanguage: string | null;
}

export function SpeakerLanguageBadge({ audioLanguage }: SpeakerLanguageBadgeProps) {
  const { t } = useTranslation();

  if (!audioLanguage) {
    return null;
  }

  const label = t(`speaker.languages.${audioLanguage}`, { defaultValue: audioLanguage.toUpperCase() });

  return (
    <span className="font-heading rounded-sm border border-border bg-surface-muted px-3 py-1 text-xl font-bold uppercase tracking-[0.12em] text-text-secondary">
      {label}
    </span>
  );
}