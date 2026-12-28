import BookingDataBox from "./BookingDataBox";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "./useBooking";
import { useNavigate } from "react-router";
import { useCheckout } from "../check-in-out/useCheckout";
import ConfirmDelete from "../../ui/ConfirmDelete";
import useDeleteBooking from "./useDeleteBooking";
import { HiTrash } from "react-icons/hi2";
import Empty from "../../ui/Empty";
import { Badge, Button, Modal, Spinner } from "@cassini-ui/react";

function BookingDetail() {
  const navigate = useNavigate();
  const { booking, isLoading } = useBooking();
  const { checkout, isCheckingOut } = useCheckout();
  const { isDeleting, deleteBooking } = useDeleteBooking();

  const moveBack = useMoveBack();

  if (isLoading) return <Spinner />;
  if (!booking) return <Empty resourceName={"booking"} />;

  const status = booking?.status || "";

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
                  ? "neutral"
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
        <Modal>
          <Modal.Trigger asChild>
            <Button variant={"danger"}>
              <HiTrash />
              <span>Delete</span>
            </Button>
          </Modal.Trigger>

          <Modal.Content variant="blur" size="lg">
            <Modal.Header>
              <Modal.Title>Delete Booking #{booking.id}?</Modal.Title>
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
                    resourceName={`booking #${booking.id}`}
                    disabled={isDeleting}
                    onCloseModal={close}
                    onConfirm={() => {
                      deleteBooking(booking.id, { onSuccess: close });
                      navigate(`/`);
                    }}
                  />
                )}
              </Modal.Consumer>
            </Modal.Body>
          </Modal.Content>
        </Modal>

        {status === "unconfirmed" && (
          <Button
            variant={"primary"}
            disabled={status !== "unconfirmed"}
            onClick={() => navigate(`/checkin/${booking.id}`)}
          >
            Check In
          </Button>
        )}

        {status === "checked-in" && (
          <Button
            variant={"primary"}
            onClick={() => checkout(booking.id)}
            disabled={status !== "checked-in" || isCheckingOut}
          >
            Check Out
          </Button>
        )}

        <Button variant={"secondary"} onClick={moveBack}>
          Back
        </Button>
      </div>
    </>
  );
}

export default BookingDetail;
