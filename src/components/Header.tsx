import Logout from "../features/authentication/Logout";

export default function Header() {
  return (
    <header className="bg-(--color-gery-0) py-3 px-12 border border-(--color-grey-100)">
      <Logout />
    </header>
  );
}
