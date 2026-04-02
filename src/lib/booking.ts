import { durationOptions } from "@/mocks/duration-options";
import { lockers } from "@/mocks/lockers";
import { getReservationStartDate } from "@/lib/operating-hours";
import { baggageOptions } from "@/mocks/baggage-options";
import { BaggageSize, BookingDraft, ReservationRecord, ReservationStatus } from "@/types/booking";

const PROTECTION_FEE_PER_BAG_CENTS = 500;
const PROMO_CODE_DISCOUNT_CENTS = 1000;

export function getDurationById(durationId: string | null) {
  return durationId ? durationOptions.find((option) => option.id === durationId) ?? null : null;
}

export function getBaggageOption(size: BaggageSize | null) {
  return size ? baggageOptions.find((option) => option.size === size) ?? null : null;
}

export function getLockerById(lockerId: string | null) {
  return lockerId ? lockers.find((locker) => locker.id === lockerId) ?? null : null;
}

export function getProtectionFee(bagCount: number) {
  return bagCount * PROTECTION_FEE_PER_BAG_CENTS;
}

export function getBookingSubtotal(draft: BookingDraft) {
  const duration = getDurationById(draft.durationId);
  return duration ? duration.priceCents * draft.bagCount : 0;
}

export function getPromoDiscount(promoCode: string) {
  return promoCode.trim().toUpperCase() === "RIO10" ? PROMO_CODE_DISCOUNT_CENTS : 0;
}

export function getLockerAllocationLabel(size: BaggageSize | null, bagCount: number) {
  const baggage = getBaggageOption(size);

  if (!baggage) {
    return "Defina o tamanho da bagagem para estimar a alocação.";
  }

  const lockerUnit = bagCount > 1 ? "lockers" : "locker";
  return `${bagCount} ${lockerUnit} no perfil ${baggage.lockerLabel}`;
}

export function getBookingTotal(draft: BookingDraft) {
  return (
    getBookingSubtotal(draft) +
    getProtectionFee(draft.bagCount) -
    getPromoDiscount(draft.promoCode)
  );
}

export function canStartCheckout(draft: BookingDraft) {
  return Boolean(
    draft.durationId &&
      draft.baggageSize &&
      draft.bagCount > 0 &&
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
    bagCount: params.draft.bagCount,
    customerName: params.draft.customerName.trim(),
    customerEmail: params.draft.customerEmail.trim(),
    lockerId: params.lockerId,
    amountCents: getBookingTotal(params.draft),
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
