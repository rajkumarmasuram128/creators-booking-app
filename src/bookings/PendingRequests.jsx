import React from "react";
import { calls, kind, money } from "./calls";
import { Video, Phone, CalendarDays } from "lucide-react";

export function PendingRequests({
  state,
  modal,
  open,
  selected,
  fanPanel,
  conflict,
  pending,
  show,
  actions,
}) {
  return (
    <>
      <div className="end">
        <button className="plain" onClick={() => open("past")}>
          Past calls ›
        </button>
      </div>
      <div className="row wrap">
        <small>NEEDS YOUR RESPONSE　{pending.length}</small>
        <span>Unanswered requests expire after 48h, or 2h before the call</span>
      </div>
      {pending.length === 0 && <article>No pending requests</article>}
      {pending.map((i) => {
        let r = calls[i];
        return (
          <article
            className={
              fanPanel && selected === i ? "request inspecting" : "request"
            }
            key={i}
          >
            <div className="row">
              <div>
                <b className="initial">{r[0][0]}</b>
                <b>{r[0]}</b>　{!i ? <Video /> : <Phone />} {kind(r)}
                <p>　　　 {r[1]}</p>
              </div>
              <div className="amount">
                <b>{money(r)}</b>
                <div className="badge">◷ Respond in {i ? 40 : 22}h</div>
              </div>
            </div>
            <div>
              <CalendarDays /> {r[2]} · {r[3]}
            </div>
            {(conflict ||
              (modal === "details" && pending.includes(selected))) &&
              !i && (
                <div className="collision">
                  ◷ 1 other request for this time · the first one you accept
                  gets the slot
                </div>
              )}
            {(modal === "details" ||
              modal === "decline" ||
              (state[0] && !state[0].accepted)) && (
              <p className="quote">“{r[6]}”</p>
            )}
            <div className="row">
              <button className="plain" onClick={() => show(i, "details")}>
                View details ›
              </button>
              {actions(i)}
            </div>
          </article>
        );
      })}
    </>
  );
}
