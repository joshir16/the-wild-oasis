import BookingDataBox from "./BookingDataBox";

import { useMoveBack } from "../../hooks/useMoveBack";
import { Badge, Button, Spinner } from "cassini-ui";
import { useBooking } from "./useBooking";
import { useNavigate } from "react-router";

function BookingDetail() {
  const navigate = useNavigate();
  const { booking, isLoading } = useBooking();

  const moveBack = useMoveBack();

  const status = booking?.status || "";

  if (isLoading) return <Spinner />;

  return (
    <>
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <h1 className="text-3xl font-semibold">Booking #{booking.id}</h1>
          <Badge
            variant={
              status === "checked-in"
                ? "success"
                : status === "checked-out"
                  ? "primary"
                  : "warning"
            }
            size="sm"
            className="text-[10px]"
          >
            {status.replace("-", " ").toUpperCase()}
          </Badge>
        </div>
        <Button variant={"ghost"} onClick={moveBack}>
          &larr; Back
        </Button>
      </div>

      <BookingDataBox booking={booking} />

      <div className="flex gap-4 justify-end">
        <Button
          variant={"primary"}
          disabled={status === "checked-in"}
          onClick={() => navigate(`/checkin/${booking.id}`)}
        >
          Check In
        </Button>

        <Button variant={"secondary"} onClick={moveBack}>
          Back
        </Button>
      </div>
    </>
  );
}

export default BookingDetail;
