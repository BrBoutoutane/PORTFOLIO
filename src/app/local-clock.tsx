"use client";

import { useEffect, useState } from "react";
import type { Language } from "@/data/locales";

const localeByLanguage: Record<Language, string> = {
  en: "en-GB",
  fr: "fr-FR",
  ar: "ar-DZ",
};

export default function LocalClock({
  language,
  label,
  accessibleLabel,
}: {
  language: Language;
  label: string;
  accessibleLabel: string;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const locale = localeByLanguage[language];
  const dateFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: "Africa/Algiers",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timeFormatter = new Intl.DateTimeFormat(locale, {
    timeZone: "Africa/Algiers",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    updateTime();

    const intervalId = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="hero-clock" role="group" aria-label={accessibleLabel}>
      <span className="hero-clock-label">{label}</span>
      <time className="hero-clock-reading" dateTime={now?.toISOString()}>
        <span>{now ? dateFormatter.format(now) : "-- --- ----"}</span>
        <strong>{now ? timeFormatter.format(now) : "--:--"}</strong>
      </time>
    </div>
  );
}