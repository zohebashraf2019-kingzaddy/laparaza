"use client";
import { useEffect, useState } from "react";
import { fill, type Messages } from "@/lib/i18n";
import { isWeekendDay, renoNow, status } from "@/lib/hours";

function useTick() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Shows the weekly hours first, then the live status once the page is running. */
export function OpenStatus({ t, className = "" }: { t: Messages["hours"]; className?: string }) {
  const now = useTick();
  const s = now && status(now);
  if (!s) return <span className={className}>{t.short}</span>;
  const text = s.open
    ? fill(t.openNow, { t: s.until })
    : fill(t.closedNow, { d: s.inDays === 0 ? t.today : s.inDays === 1 ? t.tomorrow : t.days[s.nextDay].toLocaleLowerCase(t.closed === "Closed" ? "en" : "es").replace(/^./, (c) => (t.closed === "Closed" ? c.toUpperCase() : c)), t: s.at });
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className={`size-3 shrink-0 rounded-full ${s.open ? "bg-[#3fae7a]" : "bg-naranja"}`} />{text}
    </span>
  );
}

export function WeekendStatus({ now: nowText, later, className = "" }: { now: string; later: string; className?: string }) {
  const now = useTick();
  if (!now) return null;
  const { day } = renoNow(now);
  const on = isWeekendDay(day) && status(now)?.open;
  if (!on && isWeekendDay(day)) return null;
  return <p className={className}>{on ? nowText : later}</p>;
}
