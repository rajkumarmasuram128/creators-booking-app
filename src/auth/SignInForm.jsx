import React from "react";
import { Mail, Smartphone } from "lucide-react";
import { Warning } from "./Warning";
import { ProviderIcon } from "./ProviderIcon";

export function SignInForm({ phone, toggle, id, identify, err, error, next }) {
  return (
    <>
      <div className="mark" />
      <h2 className="center">Welcome to Creators.app</h2>
      <p className="center">Please sign in or sign up below.</p>
      <div className="row">
        <b>{phone ? "Mobile number" : "Email"}</b>
        <button
          type="button"
          className="plain"
          onClick={() => {
            toggle(!phone);
            identify("");
            error("");
          }}
        >
          {phone ? <Mail /> : <Smartphone />} Use{" "}
          {phone ? "Email" : "Mobile Number"}
        </button>
      </div>
      <input
        aria-label={phone ? "Mobile Number" : "Email"}
        type={phone ? "tel" : "email"}
        pattern={phone ? "[0-9]{10}" : undefined}
        placeholder={phone ? "+91 00000 00000" : "you@mail.com"}
        required
        value={id}
        aria-invalid={!!err}
        onChange={(e) => {
          error("");
          identify(
            phone
              ? e.target.value
                  .replace(/^\+91/, "")
                  .replace(/\D/g, "")
                  .slice(0, 10)
              : e.target.value.trim(),
          );
        }}
      />
      <Warning>{err}</Warning>
      <button disabled={!id} className="dark">
        {phone ? "Continue" : "Continue with Email"}
      </button>
      {!phone && (
        <footer>
          {["Google", "Apple"].map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => {
                identify("");
                next("profile");
              }}
            >
              <ProviderIcon google={x === "Google"} /> Sign in with {x}
            </button>
          ))}
        </footer>
      )}
    </>
  );
}
