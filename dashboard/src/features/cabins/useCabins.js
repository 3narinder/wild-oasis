import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { getCabins } from "../../services/apiCabins";

export const useCabin = () => {
  const [searchParams] = useSearchParams();

  const discount = searchParams.get("discount") || "all";
  const sortBy = searchParams.get("sortBy") || "name-asc";

  const {
    data: cabins,
    isPending,
    error,
  } = useQuery({
    queryKey: ["cabins", discount, sortBy], // 🔥 important
    queryFn: () => getCabins({ discount, sortBy }),
  });

  return { isPending, error, cabins };
};
