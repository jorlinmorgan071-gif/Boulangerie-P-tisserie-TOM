"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 ease-[var(--ease-lux)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-b from-[#e7c285] to-[#c9995a] text-[#231809] shadow-[inset_0_1px_0_rgba(255,248,236,0.42),inset_0_-1px_0_rgba(94,58,18,0.3),0_8px_24px_-6px_rgba(218,176,108,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,248,236,0.5),0_12px_36px_-6px_rgba(218,176,108,0.6)] hover:brightness-105",
        glass: "glass-tactile text-cream",
        outline:
          "border border-hairline bg-canvas/55 text-cream backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:border-gold/45 hover:bg-gold/10",
        ghost: "text-cream-muted hover:text-cream hover:bg-gold/8",
        sage: "border border-sage/40 bg-sage/15 text-sage-bright backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-sage/25 hover:border-sage/60",
        whatsapp:
          "border border-[#2f6e4f]/70 bg-[#1f2d25]/70 text-[#7fe0a8] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(127,224,168,0.14)] hover:border-[#3f8f63] hover:bg-[#24382d]/80 hover:shadow-[inset_0_1px_0_rgba(127,224,168,0.2),0_10px_30px_-8px_rgba(79,190,131,0.4)]",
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
