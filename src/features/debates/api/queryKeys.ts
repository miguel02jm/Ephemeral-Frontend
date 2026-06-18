export const debatesQueryKeys = {
  all: ["debates"] as const,
  list: ["debates", "list"] as const,
  detail: (debateId: string | null) => ["debates", "detail", debateId] as const,
  interventions: (debateId: string | null) =>
    ["debates", "interventions", debateId] as const,
  speakerSources: (debateId: string | null) =>
    ["debates", "speaker-sources", debateId] as const,
};
