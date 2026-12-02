// import {
//   useEffect,
//   useLayoutEffect,
//   useRef,
//   useState,
//   type ComponentProps,
// } from "react";
// import { createPortal } from "react-dom";
// import {
//   DropdownMenuContext,
//   useDropdownMenuContext,
// } from "./DropdownMenuContext";

// /**************************************************** */
// /**************************************************** */

// type DropdownMenuRootProps = ComponentProps<"div">;

// function DropdownMenuRoot({
//   children,
//   className,
//   ...props
// }: DropdownMenuRootProps) {
//   const [isOpen, setIsOpen] = useState(false);
//   const triggerRef = useRef<HTMLButtonElement | null>(null);

//   return (
//     <div className={`flex items-center justify-end ${className}`} {...props}>
//       <DropdownMenuContext.Provider value={{ isOpen, setIsOpen, triggerRef }}>
//         {children}
//       </DropdownMenuContext.Provider>
//     </div>
//   );
// }

// /**************************************************** */
// /**************************************************** */

// type DropdownMenuTriggerProps = ComponentProps<"button">;

// function DropdownMenuTrigger({
//   children,
//   className,
//   ...props
// }: DropdownMenuTriggerProps) {
//   const { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext();

//   function handleOpen() {
//     setIsOpen(!isOpen);
//   }

//   return (
//     <button
//       ref={(node) => {
//         triggerRef.current = node;
//       }}
//       type="button"
//       onClick={handleOpen}
//       className={`bg-transparent border-0 p-1.5 rounded-(--border-radius-sm) translate-x-3 transition-all duration-200 hover:bg-(--color-grey-100) [&_svg]:w-6 [&_svg]:h-6 [&_svg]:text-(--color-grey-700) ${className}`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// }

// /**************************************************** */
// /**************************************************** */

// type DropdownMenuContentProps = ComponentProps<"div">;

// function DropdownMenuContent({
//   children,
//   className,
//   ...props
// }: DropdownMenuContentProps) {
//   const { isOpen, setIsOpen, triggerRef } = useDropdownMenuContext();
//   const contentRef = useRef<HTMLDivElement | null>(null);

//   useLayoutEffect(() => {
//     if (!isOpen || !triggerRef.current || !contentRef.current) return;

//     const triggerRect = triggerRef.current.getBoundingClientRect();

//     // Example: drop directly below the button's left edge
//     contentRef.current.style.top = `${triggerRect.bottom + 8}px`;
//     contentRef.current.style.left = `${triggerRect.left}px`;
//   }, [isOpen, triggerRef]);

//   useEffect(() => {
//     if (!isOpen) return;

//     function handleOutsideClick(e: globalThis.MouseEvent) {
//       const target = e.target as Node | null;
//       if (!target) return;

//       const clickedInsideMenu = contentRef.current?.contains(target);
//       const clickedTrigger = triggerRef.current?.contains(target);

//       if (!clickedInsideMenu && !clickedTrigger) {
//         setIsOpen(false);
//       }
//     }

//     document.addEventListener("mousedown", handleOutsideClick);
//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, [isOpen, setIsOpen, triggerRef]);

//   if (!isOpen) return null;

//   return createPortal(
//     <div
//       ref={contentRef}
//       className={`flex flex-col fixed top-0 left-0 z-50 overflow-hidden rounded-lg border border-grid-border bg-grid-surface p-1 text-grid-fg shadow-lg focus:outline-none ${className}`}
//       {...props}
//     >
//       {children}
//     </div>,
//     document.body,
//   );
// }

// /**************************************************** */
// /**************************************************** */

// type DropdownMenuItemProps = ComponentProps<"button">;

// function DropdownMenuItem({
//   children,
//   className,
//   ...props
// }: DropdownMenuItemProps) {
//   const { setIsOpen } = useDropdownMenuContext();

//   return (
//     <button
//       className={`${className}`}
//       {...props}
//       onClick={() => setIsOpen(false)}
//     >
//       {children}
//     </button>
//   );
// }

// /**************************************************** */
// /**************************************************** */

// DropdownMenuRoot.Trigger = DropdownMenuTrigger;
// DropdownMenuRoot.Content = DropdownMenuContent;
// DropdownMenuRoot.Item = DropdownMenuItem;

// export const DropdownMenu = DropdownMenuRoot;
