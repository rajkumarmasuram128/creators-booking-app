import React from "react";
import { UserRound } from "lucide-react";
import { Warning } from "./Warning";

export function ProfileForm({
  names,
  refresh,
  err,
  error,
  photo,
  crop,
  user,
  username,
}) {
  return (
    <>
      <h1 className="center">Complete your profile</h1>
      <p className="center">This is how fans will see you.</p>
      <label
        className={
          "avatar " + (err && !err.includes("username") ? "invalid" : "")
        }
      >
        {photo ? (
          <>
            <img src={photo} />
            <span>Replace Photo</span>
          </>
        ) : (
          <>
            <UserRound size={42} />
            <b>+</b>
          </>
        )}
        <input
          type="file"
          hidden
          accept="image/jpeg,image/png"
          onChange={(e) => {
            let file = e.target.files[0];
            if (!file) return;
            error("");
            e.target.value = "";
            if (file.size > 5 * 1024 * 1024)
              return error(
                "This file is too large. Please use a PNG or JPG under 5MB.",
              );
            if (!["image/jpeg", "image/png"].includes(file.type))
              return error("Please use a PNG or JPG under 5MB.");
            let im = new Image();
            im.onload = () => crop(im);
            im.onerror = () => crop("failed");
            im.src = URL.createObjectURL(file);
          }}
        />
      </label>
      {!err.includes("username") && <Warning>{err}</Warning>}
      <div className="row">
        {["First", "Last"].map((x) => (
          <label key={x}>
            {x} Name
            <input
              name={x.toLowerCase()}
              defaultValue={names.current[x]}
              onChange={(e) => {
                names.current[x] = e.target.value;
                refresh((n) => n + 1);
              }}
              required
              pattern=".*\S.*"
              placeholder={x + " name"}
            />
          </label>
        ))}
      </div>
      <label>
        Username
        <input
          required
          pattern="[a-zA-Z0-9_.]{3,24}"
          aria-invalid={err.includes("username")}
          title="3–24 letters, numbers, periods or underscores"
          placeholder="Choose a username"
          value={user}
          onChange={(e) => {
            username(e.target.value);
            error("");
          }}
        />
      </label>
      {err.includes("username") && (
        <>
          <Warning>{err}</Warning>
          <div className="suggest">
            Try:{" "}
            {[
              user + "." + (names.current.Last || "name").toLowerCase(),
              user + "_k",
              "its" + user,
            ].map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => {
                  username(x.slice(0, 24));
                  error("");
                }}
              >
                {x}
              </button>
            ))}
          </div>
        </>
      )}
      <p className="center">creators.app/{user || "username"}</p>
      <button
        disabled={
          user.length < 3 || !names.current.First || !names.current.Last
        }
        className={photo ? "brand" : "dark"}
      >
        Continue
      </button>
    </>
  );
}
