import React, { useState } from "react";
import { dayMs, days, shortDate } from "./schedule";

export function Calendar({ away }) {
  const [month, move] = useState(9),
    [start, pick] = useState(0),
    [end, finish] = useState(0);
  const first = Date.UTC(2026, month, 1),
    count = new Date(Date.UTC(2026, month + 1, 0)).getUTCDate();
  const blocked = (t) =>
    t < Date.UTC(2026, 9, 12) ||
    away.some(([label, , s, e]) =>
      s
        ? t >= s && t <= e
        : label === "Oct 15–18" &&
          t >= Date.UTC(2026, 9, 15) &&
          t <= Date.UTC(2026, 9, 18),
    );
  const last = end || start;
  const overlap = [
    ["Ananya Rao", 21, "6:00 PM"],
    ["Mamaearth", 22, "2:00 PM"],
  ].filter(
    ([, d]) => Date.UTC(2026, 9, d) >= start && Date.UTC(2026, 9, d) <= last,
  );
  function select(t) {
    if (!start || end || t < start) {
      pick(t);
      finish(0);
    } else {
      for (let d = start; d < t; d += dayMs)
        if (blocked(d)) {
          pick(t);
          return;
        }
      finish(t);
    }
  }
  return (
    <>
      <p>
        Pick the days you’re not available. No one can book you on these days.
      </p>
      <article>
        <div className="row">
          <button
            type="button"
            className="plain"
            disabled={month === 9}
            onClick={() => move(month - 1)}
          >
            ‹
          </button>
          <b>
            {new Date(first).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </b>
          <button
            type="button"
            className="plain"
            onClick={() => move(month + 1)}
          >
            ›
          </button>
        </div>
        <div className="calendar">
          {days.map((d) => (
            <span key={d}>{d.slice(0, 2)}</span>
          ))}
          {Array.from({ length: count }, (_, i) => {
            let t = first + i * dayMs;
            return (
              <button
                key={t}
                type="button"
                style={{
                  gridColumn: i
                    ? undefined
                    : ((new Date(t).getUTCDay() + 6) % 7) + 1,
                }}
                disabled={blocked(t)}
                className={
                  t === start || t === end
                    ? "dark"
                    : t > start && t < last
                      ? "range"
                      : ""
                }
                onClick={() => select(t)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        {month === 9 && away.some((x) => x[0] === "Oct 15–18") && (
          <span>Oct 15–18 is already unavailable (Travelling)</span>
        )}
      </article>
      <input type="hidden" name="from" value={start} />
      <input type="hidden" name="to" value={last} />
      {start > 0 && (
        <div className="note">
          {shortDate(start)} – {shortDate(last)} · {(last - start) / dayMs + 1}{" "}
          days unavailable
        </div>
      )}
      <label>
        Note for yourself (optional)
        <input name="reason" placeholder="Goa shoot" />
      </label>
      {overlap.length > 0 && (
        <div className="conflicts">
          <b>
            ⚠ {overlap.length} booked{" "}
            {overlap.length === 1 ? "call falls" : "calls fall"} on these days
          </b>
          {overlap.map(([name, d, time]) => (
            <p key={name}>
              <b>{name}</b>　Oct {d} · {time} · Video
            </p>
          ))}
          These calls stay booked. If you can’t make one, cancel it from
          Upcoming — they’ll get your booking link to pick another time.
        </div>
      )}
    </>
  );
}
