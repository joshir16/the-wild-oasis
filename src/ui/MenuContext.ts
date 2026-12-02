// import { createContext, useContext, type RefObject } from "react";

// export type DropdownMenuContextValue = {
//   isOpen: boolean;
//   setIsOpen: (next: boolean) => void;
//   defaultOpen?: boolean;
//   triggerRef: RefObject<HTMLElement | null>;
// };

// export const DropdownMenuContext =
//   createContext<DropdownMenuContextValue | null>(null);

// export function useDropdownMenuContext() {
//   const context = useContext(DropdownMenuContext);
//   if (!context) {
//     throw new Error(
//       "DropdownMenu sub-components must be rendered inside <DropdownMenu>.",
//     );
//   }
//   return context;
// }
