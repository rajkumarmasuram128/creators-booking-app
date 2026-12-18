import React from "react";
import { Globe } from "lucide-react";

export function BookingLink({ open, copied, copy }) {
  return (
    <div className="bookingLink row">
      <Globe />
      <div>
        <small>Your booking page</small>
        <br />
        <b>creator.link/aisha</b>
      </div>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText("https://creator.link/aisha");
            copy(true);
            setTimeout(() => copy(false), 2000);
          } catch {
            open("link");
          }
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <button className="dark" onClick={() => open("link")}>
        ↗ Open
      </button>
    </div>
  );
}
