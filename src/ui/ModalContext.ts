import { createContext, useContext } from "react";

export type ModalContextValue = {
  isOpen: boolean;
  handleOpen: () => void;
  handleClose: () => void;
};

export const ModalContext = createContext<ModalContextValue | null>(null);

// Strict hook for Modal's own sub-components (throws outside <Modal>)
export function useModalContext() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("Modal sub-components must be rendered inside <Modal>.");
  }
  return context;
}

// Optional hook for child forms (returns null outside <Modal> instead of crashing)
export function useModal() {
  return useContext(ModalContext);
}
