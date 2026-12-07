import type { HTMLAttributes, ReactNode } from "react";

type CardVariant = "default" | "bordered" | "elevated";

type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  hoverable?: boolean;
  children: ReactNode;
}

export function Card({
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  children,
  ...props
}: CardProps) {
      const baseStyles = "rounded-xl bg-white transition-all";
     const variants: Record<CardVariant, string> = {
    default: "shadow-sm",
    bordered: "border border-gray-200",
    elevated: "shadow-md",
  };
   const paddings: Record<CardPadding, string> = {
    none: "p-0",
    sm: "p-3",
    md: "p-5",
    lg: "p-8",
  };

  const hoverStyles = hoverable
    ? "hover:-translate-y-1 hover:shadow-lg cursor-pointer"
    : "";

     const classes = [
    baseStyles,
    variants[variant],
    paddings[padding],
    hoverStyles,
    className,
  ]
    .filter(Boolean)
    .join(" ");

      return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}