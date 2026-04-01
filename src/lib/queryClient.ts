import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: true,
      staleTime: 15 * 1000,
      gcTime: 5 * 60 * 1000,
      refetchOnMount: true,
    },
    mutations: {
      retry: 0,
    },
  },
});
