import { SectionCard } from "@/components/shared/section-card";
import { AccessCodes } from "@/types/booking";

type AccessCodeCardProps = {
  codes: AccessCodes;
};

export function AccessCodeCard({ codes }: AccessCodeCardProps) {
  return (
    <SectionCard
      title="Códigos de acesso"
      description="Válidos durante a vigência da reserva. Não compartilhe seus códigos."
    >
      <div className="detail-grid">
        <div className="info-tile">
          <span className="tile-label">Porta principal</span>
          <strong className="code-text">{codes.entranceCode}</strong>
        </div>
        <div className="info-tile">
          <span className="tile-label">Armário</span>
          <strong className="code-text">{codes.lockerCode}</strong>
        </div>
      </div>
    </SectionCard>
  );
}
