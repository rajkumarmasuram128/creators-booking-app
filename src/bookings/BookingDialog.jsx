import React from "react";
import { X, Video } from "lucide-react";
import { DeclineRequest } from "./DeclineRequest";
import { RequestDetails } from "./RequestDetails";

export function BookingDialog({
  modal,
  open,
  selected,
  pending,
  c,
  first,
  decide,
  actions,
}) {
  return (
    <div className={"veil " + modal + "Veil"} onClick={() => open("")}>
      <section
        role="dialog"
        aria-modal="true"
        className={"stack dialog " + (modal === "details" ? "drawer" : "")}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="row">
          {modal === "details" && <b className="initial">{first[0]}</b>}
          <h2 className="grow">
            {
              {
                decline: "Decline " + first + "’s request?",
                details: c[0],
                past: "Past calls",
                join: "Join call with Kabir Singh",
                brands: "Brand calls",
              }[modal]
            }
          </h2>
          <button aria-label="Close" className="plain" onClick={() => open("")}>
            <X />
          </button>
        </div>
        {modal === "decline" ? (
          <DeclineRequest
            open={open}
            selected={selected}
            c={c}
            first={first}
            decide={decide}
          />
        ) : modal === "details" ? (
          <RequestDetails
            selected={selected}
            pending={pending}
            c={c}
            first={first}
            actions={actions}
          />
        ) : modal === "past" ? (
          <p>No past calls yet.</p>
        ) : modal === "brands" ? (
          <>
            <article>Zomato</article>
            <article>Lenskart</article>
          </>
        ) : (
          <>
            <article className="dark center">
              <Video /> Camera off
            </article>
            <p>Demo lobby · No live connection</p>
            <button onClick={() => open("")}>Leave lobby</button>
          </>
        )}
      </section>
    </div>
  );
}
