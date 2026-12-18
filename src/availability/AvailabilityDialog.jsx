import React from "react";
import { days, pretty } from "./schedule";
import { X } from "lucide-react";
import { Calendar } from "./Calendar";
import { CopyHours } from "./CopyHours";
import { TimePicker } from "./TimePicker";

export function AvailabilityDialog({
  data,
  dialog,
  copyHours,
  pricing,
  edit,
  change,
  onDiscard,
  onSave,
}) {
  const { modal, open, anchor, err, error } = dialog;
  const { chosen, choose, same } = copyHours;
  const [, day, index] = modal.split(":");
  let slot = data.hours[day]?.[index];
  const matches = days
    .map((x, i) => (i !== +day && same(i, day) ? x.slice(0, 3) : null))
    .filter(Boolean);
  let switching = modal === "switch",
    floating = modal.startsWith("copy") || modal.startsWith("time");
  return (
    <div
      className={"veil " + (floating ? "floating" : "")}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          error("");
          open("");
        }
      }}
    >
      <form
        style={floating ? anchor : {}}
        className={"dialog stack " + modal.split(":")[0]}
        onSubmit={change}
      >
        <div className="row">
          <h2>
            {modal === "link"
              ? "Your booking page"
              : modal === "leave" || switching
                ? "Save changes to " +
                  (pricing ? "pricing" : "availability") +
                  "?"
                : modal === "away"
                  ? "Add unavailable days"
                  : modal.startsWith("copy")
                    ? "Copy " + days[day] + "’s hours to"
                    : days[day] + "’s hours"}
          </h2>
          <button
            type="button"
            className="plain"
            onClick={() => {
              open("");
              error("");
            }}
          >
            <X />
          </button>
        </div>
        {modal === "link" ? (
          <>
            <b>creator.link/aisha</b>
            {data.hours.map(
              (slots, i) =>
                slots.length > 0 && (
                  <div key={i}>
                    {days[i]}　
                    {slots.map((s) => s.map(pretty).join(" – ")).join(", ")}
                  </div>
                ),
            )}
            <button type="button" onClick={() => open("")}>
              Close
            </button>
          </>
        ) : modal === "leave" || switching ? (
          <>
            <p>
              You changed your {pricing ? "prices" : "weekly hours"}.{" "}
              {switching
                ? "Save them before you switch to " +
                  (pricing ? "Availability" : "Pricing") +
                  ", or they’ll be lost."
                : "If you leave now, these changes won’t be saved."}
            </p>
            <div className="row">
              <button type="button" onClick={onDiscard}>
                Discard
              </button>
              <button className="dark" type="button" onClick={onSave}>
                {switching
                  ? pricing
                    ? "Save pricing"
                    : "Save availability"
                  : "Save and leave"}
              </button>
            </div>
            <button className="plain" type="button" onClick={() => open("")}>
              {switching
                ? pricing
                  ? "Stay on Pricing"
                  : "Stay on Availability"
                : "Keep editing"}
            </button>
          </>
        ) : (
          <>
            {modal === "away" ? (
              <Calendar away={data.away} />
            ) : modal.startsWith("copy") ? (
              <CopyHours
                data={data}
                chosen={chosen}
                choose={choose}
                same={same}
                day={day}
                matches={matches}
              />
            ) : (
              <>
                <TimePicker
                  key={modal}
                  slot={slot}
                  intervals={data.hours[day]}
                  index={+index}
                />
                {slot && (
                  <button
                    type="button"
                    onClick={() => edit((d) => d.hours[day].splice(index, 1))}
                  >
                    Remove hours
                  </button>
                )}
              </>
            )}
            {err && <span role="alert">{err}</span>}
            <div className="row end">
              <button
                type="button"
                onClick={() => {
                  open("");
                  error("");
                }}
              >
                Cancel
              </button>
              <button
                className="dark"
                disabled={modal.startsWith("copy") && !chosen.length}
              >
                {modal.startsWith("copy")
                  ? "Copy to " +
                    (chosen.length === 1
                      ? days[chosen[0]]
                      : chosen.length + " days")
                  : modal === "away"
                    ? "Add unavailable days"
                    : "Save"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
