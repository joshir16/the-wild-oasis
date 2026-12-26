import Logout from "../features/authentication/Logout";
import UserAvatar from "../features/authentication/UserAvatar";

export default function HeaderMenu() {
  return (
    <div>
      <ul className="flex gap-2">
        <li>
          <UserAvatar />
        </li>
        <li>
          <Logout />
        </li>
      </ul>
    </div>
  );
}
