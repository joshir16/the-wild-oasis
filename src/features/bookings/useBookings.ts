import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import {
  getBookings,
  type BookingFilter,
  type BookingSort,
} from "../../services/apiBookings";
import { PAGE_SIZE } from "../../utils/constant";

export function useBookings() {
  const [searchParams] = useSearchParams();
  const queryClient = useQueryClient();

  // 1. Filter
  const filterValue = searchParams.get("status");
  const filter: BookingFilter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", value: filterValue };

  // 2. Sort
  const sortByRaw = searchParams.get("sortBy") ?? "startDate-desc";
  const [field, direction] = sortByRaw.split("-");
  const sortBy: BookingSort = field
    ? { field, direction: direction === "asc" ? "asc" : "desc" }
    : null;

  // 3. Pagination
  const rawPage = Number(searchParams.get("page"));
  const page = !Number.isInteger(rawPage) || rawPage < 1 ? 1 : rawPage;

  const { isPending, error, data } = useQuery({
    queryKey: ["bookings", filter, sortBy, page],
    queryFn: () => getBookings(filter, sortBy, page),
  });

  const bookings = data?.bookings ?? [];
  const count = data?.count ?? 0;

  // Optional: prefetch next and previous pages
  const pageCount = Math.ceil(count / PAGE_SIZE);
  if (page < pageCount) {
    queryClient.query({
      queryKey: ["bookings", filter, sortBy, page + 1],
      queryFn: () => getBookings(filter, sortBy, page + 1),
    });
  }
  if (page > 1) {
    queryClient.query({
      queryKey: ["bookings", filter, sortBy, page - 1],
      queryFn: () => getBookings(filter, sortBy, page - 1),
    });
  }

  return { isPending, error, bookings, count };
}
