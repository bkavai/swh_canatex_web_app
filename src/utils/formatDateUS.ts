// utils/formatDateUS.ts
export function formatDateUS(dateInput: string | Date): string {
  const date = new Date(dateInput);

  // Check for invalid date
  if (isNaN(date.getTime())) return "";

  const options: Intl.DateTimeFormatOptions = {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  };

  return date.toLocaleString("en-US", options);
}
