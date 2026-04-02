import { SectionCard } from "@/components/shared/section-card";
import { lockerVisualization } from "@/mocks/locker-visualization";

const statusLabels = {
  disponivel: "Disponível",
  locado: "Locado",
  indisponivel: "Indisponível",
};

export function LockerMap() {
  const availableCount = lockerVisualization.filter((locker) => locker.status === "disponivel").length;
  const rentedCount = lockerVisualization.filter((locker) => locker.status === "locado").length;
  const unavailableCount = lockerVisualization.filter(
    (locker) => locker.status === "indisponivel",
  ).length;

  return (
    <SectionCard
      title="Armários disponíveis"
      description="Visão da unidade atual com 20 espaços: 18 para bolsas, mochilas e malas de cabine, além de 2 lockers GG."
    >
      <div className="grid-stack">
        <div className="detail-grid">
          <div className="info-tile">
            <span className="tile-label">Disponíveis</span>
            <strong>{availableCount}</strong>
          </div>
          <div className="info-tile">
            <span className="tile-label">Locados</span>
            <strong>{rentedCount}</strong>
          </div>
          <div className="info-tile">
            <span className="tile-label">Indisponíveis</span>
            <strong>{unavailableCount}</strong>
          </div>
        </div>

        <div className="legend-row">
          {Object.entries(statusLabels).map(([status, label]) => (
            <div key={status} className="legend-item">
              <span className={`legend-dot legend-${status}`} />
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="modules-grid">
          {(["A", "B"] as const).map((module) => (
            <div key={module} className="module-card">
              <div className="module-head">
                <strong>Módulo {module}</strong>
                <span>{module === "A" ? "12 espaços" : "8 espaços"}</span>
              </div>
              <div className="lockers-grid">
                {lockerVisualization
                  .filter((locker) => locker.module === module)
                  .map((locker) => (
                    <div
                      key={locker.id}
                      className={`locker-box locker-${locker.status}`}
                      title={`Armário ${locker.number} · ${statusLabels[locker.status]}`}
                    >
                      {locker.number}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
