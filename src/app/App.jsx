import React, { useState } from "react";
import { Auth } from "../auth/Auth";
import { Sidebar } from "./Sidebar";
import { Intro } from "../bookings/Intro";
import { Availability } from "../availability/Availability";
import { Dashboard } from "../bookings/Dashboard";
import { HomeNotice } from "../bookings/HomeNotice";

export function startPage(profile, known) {
  return known || localStorage["ready:" + profile.user] ? "dashboard" : "intro";
}
export function App() {
  const [knownCreator, setKnownCreator] = useState(false),
    [profile, set] = useState(),
    [page, go] = useState(""),
    [menu, toggle] = useState(false),
    [toast, notify] = useState("");
  function route(next) {
    go(next);
    toggle(false);
    window.scrollTo(0, 0);
  }
  const previous = React.useRef("dashboard");
  if (!profile)
    return (
      <Auth
        enter={(p, known) => {
          set(p);
          setKnownCreator(known);
          route(startPage(p, known));
        }}
      />
    );
  const current = page === "home" ? startPage(profile, knownCreator) : page;
  function setup() {
    previous.current = page;
    route("availability");
  }
  return (
    <div className="app">
      <Sidebar
        profile={profile}
        set={set}
        page={page}
        menu={menu}
        toggle={toggle}
        route={route}
      />
      <main>
        {current === "intro" ? (
          <Intro start={setup} />
        ) : page === "availability" ? (
          <Availability
            back={() => route(previous.current)}
            saved={() => {
              localStorage["ready:" + profile.user] = "yes";
              route("dashboard");
              notify("Changes saved");
            }}
          />
        ) : (
          <Dashboard account={profile.user} setup={setup} notify={notify} />
        )}
        {page === "home" &&
          current === "dashboard" &&
          ["#live", "#waiting"].includes(location.hash) && (
            <HomeNotice route={route} />
          )}
      </main>
      {toast && (
        <button
          className="toast dark"
          key={toast}
          onClick={() => notify("")}
          onAnimationEnd={() => notify("")}
        >
          {toast} ×
        </button>
      )}
    </div>
  );
}
