import React, { useEffect, useState } from "react";
import { SkipBack, SkipForward, Download } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import InputSearch from "@/components/shadcn-studio/input/InputSearch";
import MultipleSelector, { type Option } from "@/components/ui/multi-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebateStore } from "../store/debateStore";
import {
  useDebateInterventionsQuery,
  useDebatesQuery,
} from "../api/useDebates";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/store/authStore";
import {
  AudioPlayer,
  AudioPlayerElement,
  AudioPlayerPlayButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerDurationDisplay,
  AudioPlayerMuteButton,
  AudioPlayerVolumeRange,
} from "@/components/ai-elements/audio-player";

const EMOTION_COLORS: Record<string, string> = {
  HAPPY: "var(--emotion-happy)",
  ANGRY: "var(--emotion-angry)",
  SAD: "var(--emotion-sad)",
  AFRAID: "var(--emotion-afraid)",
  DISGUSTED: "var(--emotion-disgusted)",
  MELANCHOLIC: "var(--emotion-melancholic)",
  SURPRISED: "var(--emotion-surprised)",
  CALM: "var(--emotion-calm)",
};

export default function Debates() {
  const { data: debates = [], isLoading } = useDebatesQuery();
  const activeDebateId = useDebateStore((s) => s.activeDebateId);
  const setActiveDebateId = useDebateStore((s) => s.setActiveDebateId);
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [selectedSpeakers, setSelectedSpeakers] = useState<Option[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "week" | "month">("all");

  const speakerOptions: Option[] = Array.from(
    new Map(
      debates.flatMap((d) =>
        d.speakers.map((s) => [
          s.speaker_id,
          { value: s.speaker_id, label: s.name },
        ]),
      ),
    ).values(),
  );

  const filteredDebates = (() => {
    const now = new Date();
    const selectedSpeakerIds = selectedSpeakers
      .map((option) => String(option.value).trim())
      .filter(Boolean);

    let result =
      selectedSpeakerIds.length === 0
        ? debates
        : debates.filter((debate) => {
            const debateSpeakerIds = new Set(
              debate.speakers.map((speaker) =>
                String(speaker.speaker_id).trim(),
              ),
            );

            return selectedSpeakerIds.every((selectedId) =>
              debateSpeakerIds.has(selectedId),
            );
          });
    if (dateFilter === "week") {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      result = result.filter((d) => new Date(d.created_at) >= weekAgo);
    } else if (dateFilter === "month") {
      const monthAgo = new Date(now);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      result = result.filter((d) => new Date(d.created_at) >= monthAgo);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter((d) => d.title.toLowerCase().includes(q));
    }
    return result;
  })();

  const handleSpeakerChange = (opts: Option[]) => {
    setSelectedSpeakers(opts);
    setActiveDebateId(null);
  };

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setActiveDebateId(null);
  };

  const handleDateFilter = (val: string) => {
    setDateFilter(val as "all" | "week" | "month");
    setActiveDebateId(null);
  };

  useEffect(() => {
    if (filteredDebates.length === 0) {
      if (activeDebateId !== null) {
        setActiveDebateId(null);
      }
      return;
    }

    const hasActive = filteredDebates.some(
      (debate) => debate.debate_id === activeDebateId,
    );

    if (!hasActive) {
      setActiveDebateId(filteredDebates[0].debate_id);
    }
  }, [filteredDebates, activeDebateId, setActiveDebateId]);

  const activeIndex = activeDebateId
    ? filteredDebates.findIndex((d) => d.debate_id === activeDebateId)
    : 0;
  const resolvedActiveIndex = activeIndex >= 0 ? activeIndex : 0;

  const activeDebate =
    filteredDebates[resolvedActiveIndex] ?? filteredDebates[0];
  const interventionsQuery = useDebateInterventionsQuery(
    activeDebate?.debate_id ?? null,
  );
  const interventions = interventionsQuery.data ?? [];

  const getCardStyles = (index: number) => {
    const offset = index - resolvedActiveIndex;
    const absOffset = Math.abs(offset);

    if (absOffset === 0) {
      return {
        transform: "translateX(0) scale(1)",
        zIndex: 50,
        opacity: 1,
        filter: "brightness(1)",
      };
    }
    if (absOffset === 1) {
      return {
        transform: `translateX(${offset > 0 ? "65%" : "-65%"}) scale(0.85)`,
        zIndex: 40,
        opacity: 0.9,
        filter: "brightness(0.7)",
      };
    }
    if (absOffset === 2) {
      return {
        transform: `translateX(${offset > 0 ? "120%" : "-120%"}) scale(0.7)`,
        zIndex: 30,
        opacity: 0.6,
        filter: "brightness(0.4)",
      };
    }
    return {
      transform: `translateX(${offset > 0 ? "150%" : "-150%"}) scale(0.5)`,
      zIndex: 10,
      opacity: 0,
      filter: "brightness(0)",
    };
  };

  const handleNext = () => {
    if (filteredDebates.length === 0) return;
    if (resolvedActiveIndex < filteredDebates.length - 1) {
      setActiveDebateId(filteredDebates[resolvedActiveIndex + 1].debate_id);
    }
  };

  const handlePrev = () => {
    if (filteredDebates.length === 0) return;
    if (resolvedActiveIndex > 0) {
      setActiveDebateId(filteredDebates[resolvedActiveIndex - 1].debate_id);
    }
  };

  if (isAuthenticated && isLoading) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <p className="font-heading text-muted-foreground text-4xl uppercase">
          {t("common.loading", "Loading...")}
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-4xl text-muted-foreground mb-2">
            {t("debates.guest_heading")}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            {t("debates.guest_subtext")}
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && !isLoading && debates.length === 0) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-heading text-4xl text-muted-foreground mb-2">
            {t("debates.no_debates_yet")}
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            {t("debates.no_debates_yet_sub")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] overflow-hidden font-sans select-none bg-background flex flex-col md:flex-row">
      <section className="w-full md:w-[68%] h-[58%] md:h-full min-h-0 overflow-hidden flex flex-col">
        <div className="relative z-50 overflow-visible w-full max-w-400 mx-auto px-4 md:px-8 pt-4 md:pt-6 pb-2 shrink-0 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
          <div className="w-full md:w-125">
            <InputSearch
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search by title..."
            />
          </div>
          <div className="relative z-50 w-full md:flex-1 min-w-0">
            <MultipleSelector
              value={selectedSpeakers}
              onChange={handleSpeakerChange}
              options={speakerOptions}
              placeholder="Filter by speaker..."
              maxSelected={3}
              emptyIndicator={
                <p className="text-center text-sm">No speakers found</p>
              }
            />
          </div>
          <Tabs
            value={dateFilter}
            onValueChange={handleDateFilter}
            className="w-full md:w-auto"
          >
            <TabsList className="w-full md:w-auto bg-background rounded-none border-b p-0">
              {(["all", "week", "month"] as const).map((val) => (
                <TabsTrigger
                  key={val}
                  value={val}
                  className="flex-1 md:flex-none bg-background data-[state=active]:border-primary dark:data-[state=active]:border-primary h-full rounded-none border-b-2 border-transparent data-[state=active]:shadow-none!"
                >
                  {val === "all"
                    ? "All"
                    : val === "week"
                      ? "This Week"
                      : "This Month"}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="flex-1 min-h-0 py-2 md:py-3 px-2 md:px-4 overflow-hidden">
          <div
            className="relative z-10 w-full h-full overflow-visible"
            style={{ perspective: "1200px" }}
          >
            <div className="hidden md:flex relative w-full h-full items-center justify-center overflow-visible">
              {filteredDebates.map((debate, index) => {
                const styles = getCardStyles(index);

                return (
                  <div
                    key={debate.debate_id}
                    onClick={() => setActiveDebateId(debate.debate_id)}
                    className="absolute w-96 h-112 rounded-none cursor-pointer transition-all duration-500 ease-out shadow-retro-panel border border-retro-ink/20 bg-retro-canvas/90 backdrop-blur-md flex flex-col items-center justify-between p-8 hover:border-retro-ink/50 group"
                    style={styles}
                  >
                    <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
                      <div className="flex -space-x-3">
                        {debate.speakers.map((speaker) => (
                          <Avatar
                            key={speaker.speaker_id}
                            className="size-16 ring-2 ring-white/20"
                          >
                            <AvatarImage
                              src={speaker.avatar_download_url ?? undefined}
                              alt={speaker.name}
                              onError={(
                                e: React.SyntheticEvent<HTMLImageElement>,
                              ) => {
                                try {
                                  e.currentTarget.src =
                                    undefined as unknown as string;
                                } catch (err) {
                                  /* ignore */
                                }
                              }}
                            />
                            <AvatarFallback>
                              {speaker.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <h3 className="text-retro-ink text-lg font-black tracking-widest uppercase text-center leading-snug drop-shadow-md">
                        {debate.title}
                      </h3>
                      <button
                        className={
                          `mt-2 px-6 py-2 border border-retro-ink bg-transparent text-retro-ink text-[10px] uppercase tracking-[0.2em] font-bold transition-colors ` +
                          (debate.website_url
                            ? `hover:bg-retro-ink hover:text-retro-canvas cursor-pointer`
                            : `opacity-40 cursor-not-allowed`)
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!debate.website_url) return;
                          window.open(debate.website_url, "_blank", "noopener,noreferrer");
                        }}
                        disabled={!debate.website_url}
                        title={debate.website_url ? "Visit source website" : "No source URL available"}
                      >
                        Visit website
                      </button>
                    </div>
                    <div className="w-full flex justify-between items-center border-t border-retro-ink/10 pt-4 mt-4">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-retro-ink/40"></div>
                        <div className="w-1.5 h-1.5 bg-retro-ink/40"></div>
                        <div className="w-1.5 h-1.5 bg-retro-ink/20"></div>
                      </div>
                      <p className="text-retro-ink/40 text-[10px] font-mono tracking-widest uppercase">
                        {new Date(debate.created_at).toLocaleDateString(
                          "es-ES",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="md:hidden h-full w-full overflow-x-auto overflow-y-hidden">
              <div className="h-full flex items-stretch gap-2 px-0.5 snap-x snap-mandatory">
                {filteredDebates.map((debate) => (
                  <div
                    key={debate.debate_id}
                    onClick={() => setActiveDebateId(debate.debate_id)}
                    className={`snap-center shrink-0 h-full rounded-none cursor-pointer transition-all duration-300 border bg-retro-canvas/90 backdrop-blur-md p-6 flex flex-col justify-between ${activeDebate?.debate_id === debate.debate_id ? "border-retro-ink/70" : "border-retro-ink/20"}`}
                    style={{
                      width: "min(99vw, 44rem)",
                      minWidth: "min(99vw, 44rem)",
                    }}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex -space-x-2">
                        {debate.speakers.slice(0, 4).map((speaker) => (
                          <Avatar
                            key={speaker.speaker_id}
                            className="size-14 ring-2 ring-white/20"
                          >
                            <AvatarImage
                              src={speaker.avatar_download_url ?? undefined}
                              alt={speaker.name}
                            />
                            <AvatarFallback>
                              {speaker.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <h3 className="text-retro-ink text-base md:text-sm font-black tracking-widest uppercase leading-snug line-clamp-3">
                        {debate.title}
                      </h3>
                    </div>

                    <p className="text-retro-ink/40 text-[10px] font-mono tracking-widest uppercase">
                      {new Date(debate.created_at).toLocaleDateString("es-ES", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-300 mx-auto px-2 md:px-4 pb-2 md:pb-4 shrink-0">
          <div className="bg-retro-canvas/95 backdrop-blur-md border border-retro-ink/20 px-4 md:px-10 py-3 md:py-7 flex flex-col gap-4 md:gap-6 rounded-none shadow-2xl">
            {activeDebate ? (
              <AudioPlayer
                key={activeDebate.debate_id}
                className="w-full flex flex-col gap-5"
              >
                {activeDebate.audio_url && (
                  <AudioPlayerElement src={activeDebate.audio_url} />
                )}

                <div className="w-full flex items-center gap-4 mb-4">
                  <AudioPlayerTimeDisplay />
                  <div className="flex-1 h-1 relative flex items-center">
                    <AudioPlayerTimeRange />
                  </div>
                  <AudioPlayerDurationDisplay />
                </div>

                <div className="hidden md:flex items-center justify-between">
                  <div className="w-1/3"></div>

                  <div className="flex items-center justify-center gap-8 w-1/3">
                    <button
                      onClick={handlePrev}
                      disabled={
                        filteredDebates.length === 0 ||
                        resolvedActiveIndex === 0
                      }
                      className="text-retro-ink outline-none hover:opacity-70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <SkipBack className="w-5 h-5 font-light" />
                    </button>

                    <AudioPlayerPlayButton className="[&::part(icon)]:w-6! [&::part(icon)]:h-6!" />

                    <button
                      onClick={handleNext}
                      disabled={
                        filteredDebates.length === 0 ||
                        resolvedActiveIndex >= filteredDebates.length - 1
                      }
                      className="text-retro-ink outline-none hover:opacity-70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <SkipForward className="w-5 h-5 font-light" />
                    </button>
                  </div>

                  <div className="flex items-center justify-end gap-4 w-1/3">
                    {!activeDebate?.audio_url && (
                      <p className="text-[10px] text-muted-foreground mr-4 uppercase">
                        {t("debates.no_audio_available")}
                      </p>
                    )}
                    {activeDebate?.audio_url && (
                      <>
                        <a
                          href={activeDebate.audio_url}
                          download={`debate_${activeDebate.debate_id}.mp3`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-muted-foreground hover:text-retro-ink transition-colors outline-none cursor-pointer flex items-center justify-center p-1"
                          title="Download audio"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                        <AudioPlayerMuteButton className="[&::part(icon)]:w-5! [&::part(icon)]:h-5!" />
                        <div className="w-20 lg:w-28 hidden md:block">
                          <AudioPlayerVolumeRange />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="md:hidden flex items-center justify-center gap-8">
                  <button
                    onClick={handlePrev}
                    disabled={
                      filteredDebates.length === 0 || resolvedActiveIndex === 0
                    }
                    className="text-retro-ink outline-none hover:opacity-70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <SkipBack className="w-5 h-5 font-light" />
                  </button>

                  <AudioPlayerPlayButton className="[&::part(icon)]:w-6! [&::part(icon)]:h-6!" />

                  <button
                    onClick={handleNext}
                    disabled={
                      filteredDebates.length === 0 ||
                      resolvedActiveIndex >= filteredDebates.length - 1
                    }
                    className="text-retro-ink outline-none hover:opacity-70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <SkipForward className="w-5 h-5 font-light" />
                  </button>

                  {activeDebate?.audio_url && (
                    <>
                      <a
                        href={activeDebate.audio_url}
                        download={`debate_${activeDebate.debate_id}.mp3`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-retro-ink transition-colors outline-none cursor-pointer flex items-center justify-center p-1"
                        title="Download audio"
                      >
                        <Download className="w-4 h-4" />
                      </a>
                      <AudioPlayerMuteButton className="[&::part(icon)]:w-5! [&::part(icon)]:h-5!" />
                    </>
                  )}
                </div>
              </AudioPlayer>
            ) : null}
          </div>
        </div>
      </section>

      <div className="w-full md:w-[32%] h-[42%] md:h-full min-h-0 overflow-hidden p-2 md:p-4">
        <aside className="h-full min-h-0 overflow-hidden rounded-none border border-retro-ink/20 bg-retro-canvas/90 shadow-retro-panel backdrop-blur-md flex flex-col">
          <div className="border-b border-retro-ink/20 px-4 md:px-5 py-3 md:py-5 shrink-0">
            <h2 className="text-retro-ink text-sm md:text-lg font-black tracking-widest uppercase text-center leading-snug">
              {t("debates.interventions_title", "Debate Interventions")}
            </h2>
            <p className="text-retro-ink/40 text-[10px] font-mono tracking-widest uppercase mt-2 mb-3 md:mb-4 truncate text-center">
              {activeDebate?.title ??
                t("debates.interventions_empty", "No debate selected")}
            </p>

            <div className="hidden md:flex flex-wrap justify-center gap-x-4 gap-y-2 px-2 mt-4 pt-4 border-t border-retro-ink/10">
              {Object.entries(EMOTION_COLORS).map(([emotion, color]) => (
                <div key={emotion} className="flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-none"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-retro-ink/60 text-[8px] uppercase tracking-widest">
                    {emotion}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 md:px-5 py-3 md:py-6 space-y-4 md:space-y-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-retro-ink/10 hover:[&::-webkit-scrollbar-thumb]:bg-retro-ink/30 [&::-webkit-scrollbar-thumb]:rounded-none">
            {interventionsQuery.isLoading ? (
              <p className="text-retro-ink/60 text-[10px] tracking-widest uppercase text-center mt-10">
                {t("common.loading", "Loading...")}
              </p>
            ) : interventions.length === 0 ? (
              <p className="text-retro-ink/60 text-[10px] tracking-widest uppercase text-center text-balance mt-10">
                {t(
                  "debates.interventions_none",
                  "This debate has no generated interventions yet.",
                )}
              </p>
            ) : (
              interventions
                .slice()
                .sort((a, b) => a.order - b.order)
                .map((intervention, index) => {
                  const speaker = activeDebate?.speakers.find(
                    (item) => item.speaker_id === intervention.speaker_id,
                  );
                  const alignRight = index % 2 !== 0;
                  const intensity = Math.min(
                    1,
                    Math.max(0, intervention.intensity),
                  );
                  const emotionColor =
                    EMOTION_COLORS[intervention.emotion.toUpperCase()] ||
                    "var(--retro-ink)";

                  return (
                    <article
                      key={intervention.intervention_id}
                      className={`flex gap-3 group ${alignRight ? "flex-row-reverse" : "flex-row"}`}
                    >
                      <Avatar className="size-9 mt-1 shrink-0 ring-2 ring-white/20 transition-all hover:scale-105">
                        <AvatarImage
                          src={speaker?.avatar_download_url ?? undefined}
                          alt={speaker?.name ?? intervention.speaker_id}
                        />
                        <AvatarFallback className="bg-retro-canvas text-retro-ink font-mono text-[10px]">
                          {(speaker?.name ?? "?").charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>

                      <div
                        className={`max-w-[82%] ${alignRight ? "items-end" : "items-start"} flex flex-col gap-1.5`}
                      >
                        <p className="text-retro-ink/80 text-[10px] font-bold tracking-[0.2em] uppercase">
                          {speaker?.name ?? intervention.speaker_id}
                        </p>

                        <div
                          className={`w-full rounded-none border px-3 md:px-4 py-2.5 md:py-3 shadow-retro-soft ${alignRight ? "bg-retro-canvas border-retro-ink/20" : "bg-retro-ink/5 border-retro-ink/20"}`}
                        >
                          <p className="text-retro-ink text-[11px] md:text-xs leading-relaxed font-mono">
                            {intervention.content}
                          </p>
                        </div>

                        <div className="w-full rounded-none border border-retro-ink/10 px-3 py-2 mt-1">
                          <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em]">
                            <span style={{ color: emotionColor }}>
                              {intervention.emotion}
                            </span>
                            <span className="text-retro-ink/60">
                              {Math.round(intensity * 100)}%
                            </span>
                          </div>
                          <div className="mt-2 h-1 w-full rounded-none bg-retro-canvas overflow-hidden">
                            <div
                              className="h-full rounded-none transition-all duration-1000 ease-out"
                              style={{
                                width: `${intensity * 100}%`,
                                backgroundColor: emotionColor,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
