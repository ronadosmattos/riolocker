"use client";

import { useState } from "react";
import { SectionCard } from "@/components/shared/section-card";
import { AccessCodes } from "@/types/booking";

type AccessCodeCardProps = {
  codes: AccessCodes;
};

export function AccessCodeCard({ codes }: AccessCodeCardProps) {
  const [copiedField, setCopiedField] = useState<"entrance" | "locker" | null>(null);

  const handleCopy = async (value: string, field: "entrance" | "locker") => {
    await navigator.clipboard.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <SectionCard
      title="Códigos de acesso"
      description="Válidos durante a vigência da reserva. Não compartilhe seus códigos."
    >
      <div className="detail-grid">
        <div className="info-tile">
          <span className="tile-label">Porta principal</span>
          <strong className="code-text">{codes.entranceCode}</strong>
          <button type="button" className="copy-code-button" onClick={() => handleCopy(codes.entranceCode, "entrance")}>
            {copiedField === "entrance" ? "Código copiado" : "Copiar código"}
          </button>
        </div>
        <div className="info-tile">
          <span className="tile-label">Armário</span>
          <strong className="code-text">{codes.lockerCode}</strong>
          <button type="button" className="copy-code-button" onClick={() => handleCopy(codes.lockerCode, "locker")}>
            {copiedField === "locker" ? "Código copiado" : "Copiar código"}
          </button>
        </div>
      </div>
    </SectionCard>
  );
}
