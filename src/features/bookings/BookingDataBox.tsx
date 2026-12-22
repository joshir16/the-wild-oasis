import { format, isToday } from "date-fns";
import { Badge } from "@cassini-ui/react";
import {
  HiOutlineChatBubbleBottomCenterText,
  HiOutlineCheckCircle,
  HiOutlineCurrencyDollar,
  HiOutlineHomeModern,
} from "react-icons/hi2";

import DataItem from "../../ui/DataItem";
import { Flag } from "../../ui/Flag";
import type { Booking } from "../../types/types";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";

type BookingDataBoxProps = {
  booking: Booking;
};

function BookingDataBox({ booking }: BookingDataBoxProps) {
  const {
    created_at,
    startDate,
    endDate,
    numNights,
    numGuests,
    cabinPrice,
    extraPrice,
    totalPrice,
    hasBreakfast,
    observations,
    isPaid,
    guests,
    cabins,
  } = booking;

  const guestName = guests?.fullName ?? "Guest";
  const email = guests?.email ?? "—";
  const nationality = guests?.nationality ?? "";
  const countryFlag = guests?.countryFlag;
  const nationalID = guests?.nationalID ?? "—";
  const cabinName = cabins?.name ?? "—";

  return (
    <section className="overflow-hidden rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0)">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-(--color-brand-500) px-10 py-5 text-lg font-medium text-[#e0e7ff]">
        <div className="flex items-center gap-4 text-lg font-semibold">
          <HiOutlineHomeModern className="size-8 shrink-0" />
          <p>
            {numNights} nights in Cabin{" "}
            <span className="ml-1 font-['Sono'] text-xl">{cabinName}</span>
          </p>
        </div>

        <p>
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}
          ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>
      </header>

      <section className="px-10 pt-8 pb-3">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-(--color-grey-500)">
          {countryFlag && (
            <Flag src={countryFlag} alt={`Flag of ${nationality}`} />
          )}
          <p className="font-medium text-(--color-grey-700)">
            {guestName} {numGuests > 1 ? `+ ${numGuests - 1} guests` : ""}
          </p>
          <span>&bull;</span>
          <p>{email}</p>
          <span>&bull;</span>
          <p>National ID {nationalID}</p>
        </div>

        {observations && (
          <DataItem
            icon={<HiOutlineChatBubbleBottomCenterText />}
            label="Observations"
          >
            {observations}
          </DataItem>
        )}

        <DataItem icon={<HiOutlineCheckCircle />} label="Breakfast included?">
          <Badge variant={hasBreakfast ? "success" : "primary"} size="sm">
            {hasBreakfast ? "Yes" : "No"}
          </Badge>
        </DataItem>

        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-(--border-radius-sm) px-8 py-4 [&_svg]:size-6 [&_svg]:text-current! ${
            isPaid
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          <DataItem icon={<HiOutlineCurrencyDollar />} label="Total price">
            {formatCurrency(totalPrice)}
            {hasBreakfast &&
              ` (${formatCurrency(cabinPrice)} cabin + ${formatCurrency(
                extraPrice,
              )} breakfast)`}
          </DataItem>

          <Badge
            variant={isPaid ? "success" : "warning"}
            size="sm"
            className="uppercase tracking-wide"
          >
            {isPaid ? "Paid" : "Will pay at property"}
          </Badge>
        </div>
      </section>

      <footer className="px-10 py-4 text-right text-xs text-(--color-grey-500)">
        <p>Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}</p>
      </footer>
    </section>
  );
}

export default BookingDataBox;
