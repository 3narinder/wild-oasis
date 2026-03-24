import { useQuery } from "@tanstack/react-query";
import { getMe as getMeApi } from "../../services/apiAuth.js";

export const useCurrentUser = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: getMeApi,
    retry: false,
  });

  return {
    user: data?.user,
    isLoading,
    isAuthenticated: data?.isAuthenticated,
    error,
  };
};
