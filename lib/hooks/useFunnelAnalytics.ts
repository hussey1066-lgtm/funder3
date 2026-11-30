"use client";

import { useQuery } from "@tanstack/react-query";

export function useFunnelAnalytics() {
  return useQuery({
    queryKey: ["analytics", "funnel"],
    queryFn: async () => {
      const res = await fetch(
        "/api/v1/analytics/funnel"
      );

      if (!res.ok) {
        throw new Error(
          "Failed to fetch funnel data"
        );
      }

      return res.json();
    },
  });
}
