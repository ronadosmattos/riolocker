import { PageShell } from "@/components/layout/page-shell";
import { LocationCard } from "@/components/home/location-card";
import { LockerMap } from "@/components/home/locker-map";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";

const highlights = [
  "Reserva online rápida para malas, mochilas e bolsas de viagem.",
  "Localização em Copacabana com operação em galeria monitorada.",
  "Acesso prático para quem está em trânsito no Rio de Janeiro.",
];

const operatingInfo = [
  "Segunda a sábado, das 8h às 19h.",
  "1 unidade inicial com 30 espaços disponíveis.",
  "Armários compatíveis com bagagens P, M e G.",
];

export default function HomePage() {
  return (
    <PageShell>
      <main className="section-spacing">
        <section className="hero-layout">
          <SectionCard
            accent="dark"
            title="Guarde sua bagagem com segurança em Copacabana."
            description="O Rio Locker oferece uma experiência prática para quem precisa circular com leveza entre check-out, praia, passeio ou conexão."
          >
            <div className="grid-stack">
              <span className="eyebrow">Reserva online simples e rápida</span>
              <p className="muted-text" style={{ margin: 0, lineHeight: 1.7 }}>
                Operação dentro de galeria com segurança monitorada, pensada para viajantes
                que precisam de praticidade e confiança durante o dia.
              </p>
              <div className="step-actions">
                <PrimaryButton href="/reserva">Iniciar reserva</PrimaryButton>
              </div>
              <LocationCard embedded />
            </div>
          </SectionCard>

          <div className="hero-card-grid">
            <SectionCard
              title="Por que usar o Rio Locker"
              description="Tudo o que importa para decidir rápido."
            >
              <div className="grid-stack">
                {highlights.map((item) => (
                  <p key={item} style={{ margin: 0, lineHeight: 1.6 }}>
                    {item}
                  </p>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Funcionamento"
              description="Informações essenciais antes da reserva."
            >
              <div className="grid-stack">
                {operatingInfo.map((item) => (
                  <p key={item} style={{ margin: 0, lineHeight: 1.6 }}>
                    {item}
                  </p>
                ))}
              </div>
            </SectionCard>
          </div>
        </section>

        <section style={{ marginTop: 24 }}>
          <div className="content-layout">
            <SectionCard
              title="Segurança, praticidade e rapidez para quem está em trânsito"
              description="Escolha o tempo, selecione o tipo de bagagem e veja a sugestão de armário compatível em poucos passos."
            >
              <div className="grid-stack">
                <p style={{ margin: 0, lineHeight: 1.7 }}>
                  O fluxo de teste já percorre a jornada principal no navegador, com checkout
                  simulado, confirmação de acesso e painel de acompanhamento da reserva.
                </p>
                <div className="step-actions">
                  <PrimaryButton href="/reserva">Começar agora</PrimaryButton>
                </div>
              </div>
            </SectionCard>
          </div>
        </section>

        <section style={{ marginTop: 24 }}>
          <LockerMap />
        </section>

        <SupportCta />
      </main>
    </PageShell>
  );
}
