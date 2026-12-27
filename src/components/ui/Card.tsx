import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  children: ReactNode;
  hover?: boolean;
  className?: string;
}

/** Surface card container with optional interactive hover elevation. */
export function Card({ children, hover = false, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs",
        hover &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
