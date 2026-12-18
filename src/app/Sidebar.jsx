import React from "react";
import {
  Home,
  CalendarDays,
  MessageCircle,
  ChartNoAxesColumn,
  Megaphone,
  Send,
  CalendarClock,
  Wallet,
  BookOpen,
  Menu,
} from "lucide-react";

const navigation = [
  [
    "OVERVIEW",
    ["Home", Home],
    ["Bookings", CalendarDays],
    ["Messages", MessageCircle],
    ["Analytics", ChartNoAxesColumn],
  ],
  [
    "MAIN",
    ["Brands & Work", Megaphone],
    ["DM Automation", Send],
    ["Scheduling Posts", CalendarClock],
  ],
  ["MORE", ["Wallet & Earnings", Wallet], ["Learn & Earn", BookOpen]],
];
export function Sidebar({ profile, set, page, menu, toggle, route }) {
  return (
    <>
      <button aria-label="Menu" className="menu" onClick={() => toggle(!menu)}>
        <Menu />
      </button>
      <aside className={menu ? "visible" : ""}>
        <h3>
          <i /> Creators.app
        </h3>
        <small>YOUR WEBSITE</small>
        <button onClick={() => route("intro")}>
          <b className="initial dark">{profile.user[0].toUpperCase()}</b>
          creators.app/{profile.user}　›
        </button>
        {navigation.map(([label, ...items]) => (
          <div key={label}>
            <small>{label}</small>
            {items.map(([name, Icon]) => (
              <button
                className={
                  (page === "home" ? name === "Home" : name === "Bookings")
                    ? "active"
                    : ""
                }
                key={name}
                disabled={!["Bookings", "Home"].includes(name)}
                onClick={() => route(name === "Home" ? "home" : "dashboard")}
              >
                <Icon />
                {name}
                {name === "Brands & Work" && <em>3</em>}
              </button>
            ))}
          </div>
        ))}
        <button
          className="account"
          title="Sign out"
          onClick={() => {
            set(null);
          }}
        >
          {profile.photo ? (
            <img src={profile.photo} />
          ) : (
            <b className="initial dark">{profile.name[0]}</b>
          )}
          <span>
            {profile.name}
            <br />
            <small>{profile.user}@example.com</small>
          </span>
          ⌃
        </button>
      </aside>
    </>
  );
}
