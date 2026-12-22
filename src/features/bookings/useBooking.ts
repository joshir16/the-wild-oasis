import { skipToken, useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { getBooking } from "../../services/apiBookings";

export function useBooking() {
  const { bookingId } = useParams<{ bookingId: string }>();

  const {
    isLoading,
    data: booking,
    error,
  } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: bookingId ? () => getBooking(bookingId) : skipToken,
    retry: false,
  });

  return { isLoading, error, booking };
}
