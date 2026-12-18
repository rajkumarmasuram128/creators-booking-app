import React from "react";
import { Warning } from "./Warning";

const demoCode = "123456";
export const matchesDemoCode = (value) => value === demoCode;
export function VerificationCode({ id, code, otp, err, error }) {
  return (
    <>
      <h2>Enter verification code</h2>
      <p>
        Demo sign-in for +91 {id.slice(0, 5)} {id.slice(5)}
      </p>
      <div className={"digits " + (err ? "invalid" : "")}>
        <input
          autoFocus
          aria-label="Verification code"
          aria-describedby="demo-code"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => {
            error("");
            otp(e.target.value.replace(/[^0-9]/g, ""));
          }}
        />
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className={i === code.length ? "cursor" : ""}>
            {code[i]}
          </span>
        ))}
      </div>
      <Warning>{err}</Warning>
      <p id="demo-code">
        Enter <strong>{demoCode}</strong> to continue.
      </p>
      <button className="dark" disabled={code.length !== 6}>
        Verify
      </button>
    </>
  );
}
