import { useCheckout } from "./useCheckout";
import Button from "../../ui/Button";

function CheckoutButton({ bookingId }) {
  console.log(bookingId);

  const { isCheckingOut, checkOut } = useCheckout();

  return (
    <Button
      sizes="small"
      variations="primary"
      disabled={isCheckingOut}
      onClick={() => checkOut({ bookingId })}
    >
      Check out
    </Button>
  );
}

export default CheckoutButton;
