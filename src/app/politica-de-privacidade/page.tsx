import { PageShell } from "@/components/layout/page-shell";
import { SectionCard } from "@/components/shared/section-card";

export default function PrivacyPage() {
  return (
    <PageShell>
      <main className="section-spacing">
        <SectionCard
          title="Política de privacidade"
          description="Resumo das diretrizes de coleta, uso e proteção de dados."
        >
          <div className="legal-stack">
            <section>
              <h3>1. Dados coletados</h3>
              <p>Nome, email e informações de reserva usados para organização e acompanhamento do serviço.</p>
            </section>
            <section>
              <h3>2. Uso das informações</h3>
              <p>Os dados são usados para confirmação visual da reserva e personalização do fluxo.</p>
            </section>
            <section>
              <h3>3. Contato</h3>
              <p>Solicitações relacionadas à privacidade podem ser encaminhadas ao suporte do Rio Locker.</p>
            </section>
          </div>
        </SectionCard>
      </main>
    </PageShell>
  );
}
