import React from "react";
import { Video, CalendarDays, Wallet } from "lucide-react";
import { kind, money } from "./calls";

export function RequestDetails({ selected, pending, c, first, actions }) {
  return (
    <>
      <span>
        {c[1].split(" · ")[0]}
        {pending.includes(selected) && (
          <>
            {" "}
            · Fan since Aug 2026
            <br />
            <span className="fanTag">{c[1].split(" · ")[1]}</span>
          </>
        )}
        {pending.includes(selected) && (
          <span className="badge">◷ Respond in {selected ? 40 : 22}h</span>
        )}
      </span>
      <article>
        <p>
          <Video />
           Call
        </p>
        <b>{kind(c)}</b>
        <p>
          <CalendarDays />
           When
        </p>
        <b>
          {c[2]} · {c[3]} IST
        </b>
        <p>
          <Wallet />
           Payment
        </p>
        <b>{money(c)} paid</b>
        <p>
          Held safely until the call ends. Transferred to Wallet automatically
          if you accept.
        </p>
      </article>
      {c[6] && (
        <div className="note">
          Message from {first}
          <p>“{c[6]}”</p>
        </div>
      )}
      <div className="grow" />
      {pending.includes(selected) && actions(selected)}
    </>
  );
}
