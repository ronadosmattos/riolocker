import { ReservationStatus } from "@/types/booking";

type ReservationStatusCardProps = {
  status: ReservationStatus;
};

const labels: Record<ReservationStatus, string> = {
  rascunho: "Rascunho",
  aguardando_pagamento: "Aguardando pagamento",
  ativa: "Reserva ativa",
  atencao: "Tempo acabando",
  atrasada: "Em atraso",
};

export function ReservationStatusCard({ status }: ReservationStatusCardProps) {
  return (
    <div className={`status-banner status-${status}`}>
      <strong>{labels[status]}</strong>
      <span>
        {status === "ativa"
          ? "Seu locker está liberado dentro do período contratado."
          : status === "atencao"
            ? "Fique atento: faltam poucos minutos para o término da reserva."
            : status === "atrasada"
              ? "O prazo terminou. Regularize o uso pelo suporte."
              : "Continue a jornada para concluir a reserva."}
      </span>
    </div>
  );
}
