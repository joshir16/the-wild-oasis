import type { ComponentProps } from "react";

type FlagProps = ComponentProps<"img">;

export function Flag({ className = "", alt = "", ...props }: FlagProps) {
  return (
    <img
      alt={alt}
      className={`block max-w-5 rounded-(--border-radius-tiny) border border-(--color-grey-100) ${className}`.trim()}
      {...props}
    />
  );
}
