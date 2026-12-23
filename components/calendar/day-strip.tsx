import { formatHour } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CalendarEvent } from "@/types";

const DAY_START = 8;
const DAY_END = 18;
const HOURS = Array.from({ length: DAY_END - DAY_START + 1 }, (_, index) => DAY_START + index);

const toPercent = (hour: number) => ((hour - DAY_START) / (DAY_END - DAY_START)) * 100;

function eventState(event: CalendarEvent, now: number) {
  if (event.end <= now) return "done";
  return event.start <= now ? "current" : "upcoming";
}

/** The working day on one line, with a marker for the current time. */
export function DayStrip({ events, now }: { events: CalendarEvent[]; now: number }) {
  const sorted = [...events].sort((a, b) => a.start - b.start);
  return (
    <section aria-labelledby="day-strip-title">
      <h2 id="day-strip-title" className="text-base font-semibold">
        Today&apos;s schedule
      </h2>

      <ol className="mt-3 divide-y border-y md:hidden">
        {sorted.map((event) => (
          <li
            key={event.id}
            className={cn(
              "flex gap-4 py-2.5 text-sm",
              eventState(event, now) === "done" && "text-muted-foreground",
            )}
          >
            <span className="w-18 shrink-0 tabular-nums">{formatHour(event.start)}</span>
            <span>
              <span className="font-medium">{event.title}</span>
              <span className="block text-muted-foreground">
                {eventState(event, now) === "current" ? "Happening now, " : ""}
                {event.location}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="relative mt-3 hidden h-26 md:block">
        <div aria-hidden className="absolute inset-x-0 top-0 h-5 text-xs text-muted-foreground">
          {HOURS.slice(0, -1).map((hour) => (
            <span
              key={hour}
              className="absolute tabular-nums"
              style={{ left: `${toPercent(hour)}%` }}
            >
              {hour % 12 || 12} {hour < 12 ? "AM" : "PM"}
            </span>
          ))}
        </div>
        <div aria-hidden className="absolute inset-x-0 top-6 h-7 rounded-md bg-muted">
          {HOURS.slice(1, -1).map((hour) => (
            <span
              key={hour}
              className="absolute inset-y-0 w-px bg-border"
              style={{ left: `${toPercent(hour)}%` }}
            />
          ))}
        </div>
        <ol>
          {sorted.map((event, index) => {
            const state = eventState(event, now);
            const labelEnd = sorted[index + 1]?.start ?? DAY_END;
            return (
              <li key={event.id}>
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-6 h-7 rounded-sm",
                    state === "done" && "bg-primary/35",
                    state === "current" && "bg-primary",
                    state === "upcoming" && "bg-primary/75",
                  )}
                  style={{
                    left: `${toPercent(event.start)}%`,
                    width: `${toPercent(event.end) - toPercent(event.start)}%`,
                  }}
                />
                <span
                  className={cn(
                    "absolute top-15 pr-3 text-sm leading-snug",
                    state === "done" && "text-muted-foreground",
                  )}
                  style={{
                    left: `${toPercent(event.start)}%`,
                    width: `${toPercent(labelEnd) - toPercent(event.start)}%`,
                  }}
                >
                  <span className="block font-medium">{event.title}</span>
                  <span className="block text-xs text-muted-foreground">
                    <span className="sr-only">{formatHour(event.start)}, </span>
                    {event.location}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
        <span
          className="absolute top-5 h-9 w-0.5 bg-foreground"
          style={{ left: `${toPercent(now)}%` }}
        >
          <span className="sr-only">The time is {formatHour(now)}</span>
        </span>
      </div>
    </section>
  );
}
