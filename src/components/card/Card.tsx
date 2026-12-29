import React, { type HTMLAttributes, type PropsWithChildren } from "react";
import styles from "./Card.module.css";

function Card({
  children,
  className,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return (
    <div
      className={[styles.card, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface CardHeadingProps extends PropsWithChildren<
  HTMLAttributes<HTMLHeadingElement>
> {
  as?: HeadingTag;
}

Card.Heading = function ({
  as: Tag = "h3",
  children,
  ...props
}: CardHeadingProps) {
  return <Tag {...props}>{children}</Tag>;
};

Card.Content = function ({
  children,
  ...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
  return <div {...props}>{children}</div>;
};

export default Card;
