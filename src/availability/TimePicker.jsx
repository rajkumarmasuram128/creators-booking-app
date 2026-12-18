import React, { useState } from "react";
import { pretty } from "./schedule";

export function TimePicker({ slot, intervals, index }) {
  const [range, setRange] = useState(slot || ["19:00", "20:00"]);
  const [side, focus] = useState(0);
  const list = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = list.current;
    if (el) {
      const active = el.querySelector("[aria-pressed=true]");
      if (active) el.scrollTop = active.offsetTop - 78;
    }
  }, [side]);
  return (
    <>
      <div className="row timeRange">
        {range.map((time, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={side === i}
            onClick={() => focus(i)}
          >
            {i ? "End" : "Start"} · {pretty(time)}
          </button>
        ))}
      </div>
      <input type="hidden" name="start" value={range[0]} />
      <input type="hidden" name="end" value={range[1]} />
      <div className="times" ref={list}>
        {Array.from({ length: 48 }, (_, i) => {
          let time =
            String(Math.floor(i / 2)).padStart(2, "0") +
            (i % 2 ? ":30" : ":00");
          let busy = intervals.some(
            ([s, t], j) =>
              j !== index &&
              (side ? s < time && time <= t : s <= time && time < t),
          );
          let selected = range[side] === time;
          return (
            <button
              type="button"
              key={time}
              disabled={busy || (!!side && time <= range[0])}
              aria-pressed={selected}
              onClick={() => {
                let next = range.slice();
                next[side] = time;
                setRange(next);
                if (!side) focus(1);
              }}
            >
              {pretty(time)}
              <span>{busy ? "In use" : selected ? "✓" : ""}</span>
            </button>
          );
        })}
      </div>
      <span>Times already in your hours are greyed out.</span>
    </>
  );
}
