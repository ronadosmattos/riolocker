import { Locker } from "@/types/booking";

const mediumCapacityLockers: Locker[] = Array.from({ length: 18 }, (_, index) => ({
  id: `locker-a-${String(index + 1).padStart(2, "0")}`,
  module: index < 12 ? "A" : "B",
  number: String(index + 1).padStart(2, "0"),
  lockerType: index < 12 ? "ESP" : "G",
  supportedSizes: ["P", "M"],
  isAvailable: ![2, 6, 11, 15].includes(index + 1),
}));

const largeCapacityLockers: Locker[] = Array.from({ length: 2 }, (_, index) => ({
  id: `locker-g-${String(index + 19).padStart(2, "0")}`,
  module: "B",
  number: String(index + 19).padStart(2, "0"),
  lockerType: "GG",
  supportedSizes: ["G"],
  isAvailable: index === 0,
}));

export const lockers: Locker[] = [...mediumCapacityLockers, ...largeCapacityLockers];
