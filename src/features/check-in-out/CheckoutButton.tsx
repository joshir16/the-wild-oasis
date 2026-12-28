import { Button } from "@cassini-ui/react";
import { useCheckout } from "./useCheckout";

type CheckoutButtonProps = {
  bookingId: number;
};

function CheckoutButton({ bookingId }: CheckoutButtonProps) {
  const { checkout, isCheckingOut } = useCheckout();

  return (
    <Button
      type="button"
      variant="primary"
      size="sm"
      disabled={isCheckingOut}
      onClick={() => checkout(bookingId)}
    >
      Check out
    </Button>
  );
}

export default CheckoutButton;
