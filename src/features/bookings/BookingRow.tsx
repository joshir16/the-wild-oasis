import { Badge, Button, DropdownMenu, Table } from "grid-ui";
import { HiEllipsisVertical, HiTrash } from "react-icons/hi2";
import { TbFileDescription } from "react-icons/tb";
import type { Booking } from "../../types/types";
import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import { format, isToday } from "date-fns";

type BookingRowProps = {
  booking: Booking;
};

export default function BookingRow({ booking }: BookingRowProps) {
  const {
    id: bookingId,
    startDate,
    endDate,
    numNights,
    totalPrice,
    status,
    cabins,
    guests,
  } = booking;

  return (
    <Table.Row>
      <Table.Cell className="font-semibold">{cabins?.name}</Table.Cell>

      <Table.Cell>
        <div className="flex flex-col gap-0.5">
          <span>{guests?.fullName}</span>
          <span>{guests?.email}</span>
        </div>
      </Table.Cell>

      <Table.Cell>
        <div className="flex flex-col gap-0.5">
          <span>
            {isToday(new Date(startDate))
              ? "Today"
              : formatDistanceFromNow(startDate)}{" "}
            &rarr; {numNights} night stay
          </span>
          <span>
            {format(new Date(startDate), "MMM dd yyyy")} &mdash;{" "}
            {format(new Date(endDate), "MMM dd yyyy")}
          </span>
        </div>
      </Table.Cell>

      <Table.Cell>
        <Badge
          variant={
            status === "checked-in"
              ? "success"
              : status === "checked-out"
                ? "primary"
                : "warning"
          }
          size={"sm"}
        >
          {status.replace("-", " ").toUpperCase()}
        </Badge>
      </Table.Cell>

      <Table.Cell> {formatCurrency(totalPrice)}</Table.Cell>

      <Table.Cell>
        <DropdownMenu>
          <DropdownMenu.Trigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="p-2"
              aria-label={`Actions for booking ${""}`}
            >
              <HiEllipsisVertical />
            </Button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Content size="sm" align="end">
            <DropdownMenu.Label>Booking</DropdownMenu.Label>

            <DropdownMenu.Item>
              <TbFileDescription />
              <span>See Details</span>
            </DropdownMenu.Item>

            <DropdownMenu.Item>
              <span>Check In</span>
            </DropdownMenu.Item>

            <DropdownMenu.Separator />

            <DropdownMenu.Item variant="danger">
              <HiTrash />
              <span>Delete</span>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </Table.Cell>
    </Table.Row>
  );
}
