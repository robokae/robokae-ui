import React, {
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import * as RadixSelect from "@radix-ui/react-select";
import styles from "./Select.module.css";
import clsx from "clsx";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends ComponentPropsWithoutRef<
  typeof RadixSelect.Trigger
> {
  options: SelectOption[];
  onValueChange: (value: string) => void;
  defaultValue?: string;
  placeholder?: string;
  indicator?: ReactNode;
}

export default function Select({
  options,
  onValueChange,
  defaultValue,
  placeholder,
  indicator,
  className,
  ...props
}: SelectProps) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [maxOptionWidth, setMaxOptionWidth] = useState(0);

  useLayoutEffect(() => {
    const labels = Array.from(measureRef.current?.children ?? []);
    const widest = Math.max(
      0,
      ...labels.map((label) => label.getBoundingClientRect().width),
    );
    setMaxOptionWidth(Math.ceil(widest));
  }, [options]);

  if (options.length === 0) {
    return;
  }

  return (
    <RadixSelect.Root
      defaultValue={defaultValue ?? options[0].value}
      onValueChange={onValueChange}
    >
      <RadixSelect.Trigger
        className={clsx(styles.trigger, className)}
        {...props}
      >
        <span className={styles.placeholder} style={{ width: maxOptionWidth }}>
          <RadixSelect.Value placeholder={placeholder ?? options[0].label} />
        </span>

        {indicator && <span className={styles.indicator}>{indicator}</span>}

        <span ref={measureRef} className={styles.measure}>
          {options.map((option) => (
            <span key={option.value}>{option.label}</span>
          ))}
        </span>
      </RadixSelect.Trigger>

      <RadixSelect.Portal>
        <RadixSelect.Content
          className={styles.content}
          position="popper"
          side="bottom"
          sideOffset={4}
        >
          <RadixSelect.Viewport className={styles.viewport}>
            {options.map((option) => (
              <RadixSelect.Item
                className={styles.item}
                key={option.value}
                value={option.value}
              >
                <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
