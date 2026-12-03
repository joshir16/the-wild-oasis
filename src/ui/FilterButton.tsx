import type { ComponentProps } from "react";

type FilterButtonProps = ComponentProps<"button"> & {
  active?: boolean;
};
export function FilterButton({
  children,
  active = false,
  className = "",
  ...props
}: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`border-0 rounded-(--border-radius-sm) text-sm px-2 py-[0.44rem] transition-all duration-300 hover:not-disabled:bg-(--color-brand-600) hover:not-disabled:text-(--color-brand-50) ${
        active
          ? "bg-(--color-brand-600) text-(--color-brand-50)"
          : "bg-(--color-grey-0) text-inherit"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
