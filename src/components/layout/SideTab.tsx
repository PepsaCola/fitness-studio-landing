"use client";

import { useTrialBooking } from "@/components/features/trial-booking/TrialBookingProvider";

interface SideTabProps {
  label: string;
}

/**
 * Desktop: vertical periwinkle tab pinned to bottom-right (~44x237px @ 1440px, 4px left corners).
 * Mobile: full-width pinned bar across the bottom of the viewport.
 */
export function SideTab({ label }: SideTabProps) {
  const { openTrial } = useTrialBooking();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => openTrial()}
      className="fixed inset-x-0 bottom-0 z-30 flex h-[50px] w-full items-center justify-center bg-periwinkle text-center text-base font-normal text-ink shadow-lg transition-colors hover:bg-periwinkle-hover md:inset-x-auto md:right-0 md:bottom-0 md:h-auto md:min-h-[calc(0.166*var(--sf))] md:w-[calc(0.0309*var(--sf))] md:min-w-[40px] md:rounded-l-[4px] md:rounded-r-none md:px-0 md:py-4 md:text-[calc(0.0125*var(--sf))] md:[writing-mode:vertical-rl]"
    >
      {label}
    </button>
  );
}
