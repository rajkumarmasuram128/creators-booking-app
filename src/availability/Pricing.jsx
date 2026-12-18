import React from "react";

export function Pricing({ data, edit }) {
  return (
    <article className="pricing">
      <h3>Call pricing</h3>
      {["Video · 30 min", "Voice · 15 min"].map((x, i) => (
        <label className="row rule" key={x}>
          {x} ₹
          <input
            type="number"
            min="0"
            value={data.prices[i]}
            onChange={(e) =>
              edit((d) => (d.prices[i] = Math.max(0, +e.target.value)))
            }
          />
        </label>
      ))}
    </article>
  );
}
