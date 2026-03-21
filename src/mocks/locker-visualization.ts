export type LockerVisualStatus = "disponivel" | "locado" | "indisponivel";

export type LockerVisualItem = {
  id: string;
  module: "A" | "B";
  number: string;
  status: LockerVisualStatus;
};

const moduleAStatuses: LockerVisualStatus[] = [
  "disponivel",
  "locado",
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "indisponivel",
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "disponivel",
];

const moduleBStatuses: LockerVisualStatus[] = [
  "locado",
  "disponivel",
  "disponivel",
  "indisponivel",
  "locado",
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "indisponivel",
  "disponivel",
  "disponivel",
];

export const lockerVisualization: LockerVisualItem[] = [...moduleAStatuses, ...moduleBStatuses].map(
  (status, index) => {
    const module = index < 15 ? "A" : "B";
    const order = index < 15 ? index + 1 : index - 14;

    return {
      id: `visual-${module.toLowerCase()}-${String(order).padStart(2, "0")}`,
      module,
      number: String(order).padStart(2, "0"),
      status,
    };
  },
);
