import React, { useState } from "react";
import { MessageSquare, ListMusic, SkipBack, SkipForward } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import InputSearch from "@/components/shadcn-studio/input/InputSearch";
import MultipleSelector, { type Option } from "@/components/ui/multi-select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

interface Speaker {
  speaker_id: string;
  name: string;
  personality: string;
  avatar_url: string;
  voice_url: string;
  affinities_active: boolean;
  created_at: string;
  updated_at: string;
  users_id: string;
}

interface Debate {
  debate_id: string;
  user_id: string;
  title: string;
  web_content: string;
  status: "COMPLETED" | "PENDING" | "IN_PROGRESS";
  audio_url: string;
  speakers: Speaker[];
  created_at: string;
}

const DEBATES: Debate[] = [
  {
    debate_id: "99235d34-0d77-463c-8b4a-d9f9862e2ac4",
    user_id: "c732d723-86ff-4340-b00c-82fe562828a8",
    title: "El Cirujano Digital: ¿Podrá un algoritmo sustituir al bisturí?",
    web_content:
      "Un nuevo estudio internacional propone el uso de modelos de aprendizaje profundo para automatizar las cirugías de columna.",
    status: "COMPLETED",
    audio_url: "",
    speakers: [
      {
        speaker_id: "0a93558b-68f6-455f-973f-c13c4a2ad32d",
        name: "Dr. Rachel",
        personality: "General practitioner specialized in family medicine.",
        avatar_url:
          "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: true,
        created_at: "2026-02-11T19:23:04.580048Z",
        updated_at: "2026-02-11T19:23:04.580048Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
      {
        speaker_id: "05604110-ee1c-4f5e-a9db-1da6f262300a",
        name: "Stephen",
        personality: "Technical assistant specialized in programming.",
        avatar_url:
          "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f921?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: false,
        created_at: "2026-02-11T19:13:38.159174Z",
        updated_at: "2026-02-11T19:13:38.159174Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
    ],
    created_at: "2026-02-13T16:03:34.764314Z",
  },
  {
    debate_id: "a1b2c3d4-0001-0001-0001-000000000002",
    user_id: "c732d723-86ff-4340-b00c-82fe562828a8",
    title: "¿Es ético usar IA para tomar decisiones judiciales?",
    web_content:
      "Cortes de varios países experimentan con sistemas de IA para asistir en sentencias penales.",
    status: "COMPLETED",
    audio_url: "",
    speakers: [
      {
        speaker_id: "spk-001",
        name: "Ana Torres",
        personality: "Jueza con 20 años de experiencia en derecho penal.",
        avatar_url:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: true,
        created_at: "2026-01-10T10:00:00Z",
        updated_at: "2026-01-10T10:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
      {
        speaker_id: "spk-002",
        name: "Mark Ellis",
        personality: "Ingeniero de IA defensor de la automatización.",
        avatar_url:
          "https://images.unsplash.com/photo-1516280440502-3c811446b0a1?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: false,
        created_at: "2026-01-10T10:00:00Z",
        updated_at: "2026-01-10T10:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
    ],
    created_at: "2026-02-20T09:15:00Z",
  },
  {
    debate_id: "a1b2c3d4-0001-0001-0001-000000000003",
    user_id: "c732d723-86ff-4340-b00c-82fe562828a8",
    title: "Redes sociales: ¿plataformas de libre expresión o cámaras de eco?",
    web_content:
      "Los algoritmos de recomendación priorizan el engagement sobre la veracidad, creando burbujas informativas.",
    status: "COMPLETED",
    audio_url: "",
    speakers: [
      {
        speaker_id: "spk-003",
        name: "Laura Kim",
        personality: "Socióloga experta en comportamiento digital.",
        avatar_url:
          "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: true,
        created_at: "2026-01-15T08:00:00Z",
        updated_at: "2026-01-15T08:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
      {
        speaker_id: "spk-004",
        name: "Carlos Vega",
        personality: "Periodista defensor de la libertad de prensa.",
        avatar_url:
          "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: false,
        created_at: "2026-01-15T08:00:00Z",
        updated_at: "2026-01-15T08:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
    ],
    created_at: "2026-03-01T14:30:00Z",
  },
  {
    debate_id: "a1b2c3d4-0001-0001-0001-000000000004",
    user_id: "c732d723-86ff-4340-b00c-82fe562828a8",
    title: "El futuro del trabajo: automatización vs. empleo humano",
    web_content:
      "Se estima que el 40% de los trabajos actuales serán automatizados antes de 2035.",
    status: "PENDING",
    audio_url: "",
    speakers: [
      {
        speaker_id: "spk-005",
        name: "Elena Marsh",
        personality: "Economista especializada en mercado laboral.",
        avatar_url:
          "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f921?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: true,
        created_at: "2026-02-01T12:00:00Z",
        updated_at: "2026-02-01T12:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
      {
        speaker_id: "spk-006",
        name: "James Ford",
        personality: "CEO de una startup de robótica industrial.",
        avatar_url:
          "https://images.unsplash.com/photo-1516280440502-3c811446b0a1?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: false,
        created_at: "2026-02-01T12:00:00Z",
        updated_at: "2026-02-01T12:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
    ],
    created_at: "2026-03-05T11:00:00Z",
  },
  {
    debate_id: "a1b2c3d4-0001-0001-0001-000000000005",
    user_id: "c732d723-86ff-4340-b00c-82fe562828a8",
    title: "Energía nuclear: ¿solución climática o riesgo inaceptable?",
    web_content:
      "Con la crisis energética global, varios países retoman planes de construcción de plantas nucleares de nueva generación.",
    status: "IN_PROGRESS",
    audio_url: "",
    speakers: [
      {
        speaker_id: "spk-007",
        name: "Prof. Müller",
        personality:
          "Físico nuclear con 30 años en investigación de reactores.",
        avatar_url:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: true,
        created_at: "2026-03-01T09:00:00Z",
        updated_at: "2026-03-01T09:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
      {
        speaker_id: "spk-008",
        name: "Sofia Green",
        personality: "Activista medioambiental de Greenpeace.",
        avatar_url:
          "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&w=600&q=80",
        voice_url: "",
        affinities_active: false,
        created_at: "2026-03-01T09:00:00Z",
        updated_at: "2026-03-01T09:00:00Z",
        users_id: "c732d723-86ff-4340-b00c-82fe562828a8",
      },
    ],
    created_at: "2026-03-06T08:00:00Z",
  },
];

export default function Debates() {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [selectedSpeakers, setSelectedSpeakers] = useState<Option[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"all" | "week" | "month">("all");

  const speakerOptions: Option[] = Array.from(
    new Map(
      DEBATES.flatMap((d) =>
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
        ? DEBATES
        : DEBATES.filter((d) =>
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
  const activeCover = activeDebate?.speakers[0]?.avatar_url ?? "";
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

  return (
    <div className="relative w-full h-full overflow-hidden font-sans select-none flex flex-col items-center justify-center bg-background">
      {/* Buscador */}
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

      {/* Carrusel Cover Flow */}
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
                        src={speaker.avatar_url}
                        alt={speaker.name}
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

      {/* Barra de Reproductor Inferior */}
      <div className="relative z-20 w-[90%] max-w-6xl bg-card border border-border rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.1)] px-8 py-4">
        {/* Info del debate activo */}
        <div className="flex items-center gap-4 mb-3">
          <img
            src={activeCover}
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

        {/* Audio Player */}
        <AudioPlayer key={activeDebate?.debate_id} className="w-full">
          <AudioPlayerElement src={activeDebate?.audio_url ?? ""} />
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
      </div>

      <style>{`
        @keyframes bounce-short {
          0%, 100% { height: 4px; }
          50% { height: 12px; }
        }
        @keyframes bounce-tall {
          0%, 100% { height: 8px; }
          50% { height: 20px; }
        }
        @keyframes bounce-medium {
          0%, 100% { height: 6px; }
          50% { height: 16px; }
        }
      `}</style>
    </div>
  );
}
