"use client";

import { useBooking } from "@/state/booking-context";
import { formatCurrency, formatDateTime } from "@/lib/formatters";
import {
  getBaggageOption,
  getBookingSubtotal,
  getBookingTotal,
  getDurationById,
  getLockerAllocationLabel,
  getLockerById,
  getProtectionFee,
} from "@/lib/booking";
import { getReservationStartDate } from "@/lib/operating-hours";

type BookingSummaryProps = {
  compact?: boolean;
  showCodes?: boolean;
};

export function BookingSummary({ compact = false, showCodes = false }: BookingSummaryProps) {
  const { draft, reservation, suggestedLocker } = useBooking();

  const selectedDuration = getDurationById(reservation?.durationId ?? draft.durationId);
  const selectedBaggage = getBaggageOption(reservation?.baggageSize ?? draft.baggageSize);
  const locker = reservation ? getLockerById(reservation.lockerId) : suggestedLocker;
  const customerName = reservation?.customerName ?? draft.customerName;
  const customerEmail = reservation?.customerEmail ?? draft.customerEmail;
  const bagCount = reservation?.bagCount ?? draft.bagCount;
  const subtotalCents = reservation ? reservation.amountCents - getProtectionFee(bagCount) : getBookingSubtotal(draft);
  const protectionFeeCents = getProtectionFee(bagCount);
  const totalCents = reservation?.amountCents ?? getBookingTotal(draft);
  const projectedStartAt =
    !reservation && selectedDuration ? getReservationStartDate(selectedDuration.hours).toISOString() : null;

  return (
    <div className="summary-list">
      <div className="summary-item">
        <span className="summary-label">Tempo selecionado</span>
        <span className="summary-value">{selectedDuration?.label ?? "Não selecionado"}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Quantidade de bagagens</span>
        <span className="summary-value">{bagCount}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Tipo de bagagem</span>
        <span className="summary-value">{selectedBaggage?.label ?? "Não selecionado"}</span>
      </div>

      {selectedBaggage ? (
        <>
          <div className="summary-item">
            <span className="summary-label">Perfil do locker</span>
            <span className="summary-value">{selectedBaggage.lockerLabel}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Medidas do locker</span>
            <span className="summary-value">{selectedBaggage.dimensions}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Alocação estimada</span>
            <span className="summary-value">
              {getLockerAllocationLabel(reservation?.baggageSize ?? draft.baggageSize, bagCount)}
            </span>
          </div>
        </>
      ) : null}

      <div className="summary-item">
        <span className="summary-label">Subtotal</span>
        <span className="summary-value">{formatCurrency(subtotalCents)}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Taxa de proteção</span>
        <span className="summary-value">{formatCurrency(protectionFeeCents)}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Total</span>
        <span className="summary-value">{formatCurrency(totalCents)}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Cliente</span>
        <span className="summary-value">{customerName || "Informe seus dados"}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Email</span>
        <span className="summary-value">{customerEmail || "Não informado"}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Local</span>
        <span className="summary-value">Rio Locker Copacabana</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Armário sugerido</span>
        <span className="summary-value">
          {locker
            ? `Módulo ${locker.module} · ${locker.number} · ${locker.lockerType}`
            : "Selecione a bagagem"}
        </span>
      </div>

      {reservation ? (
        <div className="summary-item">
          <span className="summary-label">Início do acesso</span>
          <span className="summary-value">{formatDateTime(reservation.startAt)}</span>
        </div>
      ) : projectedStartAt ? (
        <div className="summary-item">
          <span className="summary-label">Início previsto</span>
          <span className="summary-value">{formatDateTime(projectedStartAt)}</span>
        </div>
      ) : null}

      {reservation ? (
        <div className="summary-item">
          <span className="summary-label">Término previsto</span>
          <span className="summary-value">{formatDateTime(reservation.endAt)}</span>
        </div>
      ) : null}

      {showCodes && reservation ? (
        <>
          <div className="summary-item">
            <span className="summary-label">Código da porta</span>
            <span className="summary-value">{reservation.accessCodes.entranceCode}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Código do armário</span>
            <span className="summary-value">{reservation.accessCodes.lockerCode}</span>
          </div>
        </>
      ) : null}

      {!compact && locker ? (
        <div className="info-strip">
          Compatibilidade confirmada para o tamanho escolhido. A taxa de proteção já aparece
          destacada no resumo para a etapa de revisar e pagar.
        </div>
      ) : null}
    </div>
  );
}
