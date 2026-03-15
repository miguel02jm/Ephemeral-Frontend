import React, { useEffect, useState } from "react";
import { MessageSquare, ListMusic, SkipBack, SkipForward } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import InputSearch from "@/components/shadcn-studio/input/InputSearch";
import MultipleSelector, { type Option } from "@/components/ui/multi-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDebateStore } from "../store/debateStore";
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
  const [loading, setLoading] = useState(true);
  const debates = useDebateStore((s) => s.debates);
  const getDebates = useDebateStore((s) => s.getDebates);
  const { t } = useTranslation();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [activeIndex, setActiveIndex] = useState<number>(0);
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
    setActiveIndex(0);
  };

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    setActiveIndex(0);
  };

  const handleDateFilter = (val: string) => {
    setDateFilter(val as "all" | "week" | "month");
    setActiveIndex(0);
  };

  const activeDebate = filteredDebates[activeIndex] ?? filteredDebates[0];
  const activeCover = activeDebate?.speakers[0]?.avatar_url ?? undefined;
  const activeSpeakerNames =
    activeDebate?.speakers.map((s) => s.name).join(" & ") ?? "";

  const getCardStyles = (index: number) => {
    const offset = index - activeIndex;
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
    if (activeIndex < filteredDebates.length - 1)
      setActiveIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (activeIndex > 0) setActiveIndex((prev) => prev - 1);
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        await getDebates();
      } catch (err) {
        console.error("Failed to load debates:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  if (!isAuthenticated) {
    return (
      <div className="w-full h-full bg-background flex items-center justify-center">
        <p className="font-heading text-muted-foreground text-4xl uppercase">
          {t("debates.no_debates_found")}
        </p>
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
          const _cover = debate.speakers[0]?.avatar_url ?? "";
          const _speakerNames = debate.speakers.map((s) => s.name).join(" & ");
          void _isActive;
          void _cover;
          void _speakerNames;

          return (
            <div
              key={debate.debate_id}
              onClick={() => setActiveIndex(index)}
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
                        src={speaker.avatar_url ?? undefined}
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
              disabled={activeIndex === 0}
              className="p-2 hover:bg-accent rounded-full transition-colors disabled:opacity-40"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={activeIndex === filteredDebates.length - 1}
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
            {t("debates.no_audio_available", "No audio available")}
          </div>
        )}
      </div>
    </div>
  );
}
