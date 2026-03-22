"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { buildReservation, canStartCheckout, getReservationStatus } from "@/lib/booking";
import { lockers } from "@/mocks/lockers";
import { BookingDraft, Locker, ReservationRecord } from "@/types/booking";

type StoredState = {
  currentStep: number;
  draft: BookingDraft;
  reservation: ReservationRecord | null;
};

type BookingContextValue = {
  currentStep: number;
  draft: BookingDraft;
  reservation: ReservationRecord | null;
  suggestedLocker: Locker | null;
  canCheckout: boolean;
  updateDraft: (partial: Partial<BookingDraft>) => void;
  nextStep: () => void;
  prevStep: () => void;
  setCurrentStep: (step: number) => void;
  resetBooking: () => void;
  completePayment: () => boolean;
  extendReservation: () => void;
};

const STORAGE_KEY = "rio-locker-booking";

const initialDraft: BookingDraft = {
  durationId: null,
  baggageSize: null,
  customerName: "",
  customerEmail: "",
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [draft, setDraft] = useState<BookingDraft>(initialDraft);
  const [reservation, setReservation] = useState<ReservationRecord | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as StoredState;
        setCurrentStep(parsed.currentStep ?? 0);
        setDraft(parsed.draft ?? initialDraft);
        setReservation(parsed.reservation ?? null);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const payload: StoredState = {
      currentStep,
      draft,
      reservation,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [currentStep, draft, reservation, isHydrated]);

  const suggestedLocker = (() => {
    if (!draft.baggageSize) {
      return null;
    }

   const baggageSize = draft.baggageSize;

return baggageSize
  ? (
      lockers.find(
        (locker) =>
          locker.isAvailable &&
          locker.supportedSizes.includes(baggageSize),
      ) ?? null
    )
  : null;
  })();

  const canCheckout = canStartCheckout(draft) && Boolean(suggestedLocker);

  const updateDraft = (partial: Partial<BookingDraft>) => {
    setDraft((current) => ({ ...current, ...partial }));
  };

  const nextStep = () => {
    setCurrentStep((current) => Math.min(current + 1, 3));
  };

  const prevStep = () => {
    setCurrentStep((current) => Math.max(current - 1, 0));
  };

  const resetBooking = () => {
    setDraft(initialDraft);
    setReservation(null);
    setCurrentStep(0);
  };

  const completePayment = () => {
    if (!suggestedLocker || !canCheckout) {
      return false;
    }

    const newReservation = buildReservation({
      draft,
      lockerId: suggestedLocker.id,
    });

    if (!newReservation) {
      return false;
    }

    setReservation(newReservation);
    return true;
  };

  const extendReservation = () => {
    setReservation((current) => {
      if (!current || current.extendedOnce) {
        return current;
      }

      const nextEndDate = new Date(new Date(current.endAt).getTime() + 3 * 60 * 60 * 1000);

      return {
        ...current,
        endAt: nextEndDate.toISOString(),
        amountCents: current.amountCents + 3000,
        extendedOnce: true,
        status: getReservationStatus(nextEndDate.toISOString()),
      };
    });
  };

  useEffect(() => {
    setReservation((current) => {
      if (!current) {
        return current;
      }

      const nextStatus = getReservationStatus(current.endAt);

      if (nextStatus === current.status) {
        return current;
      }

      return {
        ...current,
        status: nextStatus,
      };
    });
  }, [reservation?.endAt]);

  return (
    <BookingContext.Provider
      value={{
        currentStep,
        draft,
        reservation: reservation
          ? {
              ...reservation,
              status: getReservationStatus(reservation.endAt),
            }
          : null,
        suggestedLocker,
        canCheckout,
        updateDraft,
        nextStep,
        prevStep,
        setCurrentStep,
        resetBooking,
        completePayment,
        extendReservation,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking deve ser usado dentro de BookingProvider.");
  }

  return context;
}
