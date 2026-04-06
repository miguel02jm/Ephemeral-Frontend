import React, { useEffect, useState } from "react";
import { MessageSquare, ListMusic, SkipBack, SkipForward } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import InputSearch from "@/components/shadcn-studio/input/InputSearch";
import MultipleSelector, { type Option } from "@/components/ui/multi-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebateStore } from "../store/debateStore";
import { useDebatesQuery } from "../api/useDebates";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/features/auth/store/authStore";
import {
  AudioPlayer,
  AudioPlayerElement,
  AudioPlayerControlBar,
  AudioPlayerPlayButton,
  AudioPlayerSeekBackwardButton,
  AudioPlayerSeekForwardButton,
  AudioPlayerTimeDisplay,
  AudioPlayerTimeRange,
  AudioPlayerDurationDisplay,
  AudioPlayerMuteButton,
  AudioPlayerVolumeRange,
} from "@/components/ai-elements/audio-player";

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
    let result =
      selectedSpeakers.length === 0
        ? debates
        : debates.filter((d) =>
            selectedSpeakers.every((sel) =>
              d.speakers.some((s) => s.speaker_id === sel.value),
            ),
          );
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
  const activeCover = activeDebate?.speakers[0]?.avatar_download_url ?? undefined;
  const activeSpeakerNames =
    activeDebate?.speakers.map((s) => s.name).join(" & ") ?? "";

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
    <div className="relative w-full h-full overflow-hidden font-sans select-none flex flex-col items-center justify-center bg-background">
      <div className="relative z-50 w-full max-w-7xl px-8 mb-6 flex items-center gap-4">
        <div className="flex-1">
          <InputSearch
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search by debate title..."
          />
        </div>
        <div className="w-72">
          <MultipleSelector
            value={selectedSpeakers}
            onChange={handleSpeakerChange}
            options={speakerOptions}
            placeholder="Filter by speaker..."
            emptyIndicator={
              <p className="text-center text-sm">No speakers found</p>
            }
          />
        </div>
        <Tabs value={dateFilter} onValueChange={handleDateFilter}>
          <TabsList className="bg-background rounded-none border-b p-0">
            {(["all", "week", "month"] as const).map((val) => (
              <TabsTrigger
                key={val}
                value={val}
                className="bg-background data-[state=active]:border-primary dark:data-[state=active]:border-primary h-full rounded-none border-b-2 border-transparent data-[state=active]:shadow-none!"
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

      <div
        className="relative z-10 w-full max-w-7xl h-[560px] flex items-center justify-center mb-20 overflow-visible"
        style={{ perspective: "1200px" }}
      >
        {filteredDebates.map((debate, index) => {
          const _isActive = index === activeIndex;
          const styles = getCardStyles(index);
          const _cover = debate.speakers[0]?.avatar_download_url ?? "";
          const _speakerNames = debate.speakers.map((s) => s.name).join(" & ");
          void _isActive;
          void _cover;
          void _speakerNames;

          return (
            <div
              key={debate.debate_id}
              onClick={() => setActiveDebateId(debate.debate_id)}
              className="absolute w-96 h-[28rem] rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ease-out shadow-2xl border border-white/10 bg-black/40 backdrop-blur-md flex flex-col items-center justify-between p-8"
              style={styles}
            >
              <div className="flex-1 flex flex-col items-center justify-center gap-6">
                <div className="flex -space-x-3">
                  {debate.speakers.map((speaker) => (
                    <Avatar
                      key={speaker.speaker_id}
                      className="size-16 ring-2 ring-white/20"
                    >
                      <AvatarImage
                        src={speaker.avatar_download_url ?? undefined}
                        alt={speaker.name}
                        onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                          try {
                            e.currentTarget.src = undefined as unknown as string;
                          } catch (err) {
                            /* ignore */
                          }
                        }}
                      />
                      <AvatarFallback>{speaker.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
                <h3 className="text-white text-xl font-bold tracking-tight text-center drop-shadow-md leading-snug">
                  {debate.title}
                </h3>
                <Button
                  variant="default"
                  size="sm"
                  className="animate-heartbeat mt-2"
                  style={
                    {
                      "--heartbeat-color": "var(--primary)",
                    } as React.CSSProperties
                  }
                  onClick={(e) => e.stopPropagation()}
                >
                  More details
                </Button>
              </div>
              <div className="w-full flex justify-end">
                <p className="text-white/50 text-xs">
                  {new Date(debate.created_at).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative z-20 w-[90%] max-w-6xl bg-card border border-border rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.1)] px-8 py-4">
        <div className="flex items-center gap-4 mb-3">
          <img
            src={activeCover ?? undefined}
            alt="Thumbnail"
            className="w-10 h-10 rounded-xl object-cover shadow-md"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold truncate text-card-foreground">
              {activeDebate?.title}
            </h4>
            <p className="text-xs text-muted-foreground truncate">
              {activeSpeakerNames}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={filteredDebates.length === 0 || resolvedActiveIndex === 0}
              className="p-2 hover:bg-accent rounded-full transition-colors disabled:opacity-40"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={
                filteredDebates.length === 0 ||
                resolvedActiveIndex >= filteredDebates.length - 1
              }
              className="p-2 hover:bg-accent rounded-full transition-colors disabled:opacity-40"
            >
              <SkipForward className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <MessageSquare className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-accent rounded-full transition-colors">
              <ListMusic className="w-4 h-4" />
            </button>
          </div>
        </div>

        {activeDebate?.audio_url ? (
          <AudioPlayer key={activeDebate.debate_id} className="w-full">
            <AudioPlayerElement src={activeDebate.audio_url} />
            <AudioPlayerControlBar>
              <AudioPlayerPlayButton />
              <AudioPlayerSeekBackwardButton />
              <AudioPlayerSeekForwardButton />
              <AudioPlayerTimeDisplay />
              <AudioPlayerTimeRange />
              <AudioPlayerDurationDisplay />
              <AudioPlayerMuteButton />
              <AudioPlayerVolumeRange />
            </AudioPlayerControlBar>
          </AudioPlayer>
        ) : (
          <div className="w-full py-8 text-center text-sm text-muted-foreground">
            {t("debates.no_audio_available")}
          </div>
        )}
      </div>
    </div>
  );
}
