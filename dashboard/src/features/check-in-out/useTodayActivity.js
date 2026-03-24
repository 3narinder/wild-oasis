import { useQuery } from "@tanstack/react-query";
import { getTodayActivity } from "../../services/apiBookings";

export const useTodayActivity = () => {
  const { isLoading, data: todayActivities } = useQuery({
    queryFn: getTodayActivity,
    queryKey: ["today-activity"],
  });

  return { isLoading, todayActivities };
};
