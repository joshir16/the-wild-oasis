import { Spinner } from "@cassini-ui/react";
import { useRecentBookings } from "./useRecentBookings";
import { useRecentStays } from "./useRecentStays";
import Stats from "./Stats";
import { useCabins } from "../cabins/useCabins";
import SalesChart from "./SalesChart";
import DurationChart from "./DurationChart";
import TodayActivity from "../check-in-out/TodayActivity";

export default function DashboardLayout() {
  const { isPending, bookings } = useRecentBookings();
  const {
    isPending: isStaysPending,
    confirmedStays,
    numDays,
  } = useRecentStays();
  const { cabins, isPending: isCabinsLoading } = useCabins();

  if (isPending || isStaysPending || isCabinsLoading) <Spinner />;

  return (
    <div className="grid grid-cols-4 grid-rows-[auto_21.25rem_auto] gap-6">
      <Stats
        bookings={bookings}
        confirmedStays={confirmedStays}
        numDays={numDays}
        cabinCount={cabins.length}
      />
      <TodayActivity />
      <DurationChart confirmedStays={confirmedStays} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </div>
  );
}
