import { durationOptions } from "@/mocks/duration-options";
import { lockers } from "@/mocks/lockers";
import { getReservationStartDate } from "@/lib/operating-hours";
import { BookingDraft, ReservationRecord, ReservationStatus } from "@/types/booking";

export function getDurationById(durationId: string | null) {
  return durationId ? durationOptions.find((option) => option.id === durationId) ?? null : null;
}

export function getLockerById(lockerId: string | null) {
  return lockerId ? lockers.find((locker) => locker.id === lockerId) ?? null : null;
}

export function canStartCheckout(draft: BookingDraft) {
  return Boolean(
    draft.durationId &&
      draft.baggageSize &&
      draft.customerName.trim() &&
      draft.customerEmail.trim(),
  );
}

export function buildReservation(params: {
  draft: BookingDraft;
  lockerId: string;
}): ReservationRecord | null {
  const duration = getDurationById(params.draft.durationId);

  if (!duration || !params.draft.baggageSize) {
    return null;
  }

  const startAt = getReservationStartDate(duration.hours);
  const endAt = new Date(startAt.getTime() + duration.hours * 60 * 60 * 1000);

  return {
    id: `rio-${Date.now()}`,
    status: "ativa",
    durationId: duration.id,
    baggageSize: params.draft.baggageSize,
    customerName: params.draft.customerName.trim(),
    customerEmail: params.draft.customerEmail.trim(),
    lockerId: params.lockerId,
    amountCents: duration.priceCents,
    startAt: startAt.toISOString(),
    endAt: endAt.toISOString(),
    accessCodes: {
      entranceCode: "482913",
      lockerCode: "731204",
    },
    extendedOnce: false,
  };
}

export function getReservationStatus(endAt: string): ReservationStatus {
  const remainingMinutes = Math.floor((new Date(endAt).getTime() - Date.now()) / 60000);

  if (remainingMinutes <= 0) {
    return "atrasada";
  }

  if (remainingMinutes <= 30) {
    return "atencao";
  }

  return "ativa";
}
