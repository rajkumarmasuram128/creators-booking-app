import React, { useState } from "react";
import { defaults, shortDate } from "./schedule";
import { Globe } from "lucide-react";
import { Pricing } from "./Pricing";
import { WeeklyHours } from "./WeeklyHours";
import { BookingRules } from "./BookingRules";
import { BookingLink } from "./BookingLink";
import { AvailabilityDialog } from "./AvailabilityDialog";

export function Availability({ saved, back }) {
  const initial = JSON.parse(localStorage.schedule || "null") || defaults;
  const [data, set] = useState(initial),
    [modal, open] = useState(""),
    [chosen, choose] = useState([]),
    [err, error] = useState("");
  const dirty = JSON.stringify(data) !== JSON.stringify(initial);
  const [pricing, price] = useState(false),
    [anchor, place] = useState({}),
    [copied, copy] = useState(false);
  const same = (i, k) =>
    JSON.stringify(data.hours[i]) === JSON.stringify(data.hours[k]);
  function pop(e, value) {
    let r = e.currentTarget.getBoundingClientRect();
    place({
      left: Math.max(10, Math.min(window.innerWidth - 330, r.left - 10)),
      top: Math.max(10, Math.min(window.innerHeight - 460, r.bottom + 6)),
    });
    error("");
    open(value);
  }
  function switchTab() {
    if (dirty) open("switch");
    else price(!pricing);
  }
  React.useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        open("");
        error("");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);
  function edit(fn) {
    let d = structuredClone(data);
    fn(d);
    set(d);
    error("");
    open("");
  }
  function save() {
    localStorage.schedule = JSON.stringify(data);
    saved();
  }
  function discardChanges() {
    if (modal !== "switch") return back();
    set(initial);
    price(!pricing);
    open("");
  }
  function saveChanges() {
    if (modal !== "switch") return save();
    localStorage.schedule = JSON.stringify(data);
    price(!pricing);
    open("");
  }
  function leave() {
    dirty ? open("leave") : back();
  }
  function change(e) {
    e.preventDefault();
    let f = Object.fromEntries(new FormData(e.target)),
      [i, j] = modal.split(":").slice(1).map(Number);
    if (modal === "away") {
      if (!+f.from) return error("Pick at least one day.");
      if (+f.to < +f.from) return error("End date must follow start date.");
      return edit((d) =>
        d.away.push([
          shortDate(+f.from) +
            (f.to === f.from ? "" : " – " + shortDate(+f.to)),
          f.reason || "Unavailable",
          +f.from,
          +f.to,
        ]),
      );
    }
    if (modal.startsWith("copy"))
      return edit((d) =>
        chosen.forEach((k) => (d.hours[k] = structuredClone(d.hours[i]))),
      );
    if (
      f.end <= f.start ||
      data.hours[i].some(([s, t], k) => k !== j && s < f.end && t > f.start)
    )
      return error(
        "Choose an end after the start and avoid overlapping hours.",
      );
    edit((d) => {
      d.hours[i][j] = [f.start, f.end];
      d.hours[i].sort();
    });
  }

  return (
    <>
      <button className="plain" onClick={leave}>
        ← Bookings
      </button>
      <button className="plain priceSwitch" onClick={switchTab}>
        {pricing ? "Availability" : "Pricing"}
      </button>
      <header className="row wrap">
        <div>
          <h1>{pricing ? "Pricing" : "Availability"}</h1>
          <p>Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="row">
          <Globe />
          <select
            aria-label="Time zone"
            value={data.zone}
            onChange={(e) => edit((d) => (d.zone = e.target.value))}
          >
            {[
              "Asia/Kolkata (IST)",
              "UTC",
              "Europe/London",
              "America/New_York",
            ].map((z) => (
              <option key={z}>{z}</option>
            ))}
          </select>
          <button
            className="dark"
            disabled={!dirty && !localStorage.firstSetup}
            onClick={save}
          >
            {pricing ? "Save pricing" : "Save availability"}
          </button>
        </div>
      </header>
      {pricing ? (
        <Pricing data={data} edit={edit} />
      ) : (
        <div className="layout schedule">
          <WeeklyHours
            data={data}
            choose={choose}
            same={same}
            pop={pop}
            edit={edit}
          />
          <BookingRules data={data} open={open} edit={edit} />
        </div>
      )}
      <BookingLink open={open} copied={copied} copy={copy} />
      {modal && (
        <AvailabilityDialog
          data={data}
          dialog={{ modal, open, anchor, err, error }}
          copyHours={{ chosen, choose, same }}
          pricing={pricing}
          edit={edit}
          change={change}
          onDiscard={discardChanges}
          onSave={saveChanges}
        />
      )}
    </>
  );
}
