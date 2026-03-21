"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookingSummary } from "@/components/booking/booking-summary";
import { PageShell } from "@/components/layout/page-shell";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";
import { useBooking } from "@/state/booking-context";

export default function CheckoutPage() {
  const router = useRouter();
  const { canCheckout, completePayment, suggestedLocker } = useBooking();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const handlePayment = async () => {
    if (!acceptedTerms || !canCheckout) {
      return;
    }

    setIsPaying(true);

    await new Promise((resolve) => window.setTimeout(resolve, 1200));

    const hasCompleted = completePayment();

    setIsPaying(false);

    if (hasCompleted) {
      router.push("/reserva-confirmada");
    }
  };

  if (!canCheckout || !suggestedLocker) {
    return (
      <PageShell>
        <main className="section-spacing">
          <SectionCard
            title="Sua reserva ainda não está pronta para checkout"
            description="Complete as etapas iniciais para revisar seus dados e seguir com o pagamento simulado."
          >
            <div className="grid-stack">
              <PrimaryButton href="/reserva">Voltar para reserva</PrimaryButton>
            </div>
          </SectionCard>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="section-spacing">
        <section className="grid-stack" style={{ gap: 24 }}>
          <div className="grid-stack" style={{ gap: 10 }}>
            <span className="eyebrow">Checkout sandbox</span>
            <h1 className="page-title">Revise sua reserva e conclua o pagamento simulado.</h1>
            <p className="page-description">
              Esta versão teste usa um fluxo mockado para apresentação da jornada completa ao
              cliente, sem integração real de pagamento.
            </p>
          </div>

          <div className="content-layout content-layout-wide">
            <SectionCard
              title="Resumo da reserva"
              description="Confira os dados antes de liberar os códigos de acesso."
            >
              <BookingSummary />
            </SectionCard>

            <div className="grid-stack">
              <SectionCard
                title="Termos de uso"
                description="Aceite simples para concluir a experiência de protótipo."
              >
                <div className="grid-stack">
                  <label className="checkbox-row" htmlFor="acceptTerms">
                    <input
                      id="acceptTerms"
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) => setAcceptedTerms(event.target.checked)}
                    />
                    <span>
                      Confirmo que li as regras básicas de uso, sei que o armário é de uso
                      temporário e aceito os termos desta locação teste.
                    </span>
                  </label>

                  <div className="info-strip">
                    Pagamento simulado em ambiente sandbox. Nenhuma cobrança real será feita.
                  </div>

                  <PrimaryButton onClick={handlePayment} disabled={!acceptedTerms || isPaying}>
                    {isPaying ? "Processando pagamento..." : "Pagar agora"}
                  </PrimaryButton>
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
