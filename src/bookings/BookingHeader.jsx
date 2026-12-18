import React from "react";
import { CalendarDays, Video, TrendingUp } from "lucide-react";

export function BookingHeader({ setup, phase, open, fanPanel }) {
  return (
    <>
      <header className="row wrap">
        <div>
          <h1>Bookings</h1>
          <p>
            Manage 1:1 call requests from fans and brands, and your upcoming
            calls.
          </p>
        </div>
        <button onClick={setup}>
          <CalendarDays />
          Manage availability & Pricing
        </button>
      </header>
      {fanPanel ? (
        <div className="fanTabs">
          <button onClick={() => open("brands")}>Brands</button>
          <button className="dark" onClick={() => open("")}>
            Fans
          </button>
        </div>
      ) : (
        phase !== "waiting" && (
          <div className="stats">
            {["live streams", "video calls", "audio calls", "bookings"].map(
              (x) => (
                <article key={x}>
                  <div className="note">
                    <Video /> Total {x}
                    <h2>1,000</h2>
                  </div>
                  <p>
                    <span className="green">
                      <TrendingUp /> +12
                    </span>{" "}
                    from last week
                  </p>
                </article>
              ),
            )}
          </div>
        )
      )}
    </>
  );
}
