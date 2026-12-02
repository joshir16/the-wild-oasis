// import type { ComponentProps } from "react";

// type MenuProps = ComponentProps<"div">;

// export function Menu({ className = "", ...props }: MenuProps) {
//   return (
//     <div
//       className={`flex items-center justify-end ${className}`.trim()}
//       {...props}
//     />
//   );
// }

// type ToggleProps = ComponentProps<"button">;

// export function Toggle({ className = "", ...props }: ToggleProps) {
//   return (
//     <button
//       className={`bg-transparent border-0 p-1.5 rounded-(--border-radius-sm) translate-x-3 transition-all duration-200 hover:bg-(--color-grey-100) [&_svg]:w-6 [&_svg]:h-6 [&_svg]:text-(--color-grey-700) ${className}`.trim()}
//       {...props}
//     />
//   );
// }

// export type MenuPosition = {
//   x: number;
//   y: number;
// };

// type ListProps = ComponentProps<"ul"> & {
//   position: MenuPosition;
// };

// export function List({ position, style, className = "", ...props }: ListProps) {
//   return (
//     <ul
//       style={{
//         right: `${position.x}px`,
//         top: `${position.y}px`,
//         ...style,
//       }}
//       className={`fixed bg-(--color-grey-0) shadow-(--shadow-md) rounded-(--border-radius-md) ${className}`.trim()}
//       {...props}
//     />
//   );
// }

// type MenuButtonProps = ComponentProps<"button">;

// export function MenuButton({ className = "", ...props }: MenuButtonProps) {
//   return (
//     <button
//       className={`w-full text-left bg-transparent border-0 px-6 py-3 text-[1.4rem] transition-all duration-200 flex items-center gap-4 hover:bg-(--color-grey-50) [&_svg]:w-4 [&_svg]:h-4 [&_svg]:text-(--color-grey-400) [&_svg]:transition-all [&_svg]:duration-300 ${className}`.trim()}
//       {...props}
//     />
//   );
// }
