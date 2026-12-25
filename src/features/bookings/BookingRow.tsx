import useDeleteBooking from "./useDeleteBooking";
import { useNavigate } from "react-router";

import { Badge, Button, DropdownMenu, Modal, Table } from "@cassini-ui/react";

import { HiEllipsisVertical, HiTrash } from "react-icons/hi2";
import { TbFileDescription } from "react-icons/tb";
import { IoEnterOutline, IoExitOutline } from "react-icons/io5";

import ConfirmDelete from "../../ui/ConfirmDelete";

import { formatCurrency, formatDistanceFromNow } from "../../utils/helpers";
import { format, isToday } from "date-fns";

import type { Booking } from "../../types/types";
import { useCheckout } from "../check-in-out/useCheckout";

type BookingRowProps = {
  booking: Booking;
};

export default function BookingRow({ booking }: BookingRowProps) {
  const navigate = useNavigate();
  const { isDeleting, deleteBooking } = useDeleteBooking();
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

  const { checkout, isCheckingOut } = useCheckout();

  return (
    <Table.Row className="text-xs">
      <Table.Cell className="font-semibold">#{bookingId}</Table.Cell>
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
          size="sm"
          className="text-[10px]"
        >
          {status.replace("-", " ").toUpperCase()}
        </Badge>
      </Table.Cell>

      <Table.Cell>{formatCurrency(totalPrice)}</Table.Cell>

      <Table.Cell>
        <Modal>
          <DropdownMenu>
            <DropdownMenu.Trigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="p-2"
                aria-label={`Actions for booking ${bookingId}`}
              >
                <HiEllipsisVertical />
              </Button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content size="sm" align="end">
              <DropdownMenu.Label>Booking #{bookingId}</DropdownMenu.Label>

              <DropdownMenu.Item
                onClick={() => navigate(`/bookings/${bookingId}`)}
              >
                <TbFileDescription />
                <span>See Details</span>
              </DropdownMenu.Item>

              {status === "unconfirmed" && (
                <DropdownMenu.Item
                  onClick={() => navigate(`/checkin/${bookingId}`)}
                >
                  <IoEnterOutline />
                  <span>Check In</span>
                </DropdownMenu.Item>
              )}

              {status === "checked-in" && (
                <DropdownMenu.Item
                  onClick={() => checkout(bookingId)}
                  disabled={isCheckingOut}
                >
                  <IoExitOutline />
                  <span>Check Out</span>
                </DropdownMenu.Item>
              )}
              <DropdownMenu.Separator />

              <Modal.Trigger asChild>
                <DropdownMenu.Item variant="danger">
                  <HiTrash />
                  <span>Delete</span>
                </DropdownMenu.Item>
              </Modal.Trigger>
            </DropdownMenu.Content>
          </DropdownMenu>

          <Modal.Content variant="blur" size="lg">
            <Modal.Header>
              <Modal.Title>Delete Booking #{bookingId}?</Modal.Title>
              <Modal.Close asChild>
                <Button
                  variant="secondary"
                  size="icon-sm"
                  aria-label="Close modal"
                >
                  &times;
                </Button>
              </Modal.Close>
            </Modal.Header>

            <Modal.Body>
              <Modal.Consumer>
                {({ close }) => (
                  <ConfirmDelete
                    resourceName={`booking #${bookingId}`}
                    disabled={isDeleting}
                    onCloseModal={close}
                    onConfirm={() =>
                      deleteBooking(bookingId, { onSuccess: close })
                    }
                  />
                )}
              </Modal.Consumer>
            </Modal.Body>
          </Modal.Content>
        </Modal>
      </Table.Cell>
    </Table.Row>
  );
}
