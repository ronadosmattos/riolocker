type StepIndicatorProps = {
  currentStep: number;
  steps: string[];
};

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        gap: 10,
      }}
    >
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;

        return (
          <div
            key={step}
            style={{
              padding: 12,
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--color-border)",
              background: isActive
                ? "rgba(253, 120, 1, 0.12)"
                : isDone
                  ? "rgba(20, 49, 77, 0.08)"
                  : "rgba(255, 255, 255, 0.86)",
            }}
          >
            <div className="grid-stack" style={{ gap: 6 }}>
              <strong style={{ fontSize: "0.92rem" }}>Etapa {index + 1}</strong>
              <span className="muted-text" style={{ fontSize: "0.92rem", lineHeight: 1.4 }}>
                {step}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
