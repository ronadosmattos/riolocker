"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { BaggageSelector } from "@/components/booking/baggage-selector";
import { BookingSummary } from "@/components/booking/booking-summary";
import { DurationSelector } from "@/components/booking/duration-selector";
import { StepIndicator } from "@/components/booking/step-indicator";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";
import {
  getImmediateAvailableDurationIds,
  getReservationCopy,
  getReservationStartDate,
  isRioLockerOpen,
} from "@/lib/operating-hours";
import { formatDateTime } from "@/lib/formatters";
import { baggageOptions } from "@/mocks/baggage-options";
import { durationOptions } from "@/mocks/duration-options";
import { useBooking } from "@/state/booking-context";

const steps = ["Tempo de locação", "Tipo de bagagem", "Seus dados", "Resumo da reserva"];

export default function ReservaPage() {
  const router = useRouter();
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const { currentStep, draft, nextStep, prevStep, updateDraft, resetBooking, canCheckout } =
    useBooking();

  const now = new Date();
  const isOpenNow = isRioLockerOpen(now);
  const immediateDurationIds = getImmediateAvailableDurationIds(durationOptions, now);
  const delayedDurationIds = durationOptions
    .filter((option) => !immediateDurationIds.includes(option.id))
    .map((option) => option.id);
  const selectedDuration = durationOptions.find((option) => option.id === draft.durationId) ?? null;

  const startMessage = useMemo(() => {
    if (!selectedDuration) {
      return null;
    }

    const startAt = getReservationStartDate(selectedDuration.hours, now);

    if (immediateDurationIds.includes(selectedDuration.id)) {
      return "Acesso presencial imediato disponível dentro do horário atual da galeria.";
    }

    return `Esta modalidade ficará reservada para início no próximo horário disponível: ${formatDateTime(
      startAt.toISOString(),
    )}.`;
  }, [selectedDuration, now, immediateDurationIds]);

  const canMoveNext =
    currentStep === 0
      ? Boolean(draft.durationId)
      : currentStep === 1
        ? Boolean(draft.baggageSize)
        : currentStep === 2
          ? Boolean(draft.customerName.trim() && draft.customerEmail.trim())
          : false;

  return (
    <PageShell>
      <main className="section-spacing">
        <section className="grid-stack" style={{ gap: 24 }}>
          <div className="grid-stack" style={{ gap: 10 }}>
            <span className="eyebrow">Fluxo de reserva</span>
            <h1 className="page-title">Reserve seu armário em poucos passos.</h1>
            <p className="page-description">
              Escolha o tempo, informe o tipo de bagagem, preencha seus dados e veja a
              sugestão de armário compatível antes do pagamento simulado.
            </p>
          </div>

          <StepIndicator currentStep={currentStep} steps={steps} />

          <div className="content-layout content-layout-wide">
            <div className="grid-stack">
              {currentStep === 0 ? (
                <SectionCard
                  title="1. Escolha o tempo de locação"
                  description="Valores sugeridos para o MVP do Rio Locker."
                >
                  <div className="grid-stack">
                    <div className={`info-strip ${isOpenNow ? "" : "info-strip-warning"}`}>
                      {getReservationCopy(now)}
                    </div>

                    <DurationSelector
                      options={durationOptions}
                      selectedId={draft.durationId}
                      unavailableIds={delayedDurationIds}
                      onUnavailableSelect={() => {
                        if (!isOpenNow) {
                          setIsAccessModalOpen(true);
                        }
                      }}
                      onSelect={(durationId) => updateDraft({ durationId })}
                    />

                    {startMessage ? (
                      <div className="info-strip">
                        {startMessage}
                      </div>
                    ) : null}
                  </div>
                </SectionCard>
              ) : null}

              {currentStep === 1 ? (
                <SectionCard
                  title="2. Selecione o tipo de bagagem"
                  description="O armário será sugerido automaticamente com base nessa informação."
                >
                  <BaggageSelector
                    options={baggageOptions}
                    selectedSize={draft.baggageSize}
                    onSelect={(baggageSize) => updateDraft({ baggageSize })}
                  />
                </SectionCard>
              ) : null}

              {currentStep === 2 ? (
                <SectionCard
                  title="3. Seus dados"
                  description="Use seu email para acompanhar a reserva e receber orientações."
                >
                  <div className="grid-stack">
                    <div className="field">
                      <label htmlFor="customerName">Nome completo</label>
                      <input
                        id="customerName"
                        type="text"
                        placeholder="Como devemos te identificar"
                        value={draft.customerName}
                        onChange={(event) => updateDraft({ customerName: event.target.value })}
                      />
                    </div>

                    <div className="field">
                      <label htmlFor="customerEmail">Email</label>
                      <input
                        id="customerEmail"
                        type="email"
                        placeholder="voce@exemplo.com"
                        value={draft.customerEmail}
                        onChange={(event) => updateDraft({ customerEmail: event.target.value })}
                      />
                    </div>

                    <p className="muted-text" style={{ margin: 0, lineHeight: 1.6 }}>
                      Login rápido por email nesta versão teste. O checkout segue logo após o
                      resumo da reserva.
                    </p>
                  </div>
                </SectionCard>
              ) : null}

              {currentStep === 3 ? (
                <SectionCard
                  title="4. Resumo inicial"
                  description="Confira os dados escolhidos e a sugestão mockada de armário."
                >
                  <BookingSummary />
                </SectionCard>
              ) : null}

              <div className="step-actions">
                {currentStep > 0 ? (
                  <PrimaryButton variant="secondary" onClick={prevStep}>
                    Voltar
                  </PrimaryButton>
                ) : (
                  <PrimaryButton variant="ghost" onClick={resetBooking}>
                    Limpar seleção
                  </PrimaryButton>
                )}

                {currentStep < steps.length - 1 ? (
                  <PrimaryButton disabled={!canMoveNext} onClick={nextStep}>
                    Continuar
                  </PrimaryButton>
                ) : (
                  <PrimaryButton
                    onClick={() => {
                      if (!canCheckout) {
                        return;
                      }

                      router.push("/checkout");
                    }}
                    disabled={!canCheckout}
                  >
                    Ir para checkout
                  </PrimaryButton>
                )}
              </div>
            </div>

            <div className="sticky-column">
              <SectionCard
                title="Resumo ao vivo"
                description="As escolhas da reserva aparecem aqui conforme você avança."
              >
                <BookingSummary compact />
              </SectionCard>
            </div>
          </div>
        </section>

        <SupportCta compact />
      </main>

      {isAccessModalOpen ? (
        <div className="modal-backdrop" role="presentation">
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="access-modal-title"
          >
            <div className="grid-stack">
              <h2 id="access-modal-title" style={{ margin: 0 }}>
                Reserva online disponível agora
              </h2>
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                Você pode reservar agora, mas o acesso ao Rio Locker estará disponível somente
                no próximo horário de funcionamento.
              </p>
              <PrimaryButton onClick={() => setIsAccessModalOpen(false)}>Entendi</PrimaryButton>
            </div>
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}
