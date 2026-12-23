"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-[var(--ease-lux)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-b from-[#e7c285] to-[#c9995a] text-[#231809] shadow-[0_8px_24px_-6px_rgba(218,176,108,0.45)] hover:shadow-[0_12px_36px_-6px_rgba(218,176,108,0.6)] hover:brightness-105 active:scale-[0.98]",
        outline:
          "border border-hairline bg-transparent text-cream hover:border-gold/45 hover:bg-gold/10 active:scale-[0.98]",
        ghost: "text-cream-muted hover:text-cream hover:bg-gold/8",
        sage: "border border-sage/40 bg-sage/15 text-sage-bright hover:bg-sage/25 hover:border-sage/60",
        whatsapp:
          "bg-[#1f2d25] text-[#7fe0a8] border border-[#2f6e4f] hover:bg-[#24382d] hover:border-[#3f8f63] hover:shadow-[0_10px_30px_-8px_rgba(79,190,131,0.4)]",
        danger:
          "border border-red-900/50 bg-red-950/30 text-red-300 hover:bg-red-950/50",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-[0.95rem]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
