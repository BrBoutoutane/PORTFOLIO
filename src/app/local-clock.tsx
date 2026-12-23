"use client";

import { useEffect, useState } from "react";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Algiers",
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Algiers",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export default function LocalClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const updateTime = () => setNow(new Date());
    updateTime();

    const intervalId = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="hero-clock" role="group" aria-label="Local date and time in Annaba, Algeria">
      <span className="hero-clock-label">ANNABA LOCAL TIME</span>
      <time className="hero-clock-reading" dateTime={now?.toISOString()}>
        <span>{now ? dateFormatter.format(now) : "-- --- ----"}</span>
        <strong>{now ? timeFormatter.format(now) : "--:--"}</strong>
      </time>
    </div>
  );
}