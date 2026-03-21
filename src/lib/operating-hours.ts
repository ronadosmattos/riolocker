import { DurationOption } from "@/types/booking";

const OPEN_HOUR = 8;
const CLOSE_HOUR = 19;

function isBusinessDay(date: Date) {
  const day = date.getDay();
  return day >= 1 && day <= 6;
}

export function isRioLockerOpen(now = new Date()) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  return isBusinessDay(now) && minutes >= OPEN_HOUR * 60 && minutes < CLOSE_HOUR * 60;
}

export function getNextOpeningDate(now = new Date()) {
  const next = new Date(now);
  next.setSeconds(0, 0);

  if (isBusinessDay(next) && next.getHours() < OPEN_HOUR) {
    next.setHours(OPEN_HOUR, 0, 0, 0);
    return next;
  }

  next.setDate(next.getDate() + 1);
  next.setHours(OPEN_HOUR, 0, 0, 0);

  while (!isBusinessDay(next)) {
    next.setDate(next.getDate() + 1);
  }

  return next;
}

export function canStartImmediately(durationHours: number, now = new Date()) {
  if (!isRioLockerOpen(now)) {
    return false;
  }

  const closingDate = new Date(now);
  closingDate.setHours(CLOSE_HOUR, 0, 0, 0);
  const projectedEnd = new Date(now.getTime() + durationHours * 60 * 60 * 1000);

  return projectedEnd.getTime() <= closingDate.getTime();
}

export function getImmediateAvailableDurationIds(options: DurationOption[], now = new Date()) {
  return options
    .filter((option) => canStartImmediately(option.hours, now))
    .map((option) => option.id);
}

export function getReservationStartDate(durationHours: number, now = new Date()) {
  return canStartImmediately(durationHours, now) ? now : getNextOpeningDate(now);
}

export function getReservationCopy(now = new Date()) {
  if (!isRioLockerOpen(now)) {
    return "Reserva online disponível 24h. Como a galeria está fechada, o acesso presencial começa no próximo dia útil às 8h.";
  }

  return "Você pode reservar online a qualquer hora. Modalidades fora da janela de início imediato seguem disponíveis para o próximo horário de funcionamento.";
}
