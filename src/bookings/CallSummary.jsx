import React from "react";
import { CalendarClock, CalendarDays, Wallet, Sparkles } from "lucide-react";

export function CallSummary({
  state,
  open,
  live,
  early,
  pending,
  upcoming,
  show,
}) {
  return (
    <div>
      {state[0] && !state[0].accepted && (
        <div className="summary">
          <article>
            <CalendarClock size={16} />
            Needs your response<h2>0{pending.length + 2}</h2>
            {pending.length} from fans · 2 from brands
          </article>
          <article>
            <CalendarDays size={16} />
            Upcoming this week<h2>0{upcoming.length + 2}</h2>Next: Today, 4:00
            PM
          </article>
          <article>
            <Wallet size={16} />
            Earned from calls · Oct<h2>₹24,300</h2>+18% vs September
          </article>
        </div>
      )}
      <article className="dark next">
        <div className="row">
          <span>{live ? "Live now" : "Next call"}</span>
          <span>
            {live ? "Started 2 min ago" : early ? "in 2h 15m" : "in 8 min"}
          </span>
        </div>
        <div className="row">
          <b className="initial">K</b>
          <div className="grow">
            <h3>Kabir Singh</h3>Today · 4:00 PM · Video · 30 min
          </div>
        </div>
        <button
          className={"wide " + (live ? "red" : "")}
          disabled={early}
          onClick={() => show(2, "join")}
        >
          {live ? "Join now" : early ? "Opens at 3:50 PM" : "Join call"}
        </button>
        <p>
          {live
            ? "Kabir is waiting for you."
            : early
              ? "You can join 10 minutes before the call."
              : "Check your camera and mic in the lobby before Kabir joins."}
        </p>
      </article>
      <article className="row">
        <Sparkles /> Your AI agent spoke with 2 brands — Zomato and Lenskart
        <button className="plain" onClick={() => open("brands")}>
          View all ›
        </button>
      </article>
    </div>
  );
}
