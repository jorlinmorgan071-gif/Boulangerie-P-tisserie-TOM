"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

const Label = React.forwardRef<
  React.ComponentRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream-muted",
      className
    )}
    {...props}
  />
));
Label.displayName = "Label";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-11 w-full rounded-xl border border-hairline bg-canvas-2/80 px-4 text-sm text-cream placeholder:text-cream-dim",
      "transition-colors hover:border-gold/35 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20",
      "aria-[invalid=true]:border-red-800/70",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-[88px] w-full rounded-xl border border-hairline bg-canvas-2/80 px-4 py-3 text-sm leading-relaxed text-cream placeholder:text-cream-dim",
      "transition-colors hover:border-gold/35 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";

const FieldError = ({
  children,
  id,
}: {
  children?: React.ReactNode;
  id?: string;
}) =>
  children ? (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-400">
      {children}
    </p>
  ) : null;

const Field = ({
  label,
  htmlFor,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("space-y-2", className)}>
    <Label htmlFor={htmlFor}>{label}</Label>
    {children}
    {hint && !error && <p className="text-xs text-cream-dim">{hint}</p>}
    <FieldError id={htmlFor ? `${htmlFor}-error` : undefined}>{error}</FieldError>
  </div>
);

export { Label, Input, Textarea, Field, FieldError };
