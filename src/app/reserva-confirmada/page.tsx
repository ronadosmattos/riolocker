"use client";

import { BookingSummary } from "@/components/booking/booking-summary";
import { PageShell } from "@/components/layout/page-shell";
import { AccessCodeCard } from "@/components/reservation/access-code-card";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";
import { formatDateTime } from "@/lib/formatters";
import { getLockerById } from "@/lib/booking";
import { useBooking } from "@/state/booking-context";

export default function ReservaConfirmadaPage() {
  const { reservation } = useBooking();

  if (!reservation) {
    return (
      <PageShell>
        <main className="section-spacing">
          <SectionCard
            title="Nenhuma reserva confirmada no momento"
            description="Complete o checkout simulado para gerar os códigos e ver esta tela."
          >
            <PrimaryButton href="/reserva">Iniciar reserva</PrimaryButton>
          </SectionCard>
        </main>
      </PageShell>
    );
  }

  const locker = getLockerById(reservation.lockerId);

  return (
    <PageShell>
      <main className="section-spacing">
        <section className="grid-stack" style={{ gap: 24 }}>
          <SectionCard
            accent="dark"
            title="Reserva confirmada com sucesso."
            description="Seu acesso já está liberado para a unidade Rio Locker em Copacabana."
          >
            <div className="grid-stack">
              <div className="detail-grid">
                <div className="info-tile">
                  <span className="tile-label">Armário reservado</span>
                  <strong>{locker ? `Módulo ${locker.module} · ${locker.number}` : "A definir"}</strong>
                </div>
                <div className="info-tile">
                  <span className="tile-label">Término da locação</span>
                  <strong>{formatDateTime(reservation.endAt)}</strong>
                </div>
              </div>

              <div className="info-strip">
                Ao chegar ao local, use primeiro o código da porta principal e depois o código
                do armário para acessar seus pertences.
              </div>

              <PrimaryButton href="/minha-reserva">Acessar minha reserva</PrimaryButton>
            </div>
          </SectionCard>

          <div className="content-layout content-layout-wide">
            <div className="grid-stack">
              <AccessCodeCard codes={reservation.accessCodes} />

              <SectionCard
                title="Instruções rápidas de uso"
                description="Sequência simples para entrada, armazenamento e retirada."
              >
                <div className="grid-stack">
                  <p style={{ margin: 0, lineHeight: 1.7 }}>
                    1. Entre na galeria com segurança monitorada. 2. Use o código da porta
                    principal. 3. Vá até o armário reservado. 4. Abra com o código do armário.
                    5. Feche bem após guardar os pertences.
                  </p>
                  <p className="muted-text" style={{ margin: 0, lineHeight: 1.6 }}>
                    Não compartilhe seus códigos. Eles são válidos somente durante o período da
                    reserva.
                  </p>
                </div>
              </SectionCard>
            </div>

            <div className="grid-stack">
              <SectionCard
                title="Resumo final"
                description="Visão geral da reserva confirmada."
              >
                <BookingSummary compact showCodes />
              </SectionCard>
              <SupportCta compact />
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
