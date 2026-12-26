import { useUser } from "./useUser";

type UserMetadata = {
  fullName?: string;
  avatar?: string;
};

function UserAvatar() {
  const { user } = useUser();
  const { fullName = "", avatar } = (user?.user_metadata ?? {}) as UserMetadata;

  return (
    <div className="flex items-center gap-3 text-sm font-medium text-(--color-grey-600)">
      <img
        src={avatar || "/default-user.jpg"}
        alt={fullName ? `Avatar of ${fullName}` : "User avatar"}
        className="block size-9 aspect-square rounded-full object-cover object-center outline-2 outline-(--color-grey-100)"
      />
      <span>{fullName}</span>
    </div>
  );
}

export default UserAvatar;
