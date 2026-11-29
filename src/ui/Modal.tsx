import { useState, type ComponentProps, type MouseEvent } from "react";
import { ModalContext, useModalContext } from "./ModalContext";
import { createPortal } from "react-dom";

// 2. Context Provider

function Modal({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <ModalContext.Provider value={{ isOpen, handleOpen, handleClose }}>
      {children}
    </ModalContext.Provider>
  );
}

// 3. Use Context
function ModalOverlay({
  children,
  className = "",
  onClick,
  ...props
}: ComponentProps<"div">) {
  const { isOpen, handleClose } = useModalContext();

  if (!isOpen) return null;

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    onClick?.(e);
    if (e.target === e.currentTarget) {
      handleClose();
    }
  }

  return createPortal(
    <div
      onClick={handleClick}
      className={`fixed inset-0 z-1000 flex items-center justify-center bg-(--backdrop-color) backdrop-blur-sm transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>,
    document.body,
  );
}

function ModalContent({
  children,
  className = "",
  ...props
}: ComponentProps<"div">) {
  return (
    <div
      className={`relative rounded-(--border-radius-lg) bg-(--color-grey-0) px-10 py-8 shadow-(--shadow-lg) transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalOpen({
  children = "Open",
  className = "",
  onClick,
  ...props
}: ComponentProps<"button">) {
  const { handleOpen } = useModalContext();

  return (
    <button
      type="button"
      className={`cursor-pointer ${className}`}
      onClick={(e) => {
        onClick?.(e);
        handleOpen();
      }}
      {...props}
    >
      {children}
    </button>
  );
}

function ModalClose({
  children = "✕",
  className = "",
  onClick,
  ...props
}: ComponentProps<"button">) {
  const { handleClose } = useModalContext();

  return (
    <button
      type="button"
      className={`absolute top-3 right-4 cursor-pointer rounded-sm p-1 text-(--color-grey-500) hover:bg-(--color-grey-100) ${className}`}
      onClick={(e) => {
        onClick?.(e);
        handleClose();
      }}
      {...props}
    >
      {children}
    </button>
  );
}

Modal.Overlay = ModalOverlay;
Modal.Content = ModalContent;
Modal.Open = ModalOpen;
Modal.Close = ModalClose;

export default Modal;
