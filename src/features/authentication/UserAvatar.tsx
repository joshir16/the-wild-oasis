import { Button } from "@cassini-ui/react";
import { useUser } from "./useUser";
import { useNavigate } from "react-router";

type UserMetadata = {
  fullName?: string;
  avatar?: string;
};

function UserAvatar() {
  const navigate = useNavigate();
  const { user } = useUser();
  const { fullName = "", avatar } = (user?.user_metadata ?? {}) as UserMetadata;

  return (
    <div className="flex items-center gap-2 text-sm font-medium text-(--color-grey-600)">
      <Button
        variant={"ghost"}
        className=""
        onClick={() => navigate("/account")}
      >
        {/* <HiOutlineUser /> */}

        <img
          src={avatar || "default-user.jpg"}
          alt={fullName ? `Avatar of ${fullName}` : "User avatar"}
          className="block size-6 aspect-square rounded-full object-cover object-center"
        />
        <span>{fullName}</span>
      </Button>
    </div>
  );
}

export default UserAvatar;
