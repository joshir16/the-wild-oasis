import { useNavigate } from "react-router";
import { Button } from "@cassini-ui/react";
import CheckoutButton from "./CheckoutButton";

export type TodayActivityItem = {
  id: number;
  status: "unconfirmed" | "checked-in" | "checked-out";
  numNights: number;
  guests: {
    fullName: string;
    nationality: string;
    countryFlag: string;
  } | null;
};

type TodayItemProps = {
  activity: TodayActivityItem;
};

export default function TodayItem({ activity }: TodayItemProps) {
  const navigate = useNavigate();
  const { id, status, guests, numNights } = activity;

  return (
    <li className="grid grid-cols-[5.625rem_1.25rem_1fr_4.375rem_5.625rem] items-center gap-3 border-b border-(--color-grey-100) py-2 text-sm first:border-t">
      {status === "unconfirmed" && (
        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-[11px] font-semibold uppercase text-green-700">
          Arriving
        </span>
      )}
      {status === "checked-in" && (
        <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-[11px] font-semibold uppercase text-blue-700">
          Departing
        </span>
      )}

      {guests?.countryFlag ? (
        <img
          src={guests.countryFlag}
          alt={`Flag of ${guests.nationality}`}
          className="block max-w-5 rounded-(--border-radius-tiny) border border-(--color-grey-100)"
        />
      ) : (
        <span />
      )}

      <div className="truncate font-medium text-(--color-grey-700)">
        {guests?.fullName ?? "Unknown guest"}
      </div>

      <div className="text-(--color-grey-600)">
        {numNights} {numNights === 1 ? "night" : "nights"}
      </div>

      {status === "unconfirmed" && (
        <Button
          type="button"
          size="sm"
          onClick={() => navigate(`/checkin/${id}`)}
          className="w-full justify-center"
        >
          Check in
        </Button>
      )}

      {status === "checked-in" && <CheckoutButton bookingId={id} />}
    </li>
  );
}
