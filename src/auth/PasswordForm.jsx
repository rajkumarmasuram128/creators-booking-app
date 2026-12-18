import React from "react";
import { EyeOff, Eye } from "lucide-react";
import { Warning } from "./Warning";

export function PasswordForm({
  page,
  id,
  pass,
  password,
  show,
  reveal,
  err,
  error,
  strong,
  next,
  creating,
}) {
  return (
    <>
      <div className="note row">
        {id}
        <button type="button" className="plain" onClick={() => next("welcome")}>
          Edit
        </button>
      </div>
      {page === "sent" ? (
        <>
          <h2>Check your inbox</h2>
          <p>We sent a password reset link to {id}.</p>
          <button type="button" className="dark" onClick={() => next("login")}>
            Back to Log In
          </button>
          <button
            className="plain resendLink"
            type="button"
            onClick={() => error("Link resent")}
          >
            {err || "Resend link"}
          </button>
        </>
      ) : (
        <>
          <h2>{creating ? "Create a password" : "Enter your password"}</h2>
          <p>
            {creating
              ? "You’re creating a new Creators.app account."
              : "Welcome back! Enter your password to continue."}
          </p>
          <div className="password">
            <input
              aria-label="Password"
              type={show ? "text" : "password"}
              autoComplete="off"
              placeholder={
                creating ? "Create a password" : "Enter your password"
              }
              aria-invalid={!!err || (creating && !!pass && !strong)}
              value={pass}
              onChange={(e) => {
                password(e.target.value);
                error("");
              }}
            />
            <button
              aria-label="Show password"
              className="plain"
              type="button"
              onClick={() => reveal(!show)}
            >
              {show ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {creating && (!pass || strong) ? (
            <div className="hint">
              Use 8+ characters with a mix of letters, numbers & symbols.
            </div>
          ) : (
            <Warning>
              {creating
                ? "Password must be 8+ characters and include a letter, a number, and a symbol."
                : err}
            </Warning>
          )}
          {!creating && (
            <button
              className="plain right"
              type="button"
              onClick={() => next("sent")}
            >
              Forgot password?
            </button>
          )}
          <button className="dark" disabled={creating ? !strong : !pass}>
            {creating ? "Create Account" : "Log In"}
          </button>
        </>
      )}
    </>
  );
}
