import React, { useState } from "react";
import { X, Video } from "lucide-react";

export function HomeNotice({ route }) {
  const [visible, set] = useState(true),
    [lobby, join] = useState(false);
  const live = location.hash === "#live";
  const timer = React.useRef();
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <>
      {visible && (
        <article className="notice">
          <div className="row">
            <b className="initial">K</b>
            <div className="grow">
              <small className={live ? "live" : ""}>
                {live ? "● LIVE NOW" : "STARTS IN 10 MIN"}
              </small>
              <h3>
                {live
                  ? "Kabir is waiting — your call has started"
                  : "Your call with Kabir is coming up"}
              </h3>
              Kabir Singh · Video · 30 min
            </div>
            <button
              className="plain"
              aria-label="Dismiss notification"
              onClick={() => set(false)}
            >
              <X />
            </button>
          </div>
          <div className="row">
            <button
              onClick={() => {
                set(false);
                if (!live) timer.current = setTimeout(() => set(true), 300000);
              }}
            >
              {live ? "Dismiss" : "Remind me in 5 min"}
            </button>
            <button
              className={live ? "red" : "dark"}
              onClick={() => join(true)}
            >
              <Video />
              {live ? "Join now" : "Open lobby"}
            </button>
          </div>
        </article>
      )}
      {lobby && (
        <div className="veil">
          <section className="dialog stack">
            <h2>Join call with Kabir Singh</h2>
            <article className="dark center">
              <Video /> Camera off
            </article>
            <p>Demo lobby · No live connection</p>
            <button onClick={() => route("dashboard")}>Leave lobby</button>
          </section>
        </div>
      )}
    </>
  );
}
