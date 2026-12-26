import React, {
  type ButtonHTMLAttributes,
  type PropsWithChildren,
} from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export interface ButtonProps extends PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement>
> {
  variant?: "filled" | "outline" | "plain";
  colorScheme?: "success" | "info";
  rounded?: boolean;
}

export default function Button({
  variant = "plain",
  colorScheme = "info",
  rounded = false,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        styles.button,
        styles[variant],
        styles[colorScheme],
        rounded && variant !== "plain" && styles.rounded,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
