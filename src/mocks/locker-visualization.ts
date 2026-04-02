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
];

const moduleBStatuses: LockerVisualStatus[] = [
  "disponivel",
  "disponivel",
  "locado",
  "disponivel",
  "indisponivel",
  "disponivel",
  "locado",
  "disponivel",
  "locado",
];

export const lockerVisualization: LockerVisualItem[] = [...moduleAStatuses, ...moduleBStatuses].map(
  (status, index) => {
    const lockerModule = index < 12 ? "A" : "B";
    const order = index < 12 ? index + 1 : index - 11;

    return {
      id: `visual-${lockerModule.toLowerCase()}-${String(order).padStart(2, "0")}`,
      module: lockerModule,
      number: String(order).padStart(2, "0"),
      status,
    };
  },
);
