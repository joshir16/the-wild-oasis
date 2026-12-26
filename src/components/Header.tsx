import HeaderMenu from "../ui/HeaderMenu";

export default function Header() {
  return (
    <header className="flex justify-end gap-4 bg-(--color-gery-0) py-3 px-12 border border-(--color-grey-100)">
      {/* <UserAvatar /> */}
      <HeaderMenu />
    </header>
  );
}
