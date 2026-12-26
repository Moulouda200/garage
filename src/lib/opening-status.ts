import type { DaySchedule, GarageConfig, WeekDay } from "@/config/garage.config";

export type OpeningStatus = {
  isOpen: boolean;
  label: "Ouvert" | "Fermé";
  detail: string;
};

const DAY_INDEX_TO_KEY: WeekDay[] = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
];

export function getParisNow(): { day: WeekDay; minutes: number } {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const weekdayShort = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const map: Record<string, WeekDay> = {
    Sun: "sunday",
    Mon: "monday",
    Tue: "tuesday",
    Wed: "wednesday",
    Thu: "thursday",
    Fri: "friday",
    Sat: "saturday",
  };

  return { day: map[weekdayShort] ?? "monday", minutes: hour * 60 + minute };
}

function toMinutes(hhmm: string | null): number | null {
  if (!hhmm) return null;
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export function isScheduleOpenAt(
  schedule: DaySchedule,
  minutes: number,
): boolean {
  if (!schedule.open) return false;
  const slots: Array<[number | null, number | null]> = [
    [toMinutes(schedule.morningOpen), toMinutes(schedule.morningClose)],
    [toMinutes(schedule.afternoonOpen), toMinutes(schedule.afternoonClose)],
  ];
  return slots.some(
    ([start, end]) =>
      start !== null && end !== null && minutes >= start && minutes < end,
  );
}

export function getOpeningStatus(config: GarageConfig): OpeningStatus {
  const { day, minutes } = getParisNow();
  const schedule = config.schedule[day];
  const open = isScheduleOpenAt(schedule, minutes);

  if (open) {
    return { isOpen: true, label: "Ouvert", detail: "Actuellement ouvert" };
  }

  for (let offset = 0; offset < 7; offset++) {
    const idx = (new Date().getDay() + offset) % 7;
    const key = DAY_INDEX_TO_KEY[idx];
    const s = config.schedule[key];
    if (!s.open) continue;

    const candidates: Array<{ label: string; value: number }> = [];
    const mo = toMinutes(s.morningOpen);
    const ao = toMinutes(s.afternoonOpen);
    if (mo !== null) candidates.push({ label: s.morningOpen!, value: mo });
    if (ao !== null) candidates.push({ label: s.afternoonOpen!, value: ao });

    const next = candidates
      .filter((c) => offset > 0 || c.value > minutes)
      .sort((a, b) => a.value - b.value)[0];

    if (!next) continue;

    if (offset === 0) {
      return { isOpen: false, label: "Fermé", detail: `Ouvre à ${next.label}` };
    }
    const dayLabels: Record<WeekDay, string> = {
      monday: "lundi",
      tuesday: "mardi",
      wednesday: "mercredi",
      thursday: "jeudi",
      friday: "vendredi",
      saturday: "samedi",
      sunday: "dimanche",
    };
    return {
      isOpen: false,
      label: "Fermé",
      detail: `Ouvre ${dayLabels[key]} à ${next.label}`,
    };
  }

  return { isOpen: false, label: "Fermé", detail: "Consultez nos horaires" };
}