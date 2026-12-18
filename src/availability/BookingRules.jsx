import React from "react";
import { X } from "lucide-react";
import { options, defaults } from "./schedule";

export function BookingRules({ data, open, edit }) {
  return (
    <div className="stack">
      <article>
        <h3>Unavailable days</h3>
        <p>
          No one can book you on these days. If your AI agent is on, it still
          takes brand calls.
        </p>
        {data.away.map(([date, name], i) => (
          <div className="row note" key={i}>
            <b>{date}</b>
            <div>
              {name}
              <br />
              Unavailable all day
            </div>
            <button
              className="plain"
              aria-label="Remove dates"
              onClick={() => edit((d) => d.away.splice(i, 1))}
            >
              <X />
            </button>
          </div>
        ))}
        <button className="wide" onClick={() => open("away")}>
          Add unavailable days
        </button>
      </article>
      <article>
        <h3>Booking rules</h3>
        <p>Recommended settings — most creators keep these.</p>
        {options.map(([label, ...opts], i) => (
          <label className="row rule" key={label}>
            {label}
            <select
              value={data.rules[i]}
              onChange={(e) => edit((d) => (d.rules[i] = e.target.value))}
            >
              {opts.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        ))}
        <button
          className="plain"
          onClick={() => edit((d) => (d.rules = defaults.rules))}
        >
          Reset to recommended
        </button>
      </article>
      <article>
        <h3>Barter collaborations</h3>
        <p>
          Whether brands can offer you a product-exchange deal instead of a paid
          one — based on your Instagram follower count.
        </p>
        <b>● Available to you — under 10,000 Instagram followers</b>
        <p>
          AI never takes a barter call, even if your AI agent is on. You’ll
          handle those yourself.
        </p>
      </article>
    </div>
  );
}
