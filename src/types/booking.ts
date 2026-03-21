export type BaggageSize = "P" | "M" | "G";
export type ReservationStatus = "rascunho" | "aguardando_pagamento" | "ativa" | "atencao" | "atrasada";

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
};

export type Locker = {
  id: string;
  module: "A" | "B";
  number: string;
  supportedSizes: BaggageSize[];
  isAvailable: boolean;
};

export type BookingDraft = {
  durationId: string | null;
  baggageSize: BaggageSize | null;
  customerName: string;
  customerEmail: string;
};

export type AccessCodes = {
  entranceCode: string;
  lockerCode: string;
};

export type ReservationRecord = {
  id: string;
  status: ReservationStatus;
  durationId: string;
  baggageSize: BaggageSize;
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
