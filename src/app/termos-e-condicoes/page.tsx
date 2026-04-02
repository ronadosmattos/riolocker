import { PageShell } from "@/components/layout/page-shell";
import { SectionCard } from "@/components/shared/section-card";

export default function TermsPage() {
  return (
    <PageShell>
      <main className="section-spacing">
        <SectionCard
          title="Termos e condições"
          description="Informações essenciais sobre uso, acesso e funcionamento do serviço."
        >
          <div className="legal-stack">
            <section>
              <h3>1. Uso do serviço</h3>
              <p>O locker é de uso temporário, individual e condicionado à reserva online.</p>
            </section>
            <section>
              <h3>2. Itens proibidos</h3>
              <p>Não armazenar itens ilícitos, inflamáveis, explosivos, joias ou dinheiro em espécie.</p>
            </section>
            <section>
              <h3>3. Horário operacional</h3>
              <p>O acesso presencial funciona de segunda a sábado, das 8h às 19h.</p>
            </section>
          </div>
        </SectionCard>
      </main>
    </PageShell>
  );
}
