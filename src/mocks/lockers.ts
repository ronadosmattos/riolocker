import { Locker } from "@/types/booking";

export const lockers: Locker[] = [
  {
    id: "locker-a-03",
    module: "A",
    number: "03",
    supportedSizes: ["P", "M"],
    isAvailable: true,
  },
  {
    id: "locker-a-08",
    module: "A",
    number: "08",
    supportedSizes: ["M", "G"],
    isAvailable: true,
  },
  {
    id: "locker-b-02",
    module: "B",
    number: "02",
    supportedSizes: ["P"],
    isAvailable: true,
  },
  {
    id: "locker-b-11",
    module: "B",
    number: "11",
    supportedSizes: ["G"],
    isAvailable: true,
  },
];
