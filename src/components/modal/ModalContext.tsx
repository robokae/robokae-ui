import React, {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

interface ModalContextType {
  display: boolean;
  open: () => void;
  close: () => void;
  showOverlay?: boolean;
}

const ModalContext = createContext<ModalContextType | null>(null);

interface ModalProviderProps extends PropsWithChildren {
  showOverlay?: boolean;
}

export const ModalProvider = ({
  showOverlay = true,
  children,
}: ModalProviderProps) => {
  const [display, setDisplay] = useState(false);

  const open = () => setDisplay(true);
  const close = () => setDisplay(false);

  return (
    <ModalContext.Provider value={{ display, open, close, showOverlay }}>
      {children}
    </ModalContext.Provider>
  );
};

export const useModalContext = () => {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }

  return context;
};
