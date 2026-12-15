import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

/** Current hour and minute in Mumbai, whatever the visitor's own time zone. */
function mumbaiNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get("hour") + get("minute") / 60;
}

const fmt = (h: number) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);

export type OpenStatus = { open: boolean; label: string; detail: string };

export function getStatus(now = mumbaiNow()): OpenStatus {
  const { open, close } = SITE.hours;
  if (now >= open && now < close) {
    const left = close - now;
    return {
      open: true,
      label: "Open now",
      detail: left <= 1 ? `Closing soon, at ${fmt(close)}` : `Until ${fmt(close)} tonight`,
    };
  }
  return { open: false, label: "Closed right now", detail: `Opens at ${fmt(open)}${now >= close ? " tomorrow" : ""}` };
}

/** Re-checks every minute. */
export function useOpenStatus() {
  const [status, setStatus] = useState(getStatus);
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}
