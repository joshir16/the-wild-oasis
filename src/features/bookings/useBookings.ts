import { useQuery } from "@tanstack/react-query";
import {
  getBookings,
  type BookingFilter,
  type BookingSort,
} from "../../services/apiBookings";
import { useSearchParams } from "react-router";

export function useBookings() {
  const [searchParams] = useSearchParams();

  // Filter
  const filterValue = searchParams.get("status");
  const filter: BookingFilter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue };

  // Sort
  const sortByRaw = searchParams.get("sortBy") ?? "startDate-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy: BookingSort = field
    ? { field, direction: direction === "asc" ? "asc" : "desc" }
    : null;

  const {
    isPending,
    error,
    data: bookings = [],
  } = useQuery({
    queryKey: ["bookings", filter, sortBy],
    queryFn: () => getBookings(filter, sortBy),
  });

  return { isPending, error, bookings };
}
