export type BaggageSize = "P" | "M" | "G";
export type ReservationStatus =
  | "rascunho"
  | "aguardando_pagamento"
  | "ativa"
  | "atencao"
  | "atrasada";

export type DurationOption = {
  id: string;
  label: string;
  hours: number;
  priceCents: number;
  description: string;
};

export type BaggageOption = {
  size: BaggageSize;
  label: string;
  description: string;
  lockerLabel: string;
  dimensions: string;
  capacityLabel: string;
};

export type Locker = {
  id: string;
  module: "A" | "B";
  number: string;
  lockerType: "ESP" | "G" | "GG";
  supportedSizes: BaggageSize[];
  isAvailable: boolean;
};

export type BookingDraft = {
  durationId: string | null;
  baggageSize: BaggageSize | null;
  bagCount: number;
  customerName: string;
  customerEmail: string;
  promoCode: string;
};

export type AccessCodes = {
  entranceCode: string;
  lockerCode: string;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
};

export type ReservationRecord = {
  id: string;
  status: ReservationStatus;
  durationId: string;
  baggageSize: BaggageSize;
  bagCount: number;
  customerName: string;
  customerEmail: string;
  lockerId: string;
  amountCents: number;
  startAt: string;
  endAt: string;
  accessCodes: AccessCodes;
  extendedOnce: boolean;
};

export type SupportChannel = {
  label: string;
  href: string;
  helper: string;
};
