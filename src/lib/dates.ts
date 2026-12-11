export function isValidDate(value: string): boolean {
  const pattern = /^\d{4}-\d{2}-\d{2}$/;

  if (!pattern.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return date.toISOString().slice(0, 10) === value;
}

export function getTripDays(
  startDate: string,
  endDate: string
): number {
  if (
    !isValidDate(startDate) ||
    !isValidDate(endDate)
  ) {
    return 0;
  }

  const start = new Date(
    `${startDate}T00:00:00Z`
  ).getTime();

  const end = new Date(
    `${endDate}T00:00:00Z`
  ).getTime();

  if (end < start) {
    return 0;
  }

  const millisecondsPerDay = 86400000;

  return (
    Math.round(
      (end - start) / millisecondsPerDay
    ) + 1
  );
}

export function getToday(): string {
  const now = new Date();

  const year = now.getFullYear();

  const month = String(
    now.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    now.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDate(value: string): string {
  if (!isValidDate(value)) {
    return value;
  }

  const [year, month, day] = value.split("-");

  return `${day}.${month}.${year}`;
}