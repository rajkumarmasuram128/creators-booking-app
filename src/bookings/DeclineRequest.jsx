import React from "react";
import { kind, money } from "./calls";

export function DeclineRequest({ open, selected, c, first, decide }) {
  const [reason, choose] = React.useState("I’m not available then");
  const [message, write] = React.useState("");
  const [share, toggle] = React.useState(true);
  return (
    <>
      <span>
        {c[2]} · {c[3]} · {kind(c)} · {money(c)}
      </span>
      <b>Reason</b>
      <div className="row wrap chips">
        {[
          "I’m not available then",
          "Not something I offer",
          "Fully booked this week",
          "Other",
        ].map((x) => (
          <button
            key={x}
            className={x === reason ? "dark" : ""}
            onClick={() => choose(x)}
          >
            {x}
          </button>
        ))}
      </div>
      <label>
        <b>Message for {first}</b> (optional)
        <p>{first} will see this. A short note on why helps.</p>
        <textarea
          maxLength={300}
          placeholder="e.g. “So sorry, I’m travelling that day — would love to chat another time!”"
          value={message}
          onChange={(e) => write(e.target.value)}
        />
        <span className="counter">{message.length} / 300</span>
      </label>
      <label>
        <input
          type="checkbox"
          checked={share}
          onChange={(e) => toggle(e.target.checked)}
        />
        Send my booking link so {first} can pick another time
        <small className="shareHint">
          They’ll see your open times for the next 30 days.
        </small>
      </label>
      <div className="note">
        {first} gets {money(c)} back automatically. The slot opens up for
        others.
      </div>
      <div className="row end">
        <button onClick={() => open("")}>Cancel</button>
        <button
          className="red"
          onClick={() => decide(selected, false, { reason, message, share })}
        >
          Decline request
        </button>
      </div>
    </>
  );
}
