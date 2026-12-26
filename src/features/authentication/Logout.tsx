import { Button, Spinner } from "@cassini-ui/react";
import { HiArrowRightOnRectangle } from "react-icons/hi2";
import { useLogout } from "./useLogout";

export default function Logout() {
  const { logout, isPending } = useLogout();

  return (
    <Button
      variant={"secondary"}
      size={"icon"}
      onClick={() => logout()}
      disabled={isPending}
      className="hover:text-(--color-brand-600)"
    >
      {!isPending ? <HiArrowRightOnRectangle /> : <Spinner size={"sm"} />}
    </Button>
  );
}
