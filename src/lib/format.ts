const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** First Accept-Language tag the runtime can format, otherwise English. */
export function resolveLocale(header: string | null): string {
  if (!header) return "en";

  for (const part of header.split(",")) {
    const tag = part.split(";")[0]?.trim();
    if (!tag || tag === "*") continue;
    try {
      if (Intl.DateTimeFormat.supportedLocalesOf(tag).length > 0) return tag;
    } catch {}
  }

  return "en";
}

/** Formats a calendar date in the visitor's locale without shifting its day. */
export function formatDay(iso: string, locale: string, withYear: boolean): string {
  if (!DAY.test(iso)) return iso;

  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;

  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
    ...(withYear ? { year: "numeric" as const } : {}),
  }).format(date);
}

/**
 * How many IST calendar days away a stop's start is. Dates are absolute; this is
 * the only place the page rounds, and calendar days are what people count.
 */
export function untilLabel(iso: string, now = new Date()): string {
  const start = Date.parse(`${iso}T00:00:00Z`);
  const today = Date.parse(`${istDay(now)}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(today)) return "";

  const days = Math.round((start - today) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  return `in ${days} days`;
}

function istDay(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
