import styled from "styled-components";
import { useRecentStays } from "./useRecentStays";
import Spinner from "../../ui/Spinner";
import Stats from "./Stats";
import { useCabin } from "../cabins/useCabins";
import SalesChart from "./SalesChart";
import DurationChart from "./DurationChart";
import Today from "../check-in-out/TodayActivity";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

const DashboardLayout = () => {
  const { allStays, confirmed, isLoading, days } = useRecentStays();

  const { cabins, isLoading: isCabinLoading } = useCabin();

  if (isLoading || isCabinLoading) return <Spinner />;

  return (
    <StyledDashboardLayout>
      <Stats
        allStays={allStays}
        confirmed={confirmed}
        numDays={days}
        cabinCount={cabins?.length}
      />

      <Today />

      <DurationChart confirmed={confirmed} />

      <SalesChart allStays={allStays} days={days} />
    </StyledDashboardLayout>
  );
};

export default DashboardLayout;
