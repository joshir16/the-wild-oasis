import { Button } from "cassini-ui";

function CheckoutButton({ bookingId }: { bookingId: string }) {
  return (
    <Button variant="primary" size={"sm"}>
      Check out booking #{bookingId}
    </Button>
  );
}

export default CheckoutButton;
