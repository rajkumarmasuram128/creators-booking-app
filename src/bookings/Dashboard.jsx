import React, { useState } from "react";
import { calls, money } from "./calls";
import { BookingHeader } from "./BookingHeader";
import { PendingRequests } from "./PendingRequests";
import { UpcomingCalls } from "./UpcomingCalls";
import { CallSummary } from "./CallSummary";
import { BookingDialog } from "./BookingDialog";

export function Dashboard({ setup, notify, account }) {
  const key = "decisions:" + account;
  const [phase, changePhase] = useState(location.hash.slice(1));
  React.useEffect(() => {
    const update = () => changePhase(location.hash.slice(1));
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const [refund, setRefund] = useState(null);
  React.useEffect(() => {
    if (refund === null) return;
    const timer = setTimeout(() => setRefund(null), 6000);
    return () => clearTimeout(timer);
  }, [refund]);
  const [state, set] = useState(JSON.parse(localStorage[key] || "{}")),
    [modal, open] = useState(""),
    [selected, pick] = useState(0);
  const fanPanel = modal === "details" && selected < 2 && !state[selected];
  const live = phase === "live",
    conflict = phase === "conflict" || phase === "waiting",
    early =
      !live &&
      (conflict || modal === "decline" || state[0]?.accepted === false);
  function undoDecline() {
    const updated = { ...state };
    delete updated[refund];
    localStorage[key] = JSON.stringify(updated);
    set(updated);
    setRefund(null);
  }
  const pending = [0, 1].filter((i) => !state[i]),
    upcoming = [2, 3, 4, ...[0, 1].filter((i) => state[i]?.accepted)];
  const c = calls[selected],
    first = c[0].split(" ")[0];
  function show(i, m) {
    pick(i);
    open(m);
  }
  function decide(i, accepted, details) {
    let updated = {
      ...state,
      [i]: accepted ? { accepted } : { accepted, ...details },
    };
    set(updated);
    localStorage[key] = JSON.stringify(updated);
    open("");
    setRefund(accepted ? null : i);
    notify(accepted ? "Request accepted · Added to upcoming calls" : "");
  }
  React.useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape") open("");
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  const actions = (i) => (
    <div className="row">
      <button onClick={() => show(i, "decline")}>Decline</button>
      <button className="dark" onClick={() => decide(i, true)}>
        Accept
      </button>
    </div>
  );
  return (
    <>
      {refund !== null && (
        <div role="status" className="refund">
          ✓ Request declined · {calls[refund][0].split(" ")[0]} is refunded{" "}
          {money(calls[refund])}.<button onClick={undoDecline}>Undo</button>
        </div>
      )}
      <BookingHeader
        setup={setup}
        phase={phase}
        open={open}
        fanPanel={fanPanel}
      />
      <div className="layout dashboard">
        <div>
          <PendingRequests
            state={state}
            modal={modal}
            open={open}
            selected={selected}
            fanPanel={fanPanel}
            conflict={conflict}
            pending={pending}
            show={show}
            actions={actions}
          />
          <UpcomingCalls
            live={live}
            early={early}
            upcoming={upcoming}
            show={show}
          />
        </div>
        <CallSummary
          state={state}
          open={open}
          live={live}
          early={early}
          pending={pending}
          upcoming={upcoming}
          show={show}
        />
      </div>
      {modal && (
        <BookingDialog
          modal={modal}
          open={open}
          selected={selected}
          pending={pending}
          c={c}
          first={first}
          decide={decide}
          actions={actions}
        />
      )}
    </>
  );
}
