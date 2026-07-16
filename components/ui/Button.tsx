import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stamp disabled:opacity-50 disabled:cursor-not-allowed",
          size === "md" ? "px-5 py-2.5 text-sm" : "px-3.5 py-1.5 text-xs",
          variant === "primary" && "bg-ink text-paper-light hover:bg-ink-600",
          variant === "secondary" && "bg-paper-dark text-ink hover:bg-paper",
          variant === "ghost" && "bg-transparent text-ink hover:bg-ink/5",
          variant === "danger" && "bg-stamp text-paper-light hover:bg-stamp-dark",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
