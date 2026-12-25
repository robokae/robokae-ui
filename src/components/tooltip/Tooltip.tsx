import React, {
  type FC,
  type HTMLAttributes,
  type PropsWithChildren,
  useState,
} from "react";
import clsx from "clsx";
import styles from "./Tooltip.module.css";

export interface TooltipProps extends PropsWithChildren<
  HTMLAttributes<HTMLSpanElement>
> {
  text: string;
  position?: "top" | "bottom" | "left" | "right";
}

export default function Tooltip({
  text,
  position = "bottom",
  children,
  className,
  onMouseEnter,
  onMouseLeave,
  ...props
}: TooltipProps) {
  const [display, setDisplay] = useState(false);

  return (
    <span
      className={clsx(className, styles.trigger)}
      onMouseEnter={(event) => {
        setDisplay(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setDisplay(false);
        onMouseLeave?.(event);
      }}
      {...props}
    >
      {children}
      {display && (
        <span className={clsx(styles.tooltip, styles[position])}>{text}</span>
      )}
    </span>
  );
}
