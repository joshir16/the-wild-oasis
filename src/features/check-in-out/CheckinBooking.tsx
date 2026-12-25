import BookingDataBox from "../bookings/BookingDataBox";

import { useMoveBack } from "../../hooks/useMoveBack";
import { Button, Label, Spinner } from "cassini-ui";
import { useBooking } from "../bookings/useBooking";
import { Checkbox } from "@cassini-ui/react";
import { formatCurrency } from "../../utils/helpers";
import { useState } from "react";
import { useCheckin } from "./useCheckin";
import { useSettings } from "../settings/useSettings";

function CheckinBooking() {
  const [confirmPayment, setConfirmPayment] = useState<boolean | null>(null);
  const [addBreakfast, setAddBreakfast] = useState(false);

  const { booking, isLoading } = useBooking();
  const moveBack = useMoveBack();
  const { checkin, isCheckingIn } = useCheckin();
  const { settings, isLoading: isLoadingSettings } = useSettings();

  if (isLoading || !booking || isLoadingSettings) return <Spinner />;

  const {
    id: bookingId,
    guests,
    totalPrice,
    isPaid,
    hasBreakfast,
    numGuests,
    numNights,
  } = booking;

  const isAlreadyFullyPaid = isPaid && !addBreakfast;
  const confirmPaid = confirmPayment ?? isAlreadyFullyPaid;

  const optionalBreakfastPrice =
    (settings?.breakfastPrice ?? 0) * numNights * numGuests;

  function handleToggleBreakfast() {
    setAddBreakfast(!addBreakfast);
    setConfirmPayment(!addBreakfast ? false : null);
  }

  function handleCheckin() {
    if (!confirmPaid) return;

    if (addBreakfast) {
      checkin({
        bookingId,
        breakfast: {
          hasBreakfast: addBreakfast,
          extraPrice: optionalBreakfastPrice,
          totalPrice: totalPrice + optionalBreakfastPrice,
        },
      });
    } else {
      checkin({ bookingId, breakfast: {} });
    }
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">
          Check in booking #{bookingId}
        </h1>
        <Button variant="ghost" onClick={moveBack}>
          &larr; Back
        </Button>
      </div>

      <BookingDataBox booking={booking} />

      {!hasBreakfast && (
        <div className="flex items-center gap-4 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6">
          <Checkbox
            id="addBreakfast"
            checked={addBreakfast}
            disabled={isCheckingIn}
            onChange={handleToggleBreakfast}
          />
          <Label htmlFor="addBreakfast">
            Want to add breakfast for {formatCurrency(optionalBreakfastPrice)}?
          </Label>
        </div>
      )}

      <div className="flex items-center gap-4 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6">
        <Checkbox
          id="confirm"
          checked={confirmPaid}
          disabled={isAlreadyFullyPaid || isCheckingIn}
          onChange={() => setConfirmPayment(!confirmPaid)}
        />
        <Label htmlFor="confirm">
          I confirm that {guests?.fullName} has paid the total amount of{" "}
          {!addBreakfast
            ? formatCurrency(totalPrice)
            : `${formatCurrency(totalPrice + optionalBreakfastPrice)} (${formatCurrency(
                totalPrice,
              )} + ${formatCurrency(optionalBreakfastPrice)} breakfast)`}
        </Label>
      </div>

      <div className="flex justify-end gap-4">
        <Button onClick={handleCheckin} disabled={!confirmPaid || isCheckingIn}>
          Check in booking #{bookingId}
        </Button>

        <Button variant="secondary" onClick={moveBack}>
          Back
        </Button>
      </div>
    </>
  );
}
export default CheckinBooking;
