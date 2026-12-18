import React from "react";
import { pretty, days } from "./schedule";

export function CopyHours({ data, chosen, choose, same, day, matches }) {
  return (
    <>
      <span>
        {data.hours[day].map((s) => s.map(pretty).join(" – ")).join(", ")}
      </span>
      {matches.length > 0 && (
        <div className="note">
          {matches.join(", ")} already have these hours — nothing to copy there.
        </div>
      )}
      {days.map(
        (x, i) =>
          i !== +day && (
            <label key={x}>
              <input
                type="checkbox"
                disabled={same(day, i)}
                checked={same(day, i) || chosen.includes(i)}
                onChange={(e) =>
                  choose(
                    e.target.checked
                      ? [...chosen, i]
                      : chosen.filter((k) => k !== i),
                  )
                }
              />
              {x}
              <span className="right">
                {same(day, i)
                  ? "Same hours"
                  : !data.hours[i].length
                    ? "Turns it on"
                    : ""}
              </span>
            </label>
          ),
      )}
      <span>Replaces the hours on the days you pick.</span>
    </>
  );
}
