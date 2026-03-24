import React from "react";
import Stat from "./Stat";
import {
  HiOutlineBanknotes,
  HiOutlineBriefcase,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
} from "react-icons/hi2";
import { formatCurrency } from "../../utils/helpers";

const Stats = ({ allStays, confirmed, numDays, cabinCount }) => {
  const totalStays = allStays?.length;
  const sale = allStays.reduce((acc, cur) => acc + cur.totalPrice, 0);
  const checkIns = confirmed?.length;

  //occupancy
  const occupancy =
    confirmed?.reduce((acc, cur) => acc + cur.numNights, 0) /
    (numDays * cabinCount);

  return (
    <>
      <Stat
        title="All stays"
        color="blue"
        icon={<HiOutlineBriefcase />}
        value={totalStays}
      />

      <Stat
        title="Sales"
        color="green"
        icon={<HiOutlineBanknotes />}
        value={formatCurrency(sale)}
      />

      <Stat
        title="checkIns"
        color="indigo"
        icon={<HiOutlineCalendarDays />}
        value={checkIns}
      />

      <Stat
        title="Occupancy days"
        color="yellow"
        icon={<HiOutlineChartBar />}
        value={Math.round(occupancy * 100) + "%"}
      />
    </>
  );
};

export default Stats;
