import React, { useEffect, useState, useRef } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import { SkipBack, SkipForward, Download, Trash2, SlidersHorizontal, RotateCcw, Bookmark } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import InputSearch from "@/components/shadcn-studio/input/InputSearch";
import MultipleSelector, { type Option } from "@/components/ui/multi-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/features/auth/store/authStore";
import { useDebateStore } from "../store/debateStore";
import type { Debate } from "../types/Debate";
import {
  useDebateInterventionsQuery,
  useDebatesQuery,
  useDebateStatusStream,
} from "../api/useDebates";
import { useTranslation } from "react-i18next";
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
import IconButtonSoft from "@/components/shadcn-studio/button/IconButtonSoft";
import RippleEffectButton from "@/components/shadcn-studio/button/RippleEffectButton";
import DeleteDebateModal from "../components/DeleteDebateModal";
import RagSourcesModal from "../components/RagSourcesModal";
import DebateSettingsModal from "../components/DebateSettingsModal";
import { useSpeakerSourcesQuery } from "../api/queries";
import { useRegenerateDebateMutation, useToggleFavoriteMutation } from "../api/mutations";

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

const DATE_FILTERS = ["all", "week", "month"] as const;

function formatDebateDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function decodeHtmlEntities(text: string): string {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

const AudioSection = React.memo(
  function AudioSection({
    activeDebate,
    filteredDebatesLength,
    resolvedActiveIndex,
    onPrev,
    onNext,
    t,
    shouldReduceMotion,
  }: {
    activeDebate: Debate | null;
    filteredDebatesLength: number;
    resolvedActiveIndex: number;
    onPrev: () => void;
    onNext: () => void;
    t: (key: string, fallback?: string) => string;
    shouldReduceMotion: boolean;
  }) {
    if (!activeDebate) return null;

    return (
      <AnimatePresence mode="wait">
        {activeDebate ? (
          <m.div
            key={activeDebate.debate_id}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <AudioPlayer className="w-full flex flex-col gap-5">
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
                    onClick={onPrev}
                    disabled={
                      filteredDebatesLength === 0 ||
                      resolvedActiveIndex === 0
                    }
                    className="text-foreground outline-none transition-colors hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <SkipBack className="size-5 font-light" />
                  </button>

                  <AudioPlayerPlayButton className="[&::part(icon)]:w-6! [&::part(icon)]:h-6!" />

                  <button
                    onClick={onNext}
                    disabled={
                      filteredDebatesLength === 0 ||
                      resolvedActiveIndex >= filteredDebatesLength - 1
                    }
                    className="text-foreground outline-none transition-colors hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <SkipForward className="size-5 font-light" />
                  </button>
                </div>

                <div className="flex items-center justify-end gap-4 w-1/3">
                  {!activeDebate?.audio_url && (
                    <p className="mr-4 text-[10px] uppercase text-text-secondary">
                      {activeDebate?.status === "GENERATING_AUDIO"
                        ? t("debates.status_generating_audio")
                        : t("debates.no_audio_available")}
                    </p>
                  )}
                  {activeDebate?.audio_url && (
                    <>
                      <a
                        href={activeDebate.audio_url}
                        download={`debate_${activeDebate.debate_id}.mp3`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex cursor-pointer items-center justify-center p-1 text-text-secondary outline-none transition-colors hover:text-foreground"
                        title={t("debates.download_audio")}
                      >
                        <Download className="size-4" />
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
                  onClick={onPrev}
                  disabled={
                    filteredDebatesLength === 0 || resolvedActiveIndex === 0
                  }
                  className="text-foreground outline-none transition-colors hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <SkipBack className="size-5 font-light" />
                </button>

                <AudioPlayerPlayButton className="[&::part(icon)]:w-6! [&::part(icon)]:h-6!" />

                <button
                  onClick={onNext}
                  disabled={
                    filteredDebatesLength === 0 ||
                    resolvedActiveIndex >= filteredDebatesLength - 1
                  }
                  className="text-foreground outline-none transition-colors hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <SkipForward className="size-5 font-light" />
                </button>

                {activeDebate?.audio_url && (
                  <>
                    <a
                      href={activeDebate.audio_url}
                      download={`debate_${activeDebate.debate_id}.mp3`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex cursor-pointer items-center justify-center p-1 text-text-secondary outline-none transition-colors hover:text-foreground"
                      title={t("debates.download_audio")}
                    >
                      <Download className="size-4" />
                    </a>
                    <AudioPlayerMuteButton className="[&::part(icon)]:w-5! [&::part(icon)]:h-5!" />
                  </>
                )}
              </div>
            </AudioPlayer>
          </m.div>
        ) : null}
      </AnimatePresence>
    );
  },
  (prev, next) =>
    prev.activeDebate?.debate_id === next.activeDebate?.debate_id &&
    prev.activeDebate?.audio_url === next.activeDebate?.audio_url &&
    prev.activeDebate?.status === next.activeDebate?.status,
);

export default function Debates() {
  const { data: debates = [], isLoading } = useDebatesQuery();
  const regenerateMutation = useRegenerateDebateMutation();
  const toggleFavoriteMutation = useToggleFavoriteMutation();
  const activeDebateId = useDebateStore((s) => s.activeDebateId);
  const setActiveDebateId = useDebateStore((s) => s.setActiveDebateId);
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const shouldReduceMotion = useReducedMotion();
  useDebateStatusStream();

  const [selectedSpeakers, setSelectedSpeakers] = useState<Option[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "week" | "month">("all");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [debateToDelete, setDebateToDelete] = useState<string | null>(null);
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);
  const [isSourcesModalOpen, setIsSourcesModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const titleWrapperRef = useRef<HTMLDivElement>(null);
  const titleTextRef = useRef<HTMLSpanElement>(null);
  const [overflowPx, setOverflowPx] = useState(0);

  const fadeInUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
  const staggerDelay = (index: number) =>
    shouldReduceMotion ? 0 : index * 0.1;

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

  const dateFilterLabel = (value: (typeof DATE_FILTERS)[number]) =>
    value === "all"
      ? t("debates.filter_all")
      : value === "week"
        ? t("debates.filter_week")
        : t("debates.filter_month");

  const filteredDebates = (() => {
    const now = new Date();
    const selectedSpeakerIds = selectedSpeakers.flatMap((option) => {
      const val = String(option.value).trim();
      return val ? [val] : [];
    });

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
    if (showFavoritesOnly) {
      result = result.filter((d) => d.is_favorite);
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

  const handleFavoritesFilterToggle = () => {
    setShowFavoritesOnly((prev) => !prev);
    setActiveDebateId(null);
  };

  const handleToggleFavorite = (debateId: string) => {
    toggleFavoriteMutation.mutate(debateId);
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

  useEffect(() => {
    const wrapper = titleWrapperRef.current;
    const textEl = titleTextRef.current;
    if (!wrapper || !textEl || !activeDebate?.title) {
      setOverflowPx(0);
      return;
    }
    const overflow = Math.max(0, textEl.scrollWidth - wrapper.clientWidth);
    setOverflowPx(overflow);

    const scrollWidth = textEl.scrollWidth;
    if (overflow <= 0) return;

    const animation = textEl.animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: `translateX(-${scrollWidth}px)`, opacity: 1, offset: 0.6 },
        { opacity: 0, offset: 0.62 },
        { transform: "translateX(0)", opacity: 0, offset: 0.64 },
        { transform: "translateX(0)", opacity: 1, offset: 1 },
      ],
      { duration: 18000, iterations: Infinity, easing: "linear" },
    );

    return () => animation.cancel();
  }, [activeDebate?.title, activeDebate?.debate_id]);

  const interventionsQuery = useDebateInterventionsQuery(
    activeDebate?.debate_id ?? null,
  );
  const interventions = interventionsQuery.data ?? [];

  const speakerSourcesQuery = useSpeakerSourcesQuery(
    activeDebate?.debate_id ?? null,
  );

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
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex h-full w-full items-center justify-center bg-background px-4 text-center"
      >
        <p className="font-heading text-3xl font-black uppercase tracking-[0.08em] text-text-secondary sm:text-4xl">
          {t("common.loading", "Loading...")}
        </p>
      </m.div>
    );
  }

  if (!isAuthenticated) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex h-full w-full items-center justify-center bg-background px-4 text-center"
      >
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em] text-text-secondary sm:text-4xl">
            {t("debates.guest_heading")}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-text-secondary sm:text-base">
            {t("debates.guest_subtext")}
          </p>
        </div>
      </m.div>
    );
  }

  if (isAuthenticated && !isLoading && debates.length === 0) {
    return (
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex h-full w-full items-center justify-center bg-background px-4"
      >
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 rounded-md border border-border bg-surface-page/90 px-8 py-16 text-foreground text-center shadow-floating">
          <h2 className="font-heading text-3xl font-semibold uppercase tracking-[0.08em] sm:text-4xl">
            {t("debates.no_debates_yet")}
          </h2>
          <p className="max-w-lg font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
            {t("debates.no_debates_yet_sub")}
          </p>
        </div>
      </m.div>
    );
  }

  return (
    <div className="flex h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-background font-sans select-none md:flex-row">
      <section className="flex h-[58%] min-h-0 w-full flex-col overflow-hidden md:h-full md:w-[68%]">
        <m.div
          {...fadeInUp}
          transition={{ duration: 0.4, ease: "easeOut", delay: staggerDelay(0) }}
          className="relative z-50 mx-auto flex w-full max-w-400 shrink-0 flex-col gap-3 overflow-visible px-4 pb-2 pt-4 md:flex-row md:items-center md:gap-4 md:px-8 md:pt-6"
        >
          <div className="flex w-full items-center gap-2 md:w-auto md:flex-1">
            <button
              onClick={handleFavoritesFilterToggle}
              className={`flex h-11 shrink-0 items-center justify-center rounded-md border px-3 transition-colors hover:bg-surface-quiet hover:text-foreground ${
                showFavoritesOnly
                  ? "border-brand-dark/60 bg-brand-dark/10 text-brand-dark"
                  : "border-border bg-surface-page/80 text-text-secondary"
              }`}
              title={t("debates.filter_favorites")}
            >
              <Bookmark
                className="size-5"
                fill={showFavoritesOnly ? "currentColor" : "none"}
              />
            </button>
            <div className="flex-1">
              <InputSearch
                value={searchQuery}
                onChange={handleSearch}
                placeholder={t("debates.search_placeholder")}
              />
            </div>
            <button
              onClick={() => setIsFiltersModalOpen(true)}
              className="flex h-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface-page/80 px-3 text-text-secondary transition-colors hover:bg-surface-quiet hover:text-foreground md:hidden"
            >
              <SlidersHorizontal className="size-5" />
            </button>
          </div>

          <div className="relative z-50 hidden w-full md:block md:w-auto md:flex-1">
            <MultipleSelector
              value={selectedSpeakers}
              onChange={handleSpeakerChange}
              options={speakerOptions}
              placeholder={t("debates.speaker_filter_placeholder")}
              maxSelected={3}
              emptyIndicator={
                <p className="text-center text-sm text-text-secondary">
                  {t("debates.no_speakers_found")}
                </p>
              }
            />
          </div>
          <Tabs
            value={dateFilter}
            onValueChange={handleDateFilter}
            className="hidden md:block md:w-auto"
          >
            <TabsList className="rounded-none border-b border-border bg-background p-0 md:w-auto">
              {DATE_FILTERS.map((val) => (
                <TabsTrigger
                  key={val}
                  value={val}
                  className="h-full flex-1 rounded-none border-b-2 border-transparent bg-background data-[state=active]:border-brand-dark data-[state=active]:shadow-none! md:flex-none"
                >
                  {dateFilterLabel(val)}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </m.div>

        <Dialog open={isFiltersModalOpen} onClose={() => setIsFiltersModalOpen(false)} className="relative z-50 md:hidden">
          <div className="fixed inset-0 flex items-center justify-center bg-bg-scrim/65 backdrop-blur-[2px]">
            <DialogPanel
              as={m.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full max-w-sm rounded-md border border-border bg-surface-page/95 p-6 text-foreground shadow-floating backdrop-blur-md"
            >
              <div className="mb-6">
                <h3 className="font-heading text-2xl font-black uppercase tracking-[0.08em]">
                  {t("debates.filters")}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="font-heading text-lg font-black uppercase tracking-widest text-text-secondary">
                    {t("debates.speakers")}
                  </label>
                  <MultipleSelector
                    value={selectedSpeakers}
                    onChange={handleSpeakerChange}
                    options={speakerOptions}
                    placeholder={t("debates.speaker_filter_placeholder")}
                    maxSelected={3}
                    emptyIndicator={
                      <p className="text-center text-sm text-text-secondary">
                        {t("debates.no_speakers_found")}
                      </p>
                    }
                  />
                </div>

                <div className="space-y-3">
                  <label className="font-heading text-lg font-black uppercase tracking-widest text-text-secondary">
                    {t("debates.date_range")}
                  </label>
                  <Tabs
                    value={dateFilter}
                    onValueChange={handleDateFilter}
                    className="w-full"
                  >
                    <TabsList className="grid w-full grid-cols-3 rounded-md border border-border bg-background p-0">
                      {DATE_FILTERS.map((val) => (
                        <TabsTrigger
                          key={val}
                          value={val}
                          className="h-10 rounded-none border-b-2 border-transparent bg-background data-[state=active]:border-brand-dark data-[state=active]:bg-surface-muted"
                        >
                          {dateFilterLabel(val)}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              <RippleEffectButton
                text={t("debates.apply_filters")}
                onClick={() => setIsFiltersModalOpen(false)}
                className="mt-6 w-full h-12 rounded-md border border-border bg-brand-orange px-4 font-body text-xl font-black uppercase tracking-widest text-surface-page transition-colors hover:bg-brand-orange/90"
              />
            </DialogPanel>
          </div>
        </Dialog>

        <m.div
          {...fadeInUp}
          transition={{ duration: 0.4, ease: "easeOut", delay: staggerDelay(1) }}
          className="flex-1 min-h-0 overflow-hidden px-2 py-2 md:px-4 md:py-3"
        >
          <div
            className="relative z-10 w-full h-full overflow-visible"
            style={{ perspective: "1200px" }}
          >
            <div className="relative hidden h-full w-full items-center justify-center overflow-visible md:flex">
              {filteredDebates.map((debate, index) => {
                const styles = getCardStyles(index);

                return (
                  <m.div
                    key={debate.debate_id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveDebateId(debate.debate_id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveDebateId(debate.debate_id);
                      }
                    }}
                    className="group absolute flex h-128 w-112 cursor-pointer flex-col items-center justify-between rounded-md border border-border bg-surface-page/95 p-8 shadow-floating backdrop-blur-md hover:border-brand-dark/40"
                    animate={styles}
                    transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 25 }}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  >
                    <div className="flex w-full flex-1 flex-col items-center justify-center gap-6">
                      <div className="flex -gap-x-3">
                        {debate.speakers.map((speaker) => (
                          <Avatar
                            key={speaker.speaker_id}
                            className="size-16 ring-2 ring-background"
                          >
                            <AvatarImage
                              src={speaker.avatar_download_url ?? undefined}
                              alt={speaker.name}
                              onError={(
                                e: React.SyntheticEvent<HTMLImageElement>,
                              ) => {
                                e.currentTarget.src = "";
                              }}
                            />
                            <AvatarFallback>
                              {speaker.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <h3 className="max-w-full text-center font-heading text-2xl font-black uppercase tracking-[0.08em] leading-snug text-foreground break-words line-clamp-3">
                        {decodeHtmlEntities(debate.title)}
                      </h3>
                      <RippleEffectButton
                        text={t("debates.visit_website")}
                        disabled={!debate.website_url}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (!debate.website_url) return;
                          window.open(debate.website_url, "_blank", "noopener,noreferrer");
                        }}
                        className="mt-2 rounded-md border border-border bg-transparent px-5 py-1.5 text-sm font-body font-black uppercase tracking-[0.2em] text-foreground transition-colors hover:bg-surface-quiet hover:text-brand-orange disabled:cursor-not-allowed disabled:opacity-40"
                      />
                      {debate.status !== "COMPLETED" && debate.status !== "FAILED" && (
                        <m.span
                          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          className="text-sm font-mono uppercase tracking-widest text-brand-orange"
                        >
                          {debate.status === "GENERATING_SCRIPT"
                            ? t("debates.status_generating_script")
                            : t("debates.status_generating_audio")}
                        </m.span>
                      )}
                    </div>
                    <div className="mt-4 flex w-full items-center justify-between border-t border-border pt-4">
                      <div className="flex items-center gap-3">
                        <IconButtonSoft
                          icon={Trash2}
                          srText={t("debates.delete_debate")}
                          colorClasses="bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDebateToDelete(debate.debate_id);
                          }}
                        />
                        {debate.status === "FAILED" ? (
                          <IconButtonSoft
                            icon={RotateCcw}
                            srText={t("debates.regenerate_debate")}
                            colorClasses="bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                            onClick={(e) => {
                              e.stopPropagation();
                              regenerateMutation.mutate(debate.debate_id);
                            }}
                          />
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavorite(debate.debate_id);
                            }}
                            className={`rounded-md p-2 transition-colors ${
                              debate.is_favorite
                                ? "bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20"
                                : "bg-text-secondary/5 text-text-secondary hover:bg-text-secondary/15"
                            }`}
                          >
                            <Bookmark
                              className="size-4"
                              fill={debate.is_favorite ? "currentColor" : "none"}
                            />
                          </button>
                        )}
                      </div>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-text-secondary/60">
                        {formatDebateDate(debate.created_at)}
                      </p>
                    </div>
                  </m.div>
                );
              })}
            </div>

            <div className="h-full w-full overflow-x-auto overflow-y-hidden md:hidden">
              <div className="flex h-full items-stretch gap-2 px-0.5 snap-x snap-mandatory">
                {filteredDebates.map((debate) => (
                  <m.div
                    key={debate.debate_id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveDebateId(debate.debate_id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveDebateId(debate.debate_id);
                      }
                    }}
                    className={`snap-center flex h-full shrink-0 cursor-pointer flex-col justify-between rounded-md border bg-surface-page/95 p-6 backdrop-blur-md transition-all duration-300 ${activeDebate?.debate_id === debate.debate_id ? "border-brand-dark/60 shadow-floating" : "border-border shadow-floating"}`}
                    style={{
                      width: "min(99vw, 44rem)",
                      minWidth: "min(99vw, 44rem)",
                    }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="flex -gap-x-2">
                          {debate.speakers.slice(0, 4).map((speaker) => (
                            <Avatar
                              key={speaker.speaker_id}
                              className="size-12 ring-2 ring-background"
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
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDebateToDelete(debate.debate_id);
                          }}
                          className="rounded-md bg-rose-500/10 p-2 text-rose-400 transition-colors hover:bg-rose-500/20"
                        >
                          <Trash2 className="size-4" />
                        </button>
                        {debate.status === "FAILED" ? (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              regenerateMutation.mutate(debate.debate_id);
                            }}
                            className="rounded-md bg-amber-500/10 p-2 text-amber-400 transition-colors hover:bg-amber-500/20"
                          >
                            <RotateCcw className="size-4" />
                          </button>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavorite(debate.debate_id);
                            }}
                            className={`rounded-md p-2 transition-colors ${
                              debate.is_favorite
                                ? "bg-brand-orange/10 text-brand-orange hover:bg-brand-orange/20"
                                : "bg-text-secondary/5 text-text-secondary hover:bg-text-secondary/15"
                            }`}
                          >
                            <Bookmark
                              className="size-4"
                              fill={debate.is_favorite ? "currentColor" : "none"}
                            />
                          </button>
                        )}
                      </div>
                      <h3 className="line-clamp-2 text-lg font-heading font-black uppercase tracking-[0.08em] leading-snug text-foreground">
                        {decodeHtmlEntities(debate.title)}
                      </h3>
                      <div className="flex items-center gap-2">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-text-secondary/60">
                          {formatDebateDate(debate.created_at)}
                        </p>
                        {debate.status !== "COMPLETED" && debate.status !== "FAILED" && (
                          <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400">
                            {debate.status === "GENERATING_SCRIPT"
                              ? t("debates.status_generating_script")
                              : t("debates.status_generating_audio")}
                          </span>
                        )}
                      </div>
                    </div>
                  </m.div>
                ))}
              </div>
            </div>
          </div>
        </m.div>

        <m.div
          {...fadeInUp}
          transition={{ duration: 0.4, ease: "easeOut", delay: staggerDelay(2) }}
          className="mx-auto w-full max-w-300 shrink-0 px-2 pb-2 md:px-4 md:pb-4"
        >
          <div className="flex flex-col gap-4 rounded-md border border-border bg-surface-page/95 px-4 py-3 shadow-floating backdrop-blur-md md:gap-6 md:px-10 md:py-7">
            <AudioSection
              activeDebate={activeDebate}
              filteredDebatesLength={filteredDebates.length}
              resolvedActiveIndex={resolvedActiveIndex}
              onPrev={handlePrev}
              onNext={handleNext}
              t={t}
              shouldReduceMotion={shouldReduceMotion}
            />
          </div>
        </m.div>
      </section>

      <m.div
        {...fadeInUp}
        transition={{ duration: 0.4, ease: "easeOut", delay: staggerDelay(3) }}
        className="h-[42%] min-h-0 w-full overflow-hidden p-2 md:h-full md:w-[32%] md:p-4"
      >
        <aside className="flex h-full min-h-0 flex-col overflow-hidden rounded-md border border-border bg-surface-page/95 shadow-floating backdrop-blur-md">
          <div className="shrink-0 border-b border-border px-4 py-3 md:px-5 md:py-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                {shouldReduceMotion || !activeDebate?.title ? (
                  <p className="truncate font-mono text-sm uppercase tracking-widest text-text-secondary">
                    {activeDebate?.title
                      ? decodeHtmlEntities(activeDebate.title)
                      : t("debates.interventions_empty")}
                  </p>
                ) : (
                  <div
                    ref={titleWrapperRef}
                    className={`overflow-hidden whitespace-nowrap font-mono text-sm uppercase tracking-widest text-text-secondary ${overflowPx > 0 ? "" : "text-center"}`}
                  >
                    <span ref={titleTextRef} className="inline-block whitespace-nowrap">
                      {decodeHtmlEntities(activeDebate.title)}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsSourcesModalOpen(true)}
                  className="flex h-9 items-center justify-center rounded-md border border-border bg-surface-page/80 px-3 font-mono text-[10px] uppercase tracking-widest text-text-secondary transition-colors hover:border-brand-dark/40 hover:text-brand-orange"
                >
                  {t("debates.view_sources")}
                </button>
                <button
                  onClick={() => setIsSettingsModalOpen(true)}
                  className="flex h-9 items-center justify-center rounded-md border border-border bg-surface-page/80 px-3 font-mono text-[10px] uppercase tracking-widest text-text-secondary transition-colors hover:border-brand-dark/40 hover:text-brand-orange"
                >
                  {t("debates.view_settings")}
                </button>
              </div>
            </div>

            <div className="mt-4 hidden flex-wrap justify-center gap-x-4 gap-y-2 border-t border-border px-2 pt-4 md:flex">
              {Object.entries(EMOTION_COLORS).map(([emotion, color]) => (
                <div key={emotion} className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-none"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs uppercase tracking-widest text-text-secondary">
                    {t(`emotions.${emotion}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-0 space-y-4 overflow-y-auto overscroll-contain px-3 py-3 md:space-y-6 md:px-5 md:py-6 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-border hover:[&::-webkit-scrollbar-thumb]:bg-text-secondary/40 [&::-webkit-scrollbar-thumb]:rounded-none">
            {interventionsQuery.isLoading ? (
              <p className="mt-10 text-center text-[10px] uppercase tracking-widest text-text-secondary">
                {t("common.loading", "Loading...")}
              </p>
            ) : interventions.length === 0 ? (
              <p className="mt-10 text-center text-[10px] uppercase tracking-widest text-text-secondary text-balance">
            {activeDebate?.status === "GENERATING_SCRIPT"
              ? t("debates.status_generating_script")
              : t("debates.interventions_none")}
          </p>
        ) : (
          interventions
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((intervention, index) => {
              const speaker = activeDebate?.speakers.find(
                (item) => item.speaker_id === intervention.speaker_id,
              );
              const isDeletedSpeaker = !speaker || !intervention.speaker_id;
              const speakerName = isDeletedSpeaker
                ? t("debates.deleted_speaker")
                : speaker?.name ?? intervention.speaker_id ?? t("debates.deleted_speaker");
              const avatarFallbackText = isDeletedSpeaker
                ? t("debates.deleted_speaker_avatar")
                : (speaker?.name ?? "?").charAt(0).toUpperCase();
              const alignRight = index % 2 !== 0;
              const intensity = Math.min(
                1,
                Math.max(0, intervention.intensity),
              );
              const emotionColor =
                EMOTION_COLORS[intervention.emotion.toUpperCase()] ||
                "var(--foreground)";

              const cleanContent = intervention.content
                .replace(/\[.*?\]/g, "")
                .trim();

              return (
                <m.article
                  key={intervention.intervention_id}
                  className={`flex gap-3 group ${alignRight ? "flex-row-reverse" : "flex-row"}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: alignRight ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.3, ease: "easeOut", delay: index * 0.05 }}
                >
                  <Avatar className="mt-1 size-9 shrink-0 ring-2 ring-background transition-all hover:scale-105">
                    <AvatarImage
                      src={isDeletedSpeaker ? "/avatars/epher-deleted.svg" : speaker?.avatar_download_url ?? undefined}
                      alt={speakerName}
                    />
                    <AvatarFallback className="bg-surface-page text-foreground font-mono text-[10px]">
                      {avatarFallbackText}
                    </AvatarFallback>
                  </Avatar>

                  <div
                    className={`max-w-[82%] ${alignRight ? "items-end" : "items-start"} flex flex-col gap-1.5`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/80">
                      {speakerName}
                    </p>

                    <div
                      className={`w-full rounded-md border px-3 py-2.5 shadow-floating md:px-4 md:py-3 ${alignRight ? "border-border bg-surface-page" : "border-border bg-surface-muted"}`}
                    >
                      <p className="font-mono text-[11px] leading-relaxed text-foreground md:text-xs">
                        {cleanContent}
                      </p>
                    </div>

                    <div className="mt-1 w-full rounded-md border border-border px-3 py-2">
                      <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.2em]">
                        <span style={{ color: emotionColor }}>
                          {t(`emotions.${intervention.emotion.toUpperCase()}`)}
                        </span>
                        <span className="text-text-secondary">
                          {Math.round(intensity * 100)}%
                        </span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-none bg-surface-muted">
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
                </m.article>
              );
            })
            )}
          </div>
        </aside>
      </m.div>

      <DeleteDebateModal
        isOpen={debateToDelete !== null}
        debate={debates.find((d) => d.debate_id === debateToDelete) ?? null}
        onClose={() => setDebateToDelete(null)}
      />

      <RagSourcesModal
        isOpen={isSourcesModalOpen}
        onClose={() => setIsSourcesModalOpen(false)}
        debateTitle={activeDebate?.title ?? ""}
        data={speakerSourcesQuery.data}
        isLoading={speakerSourcesQuery.isLoading}
      />

      <DebateSettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        debateTitle={activeDebate?.title ?? ""}
        settings={{
          rag_relevance_threshold: activeDebate?.rag_relevance_threshold ?? null,
          rag_hybrid_cosine_weight: activeDebate?.rag_hybrid_cosine_weight ?? null,
          rag_hybrid_bm25_weight: activeDebate?.rag_hybrid_bm25_weight ?? null,
          rag_rerank_top_k: activeDebate?.rag_rerank_top_k ?? null,
          script_temperature: activeDebate?.script_temperature ?? null,
          chunks_per_speaker: activeDebate?.chunks_per_speaker ?? null,
          target_total_words: activeDebate?.target_total_words ?? null,
        }}
      />
    </div>
  );
}
