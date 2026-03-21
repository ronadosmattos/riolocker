import { supportChannels } from "@/mocks/support";
import { PrimaryButton } from "@/components/shared/primary-button";
import { SectionCard } from "@/components/shared/section-card";

type SupportCtaProps = {
  compact?: boolean;
};

export function SupportCta({ compact = false }: SupportCtaProps) {
  return (
    <section style={{ marginTop: 24 }}>
      <SectionCard
        title="Precisa de ajuda? Fale com o suporte."
        description="Canal principal do MVP: WhatsApp. Email segue como apoio complementar."
      >
        <div className="grid-stack">
          <p style={{ margin: 0, lineHeight: 1.7 }}>
            Se tiver dúvidas sobre localização, funcionamento, acesso ou uso do locker, o
            suporte fica visível nos pontos críticos da jornada para transmitir segurança e
            clareza.
          </p>

          <div className={compact ? "compact-actions" : "step-actions"}>
            {supportChannels.map((channel) => (
              <PrimaryButton
                key={channel.label}
                href={channel.href}
                variant={channel.label === "WhatsApp" ? "primary" : "secondary"}
              >
                Falar via {channel.label}
              </PrimaryButton>
            ))}
          </div>

          {!compact ? (
            <div className="detail-grid">
              {supportChannels.map((channel) => (
                <div key={channel.label} className="info-tile">
                  <span className="tile-label">{channel.label}</span>
                  <span>{channel.helper}</span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </SectionCard>
    </section>
  );
}
