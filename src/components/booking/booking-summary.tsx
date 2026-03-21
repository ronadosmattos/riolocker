"use client";

import { baggageOptions } from "@/mocks/baggage-options";
import { useBooking } from "@/state/booking-context";
import { formatCurrency, formatDateTime } from "@/lib/formatters";
import { getDurationById, getLockerById } from "@/lib/booking";
import { getReservationStartDate } from "@/lib/operating-hours";

type BookingSummaryProps = {
  compact?: boolean;
  showCodes?: boolean;
};

export function BookingSummary({ compact = false, showCodes = false }: BookingSummaryProps) {
  const { draft, reservation, suggestedLocker } = useBooking();

  const selectedDuration = getDurationById(reservation?.durationId ?? draft.durationId);
  const selectedBaggage = baggageOptions.find(
    (option) => option.size === (reservation?.baggageSize ?? draft.baggageSize),
  );
  const locker = reservation ? getLockerById(reservation.lockerId) : suggestedLocker;
  const customerName = reservation?.customerName ?? draft.customerName;
  const customerEmail = reservation?.customerEmail ?? draft.customerEmail;
  const amountCents = reservation?.amountCents ?? selectedDuration?.priceCents;
  const projectedStartAt =
    !reservation && selectedDuration ? getReservationStartDate(selectedDuration.hours).toISOString() : null;

  return (
    <div className="summary-list">
      <div className="summary-item">
        <span className="summary-label">Tempo selecionado</span>
        <span className="summary-value">{selectedDuration?.label ?? "Não selecionado"}</span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Valor final</span>
        <span className="summary-value">
          {amountCents ? formatCurrency(amountCents) : "A definir"}
        </span>
      </div>

      <div className="summary-item">
        <span className="summary-label">Tipo de bagagem</span>
        <span className="summary-value">{selectedBaggage?.label ?? "Não selecionado"}</span>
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
        <span className="summary-label">Armário sugerido</span>
        <span className="summary-value">
          {locker ? `Módulo ${locker.module} · ${locker.number}` : "Selecione a bagagem"}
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
          Compatibilidade mockada confirmada para o tamanho escolhido. O fluxo desta versão
          teste segue até a confirmação e o acompanhamento da reserva.
        </div>
      ) : null}
    </div>
  );
}
