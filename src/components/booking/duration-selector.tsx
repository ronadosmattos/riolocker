import { DurationOption } from "@/types/booking";
import { formatCurrency } from "@/lib/formatters";

type DurationSelectorProps = {
  options: DurationOption[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  unavailableIds?: string[];
  onUnavailableSelect?: () => void;
};

export function DurationSelector({
  options,
  selectedId,
  onSelect,
  unavailableIds = [],
  onUnavailableSelect,
}: DurationSelectorProps) {
  return (
    <div className="selection-grid">
      {options.map((option) => {
        const isUnavailable = unavailableIds.includes(option.id);

        return (
          <button
            key={option.id}
            type="button"
            className="selection-button"
            data-active={option.id === selectedId}
            data-disabled={isUnavailable}
            onClick={() => {
              onSelect(option.id);

              if (isUnavailable) {
                onUnavailableSelect?.();
              }
            }}
          >
            <div className="selection-title">
              <span>{option.label}</span>
              <span>{formatCurrency(option.priceCents)}</span>
            </div>
            <p className="selection-description">{option.description}</p>
            {isUnavailable ? (
              <span className="availability-tag">Próximo horário disponível</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
