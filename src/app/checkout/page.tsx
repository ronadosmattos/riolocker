"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BottomSheet } from "@/components/shared/bottom-sheet";
import { BaggageSelector } from "@/components/booking/baggage-selector";
import { BookingSummary } from "@/components/booking/booking-summary";
import { PageShell } from "@/components/layout/page-shell";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";
import {
  getBaggageOption,
  getBookingSubtotal,
  getBookingTotal,
  getDurationById,
  getLockerAllocationLabel,
  getPromoDiscount,
  getProtectionFee,
} from "@/lib/booking";
import { getReservationStartDate } from "@/lib/operating-hours";
import { formatCurrency, formatDateTime } from "@/lib/formatters";
import { baggageOptions } from "@/mocks/baggage-options";
import { durationOptions } from "@/mocks/duration-options";
import { useBooking } from "@/state/booking-context";

type CheckoutSheet =
  | null
  | "time"
  | "bags"
  | "promo"
  | "protection"
  | "auth"
  | "signup"
  | "signup-success"
  | "payment-method"
  | "card";

export default function CheckoutPage() {
  const router = useRouter();
  const {
    canCheckout,
    completePayment,
    extendReservation,
    reservation,
    suggestedLocker,
    draft,
    updateDraft,
    currentUser,
    signInMock,
  } = useBooking();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isPaying, setIsPaying] = useState(false);
  const [openSheet, setOpenSheet] = useState<CheckoutSheet>(null);
  const [promoInput, setPromoInput] = useState(draft.promoCode);
  const [authEmail, setAuthEmail] = useState(draft.customerEmail);
  const [authName, setAuthName] = useState(draft.customerName);
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConsent, setSignupConsent] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"google" | "paypal" | "card">("google");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [isExtensionFlow, setIsExtensionFlow] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsExtensionFlow(params.get("extend") === "1");
  }, []);

  const checkoutSource = isExtensionFlow && reservation ? reservation : draft;
  const selectedDuration = getDurationById(checkoutSource.durationId);
  const selectedBaggage = getBaggageOption(checkoutSource.baggageSize);
  const projectedStart = selectedDuration
    ? getReservationStartDate(selectedDuration.hours).toISOString()
    : null;
  const projectedEnd =
    selectedDuration && projectedStart
      ? new Date(
          new Date(projectedStart).getTime() + selectedDuration.hours * 60 * 60 * 1000,
        ).toISOString()
      : null;
  const subtotal = isExtensionFlow ? 3000 : getBookingSubtotal(draft);
  const protection = isExtensionFlow ? 0 : getProtectionFee(draft.bagCount);
  const promoDiscount = isExtensionFlow ? 0 : getPromoDiscount(draft.promoCode);
  const total = isExtensionFlow ? 3000 : getBookingTotal(draft);

  const paymentButtonLabel = useMemo(() => {
    if (!currentUser) {
      return "Entrar para continuar";
    }

    if (isExtensionFlow) {
      return `Confirmar extensão ${formatCurrency(total)}`;
    }

    return `Pagar ${formatCurrency(total)}`;
  }, [currentUser, isExtensionFlow, total]);

  const triggerPaymentFlow = () => {
    if (!acceptedTerms) {
      return;
    }

    if (!currentUser) {
      setOpenSheet("auth");
      return;
    }

    setOpenSheet("payment-method");
  };

  const handleMockPayment = async () => {
    setIsPaying(true);
    await new Promise((resolve) => window.setTimeout(resolve, 1200));
    setIsPaying(false);

    if (isExtensionFlow) {
      extendReservation();
      router.push("/minha-reserva");
      return;
    }

    const paid = completePayment();

    if (paid) {
      router.push("/reserva-confirmada");
    }
  };

  if (
    (!isExtensionFlow && (!canCheckout || !suggestedLocker)) ||
    !selectedDuration ||
    !projectedStart ||
    !projectedEnd
  ) {
    return (
      <PageShell>
        <main className="section-spacing">
          <SectionCard
            title="Sua reserva ainda não está pronta para revisar e pagar"
            description="Complete as etapas iniciais para revisar dados, quantidades e valor final."
          >
            <PrimaryButton href="/reserva">Voltar para reserva</PrimaryButton>
          </SectionCard>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="section-spacing checkout-shell">
        <section className="grid-stack" style={{ gap: 24 }}>
          <div className="grid-stack" style={{ gap: 10 }}>
            <span className="eyebrow">Revisar e pagar</span>
            <h1 className="page-title">
              {isExtensionFlow ? "Revise a extensão antes de confirmar." : "Revise sua reserva antes de pagar."}
            </h1>
            <p className="page-description">
              {isExtensionFlow
                ? "Revise a extensão de +3h antes de confirmar o novo período."
                : "Checkout com edição rápida, promo code, taxa de proteção e autenticação antes do pagamento."}
            </p>
          </div>

          <div className="content-layout content-layout-wide">
            <div className="grid-stack">
              <SectionCard title="Rio Locker Copacabana" description="Resumo do local e da reserva.">
                <div className="summary-list">
                  <div className="summary-item">
                    <span className="summary-label">Início do acesso</span>
                    <span className="summary-value">{formatDateTime(projectedStart)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Término previsto</span>
                    <span className="summary-value">{formatDateTime(projectedEnd)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Bagagens</span>
                    <span className="summary-value">{draft.bagCount}</span>
                  </div>
                  {selectedBaggage ? (
                    <>
                      <div className="summary-item">
                        <span className="summary-label">Perfil do locker</span>
                        <span className="summary-value">{selectedBaggage.lockerLabel}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Medidas</span>
                        <span className="summary-value">{selectedBaggage.dimensions}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Alocação estimada</span>
                        <span className="summary-value">
                          {getLockerAllocationLabel(checkoutSource.baggageSize, checkoutSource.bagCount)}
                        </span>
                      </div>
                    </>
                  ) : null}
                  {!isExtensionFlow ? (
                    <div className="quick-edit-row">
                      <button type="button" className="inline-action" onClick={() => setOpenSheet("time")}>
                        Editar horário
                      </button>
                      <button type="button" className="inline-action" onClick={() => setOpenSheet("bags")}>
                        Editar bagagens
                      </button>
                    </div>
                  ) : null}
                </div>
              </SectionCard>

              <SectionCard title="Detalhes do preço" description="Detalhamento do valor total da reserva.">
                <div className="summary-list">
                  <div className="summary-item">
                      <span className="summary-label">
                        {isExtensionFlow
                        ? "Extensão de +3h"
                        : `${selectedDuration.label} × ${draft.bagCount} bagagens`}
                      </span>
                    <span className="summary-value">{formatCurrency(subtotal)}</span>
                  </div>
                  {!isExtensionFlow ? (
                    <div className="summary-item">
                      <span className="summary-label">Promo code</span>
                      <button type="button" className="inline-action" onClick={() => setOpenSheet("promo")}>
                        {draft.promoCode ? "Editar" : "Adicionar"}
                      </button>
                    </div>
                  ) : null}
                  {!isExtensionFlow ? (
                    <div className="summary-item">
                      <button type="button" className="inline-link-button" onClick={() => setOpenSheet("protection")}>
                        Taxa de proteção
                      </button>
                      <span className="summary-value">{formatCurrency(protection)}</span>
                    </div>
                  ) : null}
                  {!isExtensionFlow && promoDiscount > 0 ? (
                    <div className="summary-item">
                      <span className="summary-label">Desconto promocional</span>
                      <span className="summary-value">- {formatCurrency(promoDiscount)}</span>
                    </div>
                  ) : null}
                  <div className="summary-item">
                    <span className="summary-label">Total final</span>
                    <span className="summary-value">{formatCurrency(total)}</span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Dados da reserva"
                description="Resumo consolidado antes de prosseguir."
              >
                <BookingSummary compact />
              </SectionCard>
            </div>

            <div className="grid-stack sticky-column">
              <SectionCard
                title="Confirmação"
                description="Confirme os termos para continuar."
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
                      Confirmo os termos da locação e a política de privacidade para concluir a
                      reserva.
                    </span>
                  </label>
                  <PrimaryButton onClick={triggerPaymentFlow} disabled={!acceptedTerms}>
                    {paymentButtonLabel}
                  </PrimaryButton>
                </div>
              </SectionCard>
              <SupportCta compact />
            </div>
          </div>
        </section>
      </main>

      <div className="sticky-cta-bar">
        <div className="sticky-cta-meta">
          <span className="tile-label">Total</span>
          <strong>{formatCurrency(total)}</strong>
        </div>
        <PrimaryButton onClick={triggerPaymentFlow} disabled={!acceptedTerms}>
          {paymentButtonLabel}
        </PrimaryButton>
      </div>

      <BottomSheet title="Quando?" isOpen={openSheet === "time"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          {durationOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className="selection-button"
              data-active={draft.durationId === option.id}
              onClick={() => updateDraft({ durationId: option.id })}
            >
              <div className="selection-title">
                <span>{option.label}</span>
                <span>{formatCurrency(option.priceCents)}</span>
              </div>
            </button>
          ))}
          <div className="info-strip">
            O uso presencial segue o horário da galeria: segunda a sábado, das 8h às 19h.
          </div>
          <PrimaryButton onClick={() => setOpenSheet(null)}>Salvar</PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet title="Bagagens" isOpen={openSheet === "bags"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <BaggageSelector
            options={baggageOptions}
            selectedSize={draft.baggageSize}
            onSelect={(baggageSize) => updateDraft({ baggageSize })}
          />
          <div className="info-tile">
            <span className="tile-label">Quantidade de bagagens</span>
            <div className="counter-row">
              <button type="button" className="icon-button" onClick={() => updateDraft({ bagCount: Math.max(1, draft.bagCount - 1) })}>
                -
              </button>
              <strong>{draft.bagCount}</strong>
              <button type="button" className="icon-button" onClick={() => updateDraft({ bagCount: Math.min(4, draft.bagCount + 1) })}>
                +
              </button>
            </div>
          </div>
          {selectedBaggage ? (
            <div className="info-strip">
              {selectedBaggage.lockerLabel} · {selectedBaggage.dimensions} · {selectedBaggage.capacityLabel}
            </div>
          ) : null}
          <PrimaryButton onClick={() => setOpenSheet(null)}>Salvar</PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet title="Adicionar código promocional" isOpen={openSheet === "promo"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <div className="field">
            <label htmlFor="promoInput">Código promocional</label>
            <input
              id="promoInput"
              type="text"
              placeholder="Ex.: RIO10"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
            />
          </div>
          <PrimaryButton
            disabled={!promoInput.trim()}
            onClick={() => {
              updateDraft({ promoCode: promoInput.trim().toUpperCase() });
              setOpenSheet(null);
            }}
          >
            Aplicar código
          </PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet title="Taxa de proteção" isOpen={openSheet === "protection"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <div className="info-strip">Cobertura visual da jornada para validar a percepção de segurança do serviço.</div>
          <div className="info-strip">Destaque para suporte, acesso monitorado e fluxo de confirmação mais confiável.</div>
          <PrimaryButton onClick={() => setOpenSheet(null)}>Entendi</PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet title="Entrar para reservar" isOpen={openSheet === "auth"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <PrimaryButton variant="secondary">Continuar com Google</PrimaryButton>
          <div className="field">
            <label htmlFor="authEmail">Email</label>
            <input
              id="authEmail"
              type="email"
              placeholder="voce@exemplo.com"
              value={authEmail}
              onChange={(event) => setAuthEmail(event.target.value)}
            />
          </div>
          <PrimaryButton
            disabled={!authEmail.trim()}
            onClick={() => {
              signInMock({ name: authName || "Cliente Rio Locker", email: authEmail });
              setOpenSheet("payment-method");
            }}
          >
            Continuar com email
          </PrimaryButton>
          <button type="button" className="inline-link-button" onClick={() => setOpenSheet("signup")}>
            Criar cadastro
          </button>
        </div>
      </BottomSheet>

      <BottomSheet title="Finalizar cadastro" isOpen={openSheet === "signup"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <div className="field">
            <label htmlFor="signupName">Nome completo</label>
            <input
              id="signupName"
              type="text"
              placeholder="Seu nome"
              value={authName}
              onChange={(event) => setAuthName(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="signupEmail">Email</label>
            <input
              id="signupEmail"
              type="email"
              placeholder="voce@exemplo.com"
              value={authEmail}
              onChange={(event) => setAuthEmail(event.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="signupPassword">Senha</label>
            <input
              id="signupPassword"
              type="password"
              placeholder="Mínimo de 6 caracteres"
              value={signupPassword}
              onChange={(event) => setSignupPassword(event.target.value)}
            />
          </div>
          <label className="checkbox-row" htmlFor="signupConsent">
            <input
              id="signupConsent"
              type="checkbox"
              checked={signupConsent}
              onChange={(event) => setSignupConsent(event.target.checked)}
            />
            <span>Concordo com os termos e a política de privacidade do Rio Locker.</span>
          </label>
          <PrimaryButton
            disabled={!authName.trim() || !authEmail.trim() || signupPassword.length < 6 || !signupConsent}
            onClick={() => {
              signInMock({ name: authName, email: authEmail });
              setOpenSheet("signup-success");
            }}
          >
            Criar conta
          </PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet
        title="Cadastro concluído"
        isOpen={openSheet === "signup-success"}
        onClose={() => setOpenSheet(null)}
      >
        <div className="grid-stack">
          <div className="info-strip">Cadastro realizado com sucesso. Você já pode concluir o pagamento.</div>
          <PrimaryButton onClick={() => setOpenSheet("payment-method")}>Escolher pagamento</PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet
        title="Escolher método de pagamento"
        isOpen={openSheet === "payment-method"}
        onClose={() => setOpenSheet(null)}
      >
        <div className="grid-stack">
          {[
            { id: "google", label: "Google Pay" },
            { id: "paypal", label: "PayPal" },
            { id: "card", label: "Cartão de crédito ou débito" },
          ].map((method) => (
            <button
              key={method.id}
              type="button"
              className="payment-option"
              data-active={paymentMethod === method.id}
              onClick={() => setPaymentMethod(method.id as "google" | "paypal" | "card")}
            >
              <span>{method.label}</span>
              <span>{paymentMethod === method.id ? "◉" : "○"}</span>
            </button>
          ))}

          <PrimaryButton
            onClick={() => {
              if (paymentMethod === "card") {
                setOpenSheet("card");
                return;
              }

              handleMockPayment();
            }}
            disabled={isPaying}
          >
            {isPaying ? "Processando..." : `Pagar ${formatCurrency(total)}`}
          </PrimaryButton>
        </div>
      </BottomSheet>

      <BottomSheet title="Adicionar dados do cartão" isOpen={openSheet === "card"} onClose={() => setOpenSheet(null)}>
        <div className="grid-stack">
          <div className="field">
            <label htmlFor="cardNumber">Número do cartão</label>
            <input
              id="cardNumber"
              type="text"
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
              onChange={(event) => setCardNumber(event.target.value)}
            />
          </div>
          <div className="split-fields">
            <div className="field">
              <label htmlFor="cardExpiry">Validade</label>
              <input
                id="cardExpiry"
                type="text"
                placeholder="MM / AA"
                value={cardExpiry}
                onChange={(event) => setCardExpiry(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cardCvc">CVC</label>
              <input
                id="cardCvc"
                type="text"
                placeholder="123"
                value={cardCvc}
                onChange={(event) => setCardCvc(event.target.value)}
              />
            </div>
          </div>
          <PrimaryButton
            disabled={!cardNumber.trim() || !cardExpiry.trim() || !cardCvc.trim() || isPaying}
            onClick={handleMockPayment}
          >
            {isPaying ? "Processando..." : "Confirmar e pagar"}
          </PrimaryButton>
        </div>
      </BottomSheet>
    </PageShell>
  );
}
