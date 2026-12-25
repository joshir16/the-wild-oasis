import { Button } from "cassini-ui";

function CheckoutButton({ bookingId }: { bookingId: string }) {
  return (
    <Button variant="primary" size={"sm"}>
      Check out {bookingId}
    </Button>
  );
}

export default CheckoutButton;
