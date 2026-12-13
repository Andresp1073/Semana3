const dateFormatter = new Intl.DateTimeFormat("es-CO", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("es-CO", {
  day: "numeric",
  month: "short",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "medium",
  timeStyle: "short",
});

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function toDateInputValue(date = new Date()): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseDateInput(value: string): Date {
  return new Date(`${value}T12:00:00`);
}

export function isValidDateInput(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = parseDateInput(value);
  return !Number.isNaN(date.getTime()) && toDateInputValue(date) === value;
}

export function isValidDateTime(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}

export function isFutureDate(value: string): boolean {
  return isValidDateInput(value) && value > toDateInputValue();
}

export function startOfWeek(date = new Date()): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - offset);
  return start;
}

export function getWeekKey(date = new Date()): string {
  return toDateInputValue(startOfWeek(date));
}

export function isValidWeekKey(value: string): boolean {
  if (!isValidDateInput(value)) {
    return false;
  }

  return toDateInputValue(startOfWeek(parseDateInput(value))) === value;
}

export function isDateInCurrentWeek(value: string): boolean {
  if (!isValidDateInput(value)) {
    return false;
  }

  const date = parseDateInput(value);
  const start = startOfWeek();
  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return date >= start && date < end;
}

export function formatDateLabel(value: string): string {
  return dateFormatter.format(parseDateInput(value));
}

export function formatDateTimeLabel(value: string): string {
  return dateTimeFormatter.format(new Date(value));
}

export function formatWeekRange(weekKey = getWeekKey()): string {
  const start = isValidWeekKey(weekKey) ? parseDateInput(weekKey) : startOfWeek();
  const end = new Date(start);
  end.setDate(start.getDate() + 6);

  return `${shortDateFormatter.format(start)} – ${shortDateFormatter.format(end)}`;
}
