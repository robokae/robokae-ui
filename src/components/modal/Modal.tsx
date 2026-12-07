import React, {
  type ButtonHTMLAttributes,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type PropsWithChildren,
  type ReactNode,
} from "react";
import { ModalProvider, useModalContext } from "./ModalContext";
import styles from "./Modal.module.css";
import { Card } from "../card";

export interface ModalProps extends PropsWithChildren {
  showOverlay?: boolean;
}

function Modal(props: ModalProps) {
  return <Modal.Root {...props} />;
}

Modal.Root = function ({ showOverlay, children, ...props }: ModalProps) {
  return (
    <ModalProvider showOverlay={showOverlay} {...props}>
      {children}
    </ModalProvider>
  );
};

interface ModalActionProps {
  children: React.ReactElement<{
    onClick?: React.MouseEventHandler<HTMLElement>;
  }>;
}

Modal.Trigger = function ({ children }: ModalActionProps) {
  const { open } = useModalContext();

  return React.cloneElement(children, {
    onClick: open,
  });
};

Modal.Close = function ({ children }: ModalActionProps) {
  const { close } = useModalContext();

  return React.cloneElement(children, {
    onClick: close,
  });
};

Modal.Header = function ({
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <header className={styles.header} {...props}>
      {children}
    </header>
  );
};

Modal.Title = function ({
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLHeadingElement>>) {
  return (
    <h3 className={styles.title} {...props}>
      {children}
    </h3>
  );
};

Modal.Content = function ({
  children,
  className,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  const { display, close, showOverlay } = useModalContext();

  if (!display) {
    return null;
  }

  return (
    <div className={styles.content} {...props}>
      {showOverlay && <div className={styles.overlay} onClick={close} />}
      <Card className={[styles.panel, className].filter(Boolean).join(" ")}>
        {children}
      </Card>
    </div>
  );
};

export default Modal;
