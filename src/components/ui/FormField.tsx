import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FormFieldProps {
  id: string;
  label: string;
  /** Rendered next to the label, e.g. "(optional)". */
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

/** Label + control + error message. The control must use `fieldDescribedBy(id, error)`. */
export function FormField({ id, label, hint, error, children, className }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-normal text-fg">
        {label}
        {hint ? <span className="ml-1 text-muted">{hint}</span> : null}
      </label>
      {children}
      <p id={`${id}-error`} className={cn("text-xs text-danger", !error && "sr-only")}>
        {error}
      </p>
    </div>
  );
}

export function fieldDescribedBy(id: string, error?: string): string | undefined {
  return error ? `${id}-error` : undefined;
}

export const inputClasses = (invalid: boolean) =>
  cn(
    "h-10 w-full rounded-[4px] border bg-ink px-3.5 text-sm text-fg placeholder:text-muted transition-colors [&>option]:bg-ink",
    invalid ? "border-danger" : "border-fg/40 hover:border-fg/70",
  );
