import { HomeStickyCta } from "@/components/home/home-sticky-cta";
import { LocationCard } from "@/components/home/location-card";
import { PageShell } from "@/components/layout/page-shell";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";

const heroBullets = [
  "Reserva online 24h com acesso presencial ajustado ao próximo horário disponível.",
  "Galeria monitorada em Copacabana para uso rápido e seguro.",
  "20 espaços na unidade, com perfis para bagagens compactas e malas maiores.",
];

export default function HomePage() {
  return (
    <PageShell>
      <main className="section-spacing">
        <section className="home-hero-shell">
          <section className="home-hero-card">
            <div className="home-hero-brand">
              <span className="home-hero-brand-mark" aria-hidden="true" />
              <span>RIO LOCKER</span>
            </div>

            <div className="grid-stack" style={{ gap: 12 }}>
              <h1 className="home-hero-title">Guarde sua bagagem com segurança em Copacabana.</h1>
              <p className="home-hero-description">
                Segurança monitorada, operação pensada para viajantes e praticidade para
                continuar o dia com mais liberdade.
              </p>
            </div>

            <div className="grid-stack home-hero-content">
              <div className="grid-stack" style={{ gap: 12 }}>
                <PrimaryButton href="/reserva">Iniciar reserva</PrimaryButton>
                <PrimaryButton variant="secondary" href="/locais/rio-locker-copacabana">
                  Conheça o Locker
                </PrimaryButton>
              </div>

              <div className="hero-bullets">
                {heroBullets.map((item) => (
                  <div key={item} className="hero-bullet">
                    <span className="hero-bullet-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SectionCard
            title="FUNCIONAMENTO"
            description="Informações essenciais antes da reserva."
          >
            <div className="grid-stack">
              <div className="info-strip">Segunda a sábado, das 8h às 19h.</div>
              <div className="info-strip">Reserva online disponível 24h por dia.</div>
              <div className="info-strip">
                Fora do horário, o uso começa no próximo horário operacional disponível.
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Rio Locker em Copacabana"
            accent="dark"
          >
            <LocationCard embedded />
          </SectionCard>

          <SupportCta compact />
        </section>
      </main>

      <HomeStickyCta />
    </PageShell>
  );
}
