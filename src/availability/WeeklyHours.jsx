import React from "react";
import { days, pretty } from "./schedule";
import { Plus, Shield } from "lucide-react";

export function WeeklyHours({ data, choose, same, pop, edit }) {
  return (
    <article className="hours">
      <h3>Weekly hours</h3>
      <p>
        Set when you’re free. Fans and brands book from these hours — you
        approve every request. Brand calls follow your AI agent’s hours while
        it’s on.
      </p>
      {days.map((x, i) => (
        <div className="day" key={x}>
          <label>
            <input
              type="checkbox"
              checked={!!data.hours[i].length}
              onChange={(e) =>
                edit(
                  (d) =>
                    (d.hours[i] = e.target.checked ? [["10:00", "18:00"]] : []),
                )
              }
            />
            {x}
          </label>
          <div className="row wrap">
            {data.hours[i].length ? (
              <>
                {data.hours[i].map(([s, t], j) => (
                  <button
                    key={s}
                    onClick={(e) => pop(e, "time:" + i + ":" + j)}
                  >
                    {pretty(s).split(" ")[1] === pretty(t).split(" ")[1]
                      ? pretty(s).split(" ")[0]
                      : pretty(s)}{" "}
                    – {pretty(t)}
                  </button>
                ))}
                <button
                  aria-label={"Add hours " + x}
                  onClick={(e) =>
                    pop(e, "time:" + i + ":" + data.hours[i].length)
                  }
                >
                  <Plus />
                </button>
              </>
            ) : (
              <span>Unavailable</span>
            )}
          </div>
          <button
            className="plain"
            disabled={!data.hours[i].length}
            onClick={(e) => {
              choose(
                days
                  .map((_, k) => k)
                  .filter((k) => k < 5 && !same(i, k) && data.hours[k].length),
              );
              pop(e, "copy:" + i);
            }}
          >
            Copy
          </button>
        </div>
      ))}
      <div className="note">
        <Shield /> Changes to your hours only apply to new bookings — calls
        already booked won’t change. Every request needs your approval, and
        unanswered requests expire after 48h or 2h before the call.
      </div>
    </article>
  );
}
