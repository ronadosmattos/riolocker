import { BaggageOption, BaggageSize } from "@/types/booking";

type BaggageSelectorProps = {
  options: BaggageOption[];
  selectedSize: BaggageSize | null;
  onSelect: (size: BaggageSize) => void;
};

export function BaggageSelector({
  options,
  selectedSize,
  onSelect,
}: BaggageSelectorProps) {
  return (
    <div className="selection-grid">
      {options.map((option) => (
        <button
          key={option.size}
          type="button"
          className="selection-button"
          data-active={option.size === selectedSize}
          onClick={() => onSelect(option.size)}
        >
          <div className="selection-title">
            <span>{option.label}</span>
            <span>{option.lockerLabel}</span>
          </div>
          <p className="selection-description">{option.description}</p>
          <div className="selection-meta">
            <span>{option.dimensions}</span>
            <span>{option.capacityLabel}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
