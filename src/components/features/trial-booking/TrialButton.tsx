"use client";

import type { ClassId } from "@/types";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { useTrialBooking } from "./TrialBookingProvider";

type TrialButtonProps = {
  program?: ClassId;
  label: string;
  /** Accessible name when the visible label is not descriptive enough. */
  ariaLabel?: string;
} & Pick<ButtonProps, "variant" | "size" | "className">;

export function TrialButton({
  program,
  label,
  ariaLabel,
  variant,
  size,
  className,
}: TrialButtonProps) {
  const { openTrial } = useTrialBooking();
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-haspopup="dialog"
      aria-label={ariaLabel}
      onClick={() => openTrial(program)}
    >
      {label}
    </Button>
  );
}
