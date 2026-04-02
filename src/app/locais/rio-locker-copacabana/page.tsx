import { PageShell } from "@/components/layout/page-shell";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";
import { SupportCta } from "@/components/shared/support-cta";

const quickFacts = [
  "Reserva online obrigatória para garantir o locker antes da chegada.",
  "Unidade única em Copacabana dentro de galeria monitorada.",
  "Funcionamento presencial de segunda a sábado, das 8h às 19h.",
];

const faqs = [
  {
    title: "Preciso reservar antes de chegar?",
    body: "Sim. O fluxo foi pensado para reserva online antes da chegada, com confirmação e código de acesso liberados após a conclusão da reserva.",
  },
  {
    title: "Como funciona o acesso ao locker?",
    body: "Depois da confirmação, você recebe um código para a porta principal e outro para o armário reservado. Ambos ficam visíveis na área da reserva.",
  },
  {
    title: "O local é seguro?",
    body: "A operação acontece dentro de galeria com segurança monitorada, reforçando praticidade e confiança para turistas e pessoas em trânsito.",
  },
];

const reviews = [
  {
    name: "Marina, São Paulo",
    text: "Muito prático para deixar mochila e mala de cabine antes do check-in. A experiência ficou clara e rápida.",
  },
  {
    name: "Carlos, Belo Horizonte",
    text: "Boa solução para passear em Copacabana sem carregar peso. A comunicação do acesso ficou simples de entender.",
  },
];

export default function RioLockerCopacabanaPage() {
  return (
    <PageShell>
      <main className="section-spacing">
        <section className="grid-stack" style={{ gap: 24 }}>
          <div className="place-hero-map">
            <div className="map-grid" />
            <div className="map-pin">
              <span>Rio Locker</span>
              <strong>Copacabana</strong>
            </div>
          </div>

          <div className="grid-stack" style={{ gap: 10 }}>
            <span className="eyebrow">Rio de Janeiro · Copacabana</span>
            <h1 className="page-title">Rio Locker Copacabana</h1>
            <p className="page-description">
              Local seguro e prático para guardar bolsas, mochilas e malas de cabine antes de
              circular pelo bairro, ir à praia ou esperar check-in e conexão.
            </p>
          </div>

          <div className="detail-grid">
            <div className="info-tile">
              <span className="tile-label">Distância estimada</span>
              <strong>5 min da orla</strong>
            </div>
            <div className="info-tile">
              <span className="tile-label">Chegada estimada</span>
              <strong>8 min a pé</strong>
            </div>
            <div className="info-tile">
              <span className="tile-label">Tipo de operação</span>
              <strong>Galeria monitorada</strong>
            </div>
            <div className="info-tile">
              <span className="tile-label">Capacidade atual</span>
              <strong>20 lockers</strong>
            </div>
          </div>

          <SectionCard
            title="Informações rápidas"
            description="O que importa para decidir rápido antes de reservar."
          >
            <div className="grid-stack">
              <div className="info-strip info-strip-warning">
                A reserva online garante sua chegada com fluxo mais previsível e acesso organizado.
              </div>
              {quickFacts.map((fact) => (
                <div key={fact} className="info-strip">
                  {fact}
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Localização" description="Ponto de referência e orientação de chegada.">
            <div className="grid-stack" id="contato">
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                Copacabana, Rio de Janeiro. A operação funciona em galeria com segurança
                monitorada e acesso controlado aos lockers.
              </p>
              <div className="step-actions">
                <PrimaryButton href="/reserva">Reservar agora</PrimaryButton>
                <PrimaryButton variant="secondary" href="https://www.google.com/maps/search/?api=1&query=Rio+Locker+Copacabana+Rio+de+Janeiro">
                  Como chegar
                </PrimaryButton>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Como funciona" description="Jornada pensada para ser rápida e clara.">
            <div className="grid-stack">
              <div className="info-strip">1. Escolha o tempo e o tipo de bagagem.</div>
              <div className="info-strip">2. Revise local, horário, bagagens e preço final.</div>
              <div className="info-strip">3. Faça login e conclua o pagamento.</div>
              <div className="info-strip">4. Receba os códigos e acompanhe sua reserva no app.</div>
            </div>
          </SectionCard>

          <SectionCard title="Horário de funcionamento" description="Regra presencial da operação.">
            <div className="grid-stack">
              <p style={{ margin: 0, lineHeight: 1.7 }}>
                O acesso presencial funciona de segunda a sábado, das 8h às 19h. A reserva
                online permanece disponível 24h, com ajuste automático para o próximo horário
                operacional quando necessário.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="Proteção e segurança" description="Camadas simples de confiança para a jornada.">
            <div className="grid-stack">
              <div className="info-strip">Operação em galeria com segurança monitorada.</div>
              <div className="info-strip">Reserva online com geração de códigos de acesso.</div>
              <div className="info-strip">Taxa de proteção destacada na etapa de revisar e pagar.</div>
              <div className="info-strip">20 espaços ativos, sendo 18 perfis compactos e 2 lockers GG.</div>
            </div>
          </SectionCard>

          <SectionCard title="FAQ" description="Perguntas frequentes antes da reserva." >
            <div className="faq-list" id="faq">
              {faqs.map((faq) => (
                <details key={faq.title} className="faq-item">
                  <summary>{faq.title}</summary>
                  <p>{faq.body}</p>
                </details>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Avaliações" description="Feedbacks de clientes para apoiar a decisão de reserva.">
            <div className="reviews-grid">
              {reviews.map((review) => (
                <article key={review.name} className="review-card">
                  <strong>{review.name}</strong>
                  <p>{review.text}</p>
                </article>
              ))}
            </div>
          </SectionCard>

          <SupportCta compact />
        </section>
      </main>

      <div className="sticky-cta-bar">
        <div className="sticky-cta-meta">
          <span className="tile-label">A partir de</span>
          <strong>R$ 30</strong>
        </div>
        <PrimaryButton href="/reserva">Reservar</PrimaryButton>
      </div>
    </PageShell>
  );
}
