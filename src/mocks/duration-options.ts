import { DurationOption } from "@/types/booking";

export const durationOptions: DurationOption[] = [
  {
    id: "3h",
    label: "Ate 3 horas",
    hours: 3,
    priceCents: 3000,
    description: "Ideal para compromissos rapidos, praia ou espera entre hospedagens.",
  },
  {
    id: "6h",
    label: "Ate 6 horas",
    hours: 6,
    priceCents: 4500,
    description: "Boa opcao para passeios mais longos e circulacao leve em Copacabana.",
  },
  {
    id: "12h",
    label: "Ate 12 horas",
    hours: 12,
    priceCents: 6000,
    description: "Pensado para um dia inteiro sem precisar carregar a bagagem.",
  },
  {
    id: "24h",
    label: "Ate 24 horas",
    hours: 24,
    priceCents: 8000,
    description: "Maior janela de uso dentro da proposta inicial do MVP.",
  },
];
