import React, { useRef, type TextareaHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Textarea.module.css";
import sharedStyles from "../styles/formControls.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  errorMessage?: string;
}

export default function Textarea({
  label,
  errorMessage,
  className,
  ...props
}: TextareaProps) {
  return (
    <div className={clsx(sharedStyles.container)}>
      {label && <label className={sharedStyles.label}>{label}</label>}
      <textarea
        className={clsx(
          sharedStyles.field,
          styles.textarea,
          errorMessage && sharedStyles.error,
          className,
        )}
        {...props}
      />
      {errorMessage && (
        <span className={sharedStyles.errorMessage}>{errorMessage}</span>
      )}
    </div>
  );
}
