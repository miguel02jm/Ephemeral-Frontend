export const speakersQueryKeys = {
  all: ["speakers"] as const,
  list: ["speakers", "list"] as const,
  sources: (speakerId: string | null) =>
    ["speakers", "sources", speakerId] as const,
  relationships: (speakerId: string | null) =>
    ["speakers", "relationships", speakerId] as const,
};
