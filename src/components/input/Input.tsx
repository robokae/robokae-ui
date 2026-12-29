import React, { forwardRef, type InputHTMLAttributes } from "react";
import sharedStyles from "../styles/formControls.module.css";
import clsx from "clsx";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  errorMessage?: string;
}

export default function Input({
  label,
  errorMessage,
  className,
  ...props
}: InputProps) {
  return (
    <div className={clsx(sharedStyles.container, className)}>
      {label && (
        <label className={sharedStyles.label} htmlFor={props.id}>
          {label}
        </label>
      )}
      <input
        className={clsx(sharedStyles.field, errorMessage && sharedStyles.error)}
        {...props}
      />
      {errorMessage && (
        <span className={sharedStyles.errorMessage}>{errorMessage}</span>
      )}
    </div>
  );
}
