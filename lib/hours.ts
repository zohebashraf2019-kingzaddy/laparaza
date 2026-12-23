import { business } from "@/data/business";

/** Current weekday and minutes past midnight in Reno, wherever the visitor is. */
export function renoNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: business.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return {
    day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")),
    minutes: +get("hour") * 60 + +get("minute"),
  };
}

export const clock = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;

export function status(date?: Date) {
  const { day, minutes } = renoNow(date);
  const today = business.hours[day];
  if (today && minutes >= today[0] * 60 && minutes < today[1] * 60)
    return { open: true as const, until: clock(today[1]), day };
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const h = business.hours[d];
    if (h && (i > 0 || minutes < h[0] * 60)) return { open: false as const, inDays: i, nextDay: d, at: clock(h[0]), day };
  }
  return null;
}

export const isWeekendDay = (d: number) => d === 5 || d === 6 || d === 0;
