import React from "react";
import { calls, kind, money } from "./calls";
import { Video, Phone, MoreHorizontal } from "lucide-react";

export function UpcomingCalls({ live, early, upcoming, show }) {
  return (
    <>
      <small>UPCOMING　{upcoming.length}</small>
      <article className="upcoming">
        {upcoming.map((i) => {
          let r = calls[i];
          return (
            <div key={i} className="row">
              <div className={"date " + (i === 2 ? "dark" : "")}>
                {r[2].split(",")[0].toUpperCase()}
                <h3>{r[2].split(" ").pop()}</h3>
              </div>
              <b className="initial">{r[0][0]}</b>
              <div className="grow">
                <b>{r[0]}</b>
                <p>
                  {r[4] === "Video" ? <Video /> : <Phone />} {r[3]} · {kind(r)}{" "}
                  · {money(r)}
                </p>
              </div>
              {i === 2 ? (
                <>
                  <span
                    className={
                      "badge " + (live ? "live" : early ? "waiting" : "green")
                    }
                  >
                    {live
                      ? "● Live"
                      : early
                        ? "◷ Starts in 2h 15m"
                        : "◷ Starts in 8 min"}
                  </span>
                  {!early && (
                    <button
                      className={live ? "red" : "dark"}
                      onClick={() => show(i, "join")}
                    >
                      <Video />
                      {live ? "Join now" : "Join"}
                    </button>
                  )}
                </>
              ) : (
                <button onClick={() => show(i, "details")}>Details</button>
              )}
              <button
                className="plain"
                aria-label={"More about " + r[0]}
                onClick={() => show(i, "details")}
              >
                <MoreHorizontal />
              </button>
            </div>
          );
        })}
      </article>
    </>
  );
}
