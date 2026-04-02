type StepIndicatorProps = {
  currentStep: number;
  steps: string[];
};

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="step-indicator-grid">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;

        return (
          <div
            key={step}
            className="step-indicator-item"
            data-active={isActive}
            data-done={isDone}
          >
            <div className="grid-stack" style={{ gap: 6 }}>
              <strong className="step-indicator-count">{index + 1}</strong>
              <span className="muted-text step-indicator-label">{step}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
