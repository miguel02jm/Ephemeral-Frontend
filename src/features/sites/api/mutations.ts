import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerSite, verifySite } from "@/features/sites/client/siteApi";
import { sitesQueryKeys } from "@/features/sites/api/queryKeys";

export function useRegisterSiteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerSite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sitesQueryKeys.list });
    },
  });
}

export function useVerifySiteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifySite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sitesQueryKeys.list });
    },
  });
}
