import { QueryClient, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getBookings } from "../../services/apiBookings";
import { PAGE_SIZE } from "../../utils/constants";

export const useBookings = () => {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();

  const status = searchParams.get("status") || "all";
  const sortBy = searchParams.get("sortBy") || "startDate-desc";
  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading, error } = useQuery({
    queryKey: ["bookings", status, sortBy, page],
    queryFn: () => getBookings({ status, sortBy, page }),
    keepPreviousData: true,
  });

  //Pre-fetch booking Query
  const pageCount = Math.ceil(data?.total / PAGE_SIZE);

  if (page < pageCount)
    queryClient.prefetchQuery({
      queryKey: ["bookings", status, sortBy, page + 1],
      queryFn: () => getBookings({ status, sortBy, page: page + 1 }),
      keepPreviousData: true,
    });

  if (page > 1)
    queryClient.prefetchQuery({
      queryKey: ["bookings", status, sortBy, page - 1],
      queryFn: () => getBookings({ status, sortBy, page: page - 1 }),
      keepPreviousData: true,
    });

  return {
    isLoading,
    error,
    bookings: data?.data ?? [],
    count: data?.total ?? 0,
  };
};
