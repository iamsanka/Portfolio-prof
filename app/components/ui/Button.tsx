"use client";

import React from "react";

type ButtonVariants = "primary" | "secondary" | "outline";

interface BaseProps {
  children: React.ReactNode;
  variant?: ButtonVariants;
  className?: string;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const baseStyles =
  "px-5 py-3 rounded-lg font-semibold transition inline-block";

const variantStylesMap: Record<ButtonVariants, string> = {
  primary: "bg-accent text-white hover:opacity-90",
  secondary:
    "bg-secondary text-textMain border border-gray-300 dark:border-gray-700 hover:opacity-90",
  outline: "border border-textMain text-textMain hover:bg-primary",
};

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    className = "",
    as = "button",
    ...rest
  } = props as any;

  const combined = `${
    baseStyles
  } ${variantStylesMap[variant as ButtonVariants]} ${className}`;

  if (as === "a") {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a {...anchorProps} className={combined}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...buttonProps} className={combined}>
      {children}
    </button>
  );
}