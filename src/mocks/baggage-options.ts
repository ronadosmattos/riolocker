import { BaggageOption } from "@/types/booking";

export const baggageOptions: BaggageOption[] = [
  {
    size: "P",
    label: "Bolsa ou mochila pequena",
    description: "Para itens pessoais e volumes compactos do dia a dia.",
    lockerLabel: "Locker ESP",
    dimensions: "287 x 390 x 575 mm",
    capacityLabel: "18 espaços compatíveis",
  },
  {
    size: "M",
    label: "Mochila grande ou mala de cabine",
    description: "Ideal para mochilas grandes e malas de bordo.",
    lockerLabel: "Lockers ESP e G",
    dimensions: "287 x 390 x 575 mm",
    capacityLabel: "18 espaços compatíveis",
  },
  {
    size: "G",
    label: "Mala média ou grande compatível",
    description: "Para malas maiores compatíveis com o locker de maior volume.",
    lockerLabel: "Locker GG",
    dimensions: "924 x 390 x 575 mm",
    capacityLabel: "2 espaços compatíveis",
  },
];
