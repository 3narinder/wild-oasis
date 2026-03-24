import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { fetchStaysAfterDate } from "../../services/apiBookings";

export const useRecentStays = () => {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  // 🔹 Get days from query params, default 7
  const days = Number(searchParams.get("last")) || 7;

  const { data, isLoading, error } = useQuery({
    queryKey: ["bookings", days],
    queryFn: () => fetchStaysAfterDate(days),
    keepPreviousData: true,
  });

  // 🔹 Optional: prefetch next “days” set for smoother UX
  const nextDays = days + 7;
  queryClient.prefetchQuery({
    queryKey: ["bookings", nextDays],
    queryFn: () => fetchStaysAfterDate(nextDays),
    keepPreviousData: true,
  });

  return {
    isLoading,
    error,
    days,
    total: data?.total ?? 0,
    confirmed: data?.confirmed?.data ?? [],
    unconfirmed: data?.unconfirmed?.data ?? [],
    allStays: data?.data ?? [],
  };
};
