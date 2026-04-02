"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { AccessCodeCard } from "@/components/reservation/access-code-card";
import { CountdownTimer } from "@/components/reservation/countdown-timer";
import { ReservationStatusCard } from "@/components/reservation/reservation-status-card";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";
import { formatDateTime, formatTime } from "@/lib/formatters";
import { getLockerById } from "@/lib/booking";
import { useBooking } from "@/state/booking-context";

export default function MinhaReservaPage() {
  const router = useRouter();
  const { reservation } = useBooking();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (!reservation) {
    return (
      <PageShell>
        <main className="section-spacing">
          <SectionCard
            title="Nenhuma reserva ativa no momento"
            description="Complete o fluxo de reserva para acessar o painel de acompanhamento."
          >
            <PrimaryButton href="/reserva">Iniciar reserva</PrimaryButton>
          </SectionCard>
        </main>
      </PageShell>
    );
  }

  const remainingMinutes = Math.floor((new Date(reservation.endAt).getTime() - now) / 60000);
  const liveStatus =
    remainingMinutes <= 0 ? "atrasada" : remainingMinutes <= 30 ? "atencao" : "ativa";
  const alertMessage =
    remainingMinutes <= 0
      ? "Sua reserva entrou em atraso. Use o suporte para regularizar a saída do locker."
      : remainingMinutes <= 5
        ? "Faltam menos de 5 minutos para o fim da reserva."
        : remainingMinutes <= 15
          ? "Faltam cerca de 15 minutos. Se precisar, faça a extensão agora."
          : remainingMinutes <= 30
            ? "Faltam cerca de 30 minutos para o fim do período contratado."
            : "Sua reserva está ativa e tudo segue normalmente.";
  const locker = getLockerById(reservation.lockerId);

  return (
    <PageShell>
      <main className="section-spacing">
        <section className="grid-stack" style={{ gap: 24 }}>
          <div className="grid-stack" style={{ gap: 10 }}>
            <span className="eyebrow">Minha reserva</span>
            <h1 className="page-title">Acompanhe seu tempo restante e os acessos do locker.</h1>
            <p className="page-description">
              Painel com status, códigos de acesso e extensão da locação.
            </p>
          </div>

          <ReservationStatusCard status={liveStatus} />

          <div className="content-layout content-layout-wide">
            <div className="grid-stack">
              <SectionCard
                title="Tempo restante"
                description="Contador visível com alertas simples para a apresentação do fluxo."
              >
                <div className="grid-stack">
                  <div className="countdown-card">
                    <span className="tile-label">Termina em</span>
                    <strong className="countdown-value">
                      <CountdownTimer endAt={reservation.endAt} />
                    </strong>
                    <span className="muted-text">Horário final: {formatTime(reservation.endAt)}</span>
                  </div>
                  <div className="info-strip">{alertMessage}</div>
                  <div className="step-actions">
                    <PrimaryButton
                      onClick={() => router.push("/checkout?extend=1")}
                      disabled={reservation.extendedOnce}
                    >
                      {reservation.extendedOnce ? "Extensão já aplicada" : "Estender tempo"}
                    </PrimaryButton>
                    <PrimaryButton variant="secondary" href="https://wa.me/5521999999999">
                      Falar com suporte
                    </PrimaryButton>
                  </div>
                </div>
              </SectionCard>

              <AccessCodeCard codes={reservation.accessCodes} />
            </div>

            <div className="grid-stack">
              <SectionCard
                title="Detalhes da reserva"
                description="Informações principais para uso e acompanhamento."
              >
                <div className="detail-grid">
                  <div className="info-tile">
                    <span className="tile-label">Status atual</span>
                    <strong>
                      {liveStatus === "ativa"
                        ? "Ativa"
                        : liveStatus === "atencao"
                          ? "Atenção"
                          : "Em atraso"}
                    </strong>
                  </div>
                  <div className="info-tile">
                    <span className="tile-label">Armário</span>
                    <strong>{locker ? `Módulo ${locker.module} · ${locker.number}` : "A definir"}</strong>
                  </div>
                  <div className="info-tile">
                    <span className="tile-label">Início</span>
                    <strong>{formatDateTime(reservation.startAt)}</strong>
                  </div>
                  <div className="info-tile">
                    <span className="tile-label">Término</span>
                    <strong>{formatDateTime(reservation.endAt)}</strong>
                  </div>
                </div>
              </SectionCard>

              <SupportCta compact />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
