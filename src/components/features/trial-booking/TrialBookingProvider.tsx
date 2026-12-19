"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { ClassId } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { TrialForm } from "./TrialForm";

interface TrialBookingContextValue {
  openTrial: (program?: ClassId) => void;
}

const TrialBookingContext = createContext<TrialBookingContextValue | null>(null);

export function useTrialBooking(): TrialBookingContextValue {
  const context = useContext(TrialBookingContext);
  if (!context) throw new Error("useTrialBooking must be used inside <TrialBookingProvider>");
  return context;
}

interface TrialBookingProviderProps {
  children: ReactNode;
}

export function TrialBookingProvider({ children }: TrialBookingProviderProps) {
  const t = useTranslations("Trial");
  const [open, setOpen] = useState(false);
  const [program, setProgram] = useState<ClassId | "">("");
  // Changing the key remounts the form, so every opening starts fresh.
  const [formKey, setFormKey] = useState(0);

  const openTrial = useCallback((next?: ClassId) => {
    setProgram(next ?? "");
    setFormKey((key) => key + 1);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openTrial }), [openTrial]);

  return (
    <TrialBookingContext.Provider value={value}>
      {children}
      <Modal
        open={open}
        onClose={close}
        labelledBy="trial-title"
        describedBy="trial-description"
        closeLabel={t("close")}
      >
        {open ? <TrialForm key={formKey} initialProgram={program} onDone={close} /> : null}
      </Modal>
    </TrialBookingContext.Provider>
  );
}
