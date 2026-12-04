import type { ComponentProps } from "react";

type FilterButtonProps = ComponentProps<"button"> & {
  active?: boolean;
};
export function FilterButton({
  children,
  disabled,
  active = false,
  ...props
}: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={disabled}
      className={`h-8 px-2 text-xs border-0 rounded-(--border-radius-sm) transition-all duration-300 hover:not-disabled:bg-(--color-brand-600) hover:not-disabled:text-(--color-brand-50) cursor-pointer disabled:cursor-not-allowed ${
        active
          ? "bg-(--color-brand-600) text-(--color-brand-50)"
          : "bg-(--color-grey-0) text-inherit"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}
