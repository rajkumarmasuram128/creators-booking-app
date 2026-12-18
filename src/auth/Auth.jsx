import React, { useState } from "react";
import { matchesDemoCode, VerificationCode } from "./VerificationCode";
import { WebsitePreview } from "./WebsitePreview";
import { Landing } from "./Landing";
import { PhotoError } from "./PhotoError";
import { Crop } from "./Crop";
import { ArrowLeft } from "lucide-react";
import { SignInForm } from "./SignInForm";
import { ProfileForm } from "./ProfileForm";
import { PasswordForm } from "./PasswordForm";

export function Auth({ enter }) {
  const names = React.useRef({});
  const [, refresh] = useState(0);
  const [page, go] = useState(
      location.hash === "#login" ? "welcome" : "landing",
    ),
    [phone, toggle] = useState(false),
    [id, identify] = useState(""),
    [pass, password] = useState(""),
    [show, reveal] = useState(false),
    [err, error] = useState(""),
    [photo, setPhoto] = useState(""),
    [image, crop] = useState(),
    [user, username] = useState(""),
    [code, otp] = useState(""),
    [profile, setProfile] = useState(),
    [color, tint] = useState("#5930ff"),
    [font, type] = useState("Geist Variable");
  const strong = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z0-9\s]).{8,}$/.test(pass);
  React.useEffect(() => {
    function esc(e) {
      if (e.key === "Escape") {
        if (image) crop();
        else if (page === "welcome") go("landing");
      }
    }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [image, page]);
  const existing =
    ["aanya@example.com", "demo@example.com"].includes(id.toLowerCase()) ||
    id === localStorage.creatorId;
  const next = (p) => {
    error("");
    password("");
    otp("");
    go(p);
  };
  const login = () =>
    enter(
      id === localStorage.creatorId
        ? JSON.parse(localStorage.creatorProfile)
        : { name: "Karina Dang", user: "aanya" },
      true,
    );
  function submit(e) {
    e.preventDefault();
    if (
      page === "welcome" &&
      !(phone ? /^[0-9]{10}$/ : /^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(id)
    )
      return error(
        phone
          ? "Please enter a valid mobile number."
          : "Please enter a valid email address.",
      );
    if (page === "welcome")
      return next(phone ? "otp" : existing ? "login" : "create");
    if (page === "otp") {
      if (!matchesDemoCode(code))
        return error("That code didn’t match. Try again.");
      return existing ? login() : next("profile");
    }
    if (page === "login")
      return pass === "Creator1!"
        ? login()
        : error("Incorrect password. Try again or reset it.");
    if (page === "forgot") return next("sent");
    if (page === "create") return next("profile");
    if (page === "profile") {
      if (["admin", "demo", "creators", "aanya"].includes(user.toLowerCase()))
        return error("This username is already taken.");
      if (!photo) return error("A profile photo is required");
      let f = new FormData(e.target);
      setProfile({
        name: f.get("first").trim() + " " + f.get("last").trim(),
        photo,
        user,
      });
      next("preview");
    }
  }
  function finish() {
    if (id) {
      localStorage.creatorId = id;
      localStorage.creatorProfile = JSON.stringify(profile);
    }
    enter(profile, false);
  }
  if (page === "preview")
    return (
      <WebsitePreview
        user={user}
        color={color}
        tint={tint}
        font={font}
        type={type}
        finish={finish}
      />
    );
  let welcome = page === "welcome",
    creating = page === "create",
    editing = page === "profile";
  return (
    <div className="landing">
      <Landing next={next} />
      {page !== "landing" && (
        <div
          className="veil"
          onClick={(e) => {
            if (e.target === e.currentTarget && welcome) next("landing");
          }}
        >
          {image === "failed" ? (
            <PhotoError crop={crop} />
          ) : image ? (
            <Crop
              image={image}
              close={(v) => {
                if (v) setPhoto(v);
                crop();
              }}
            />
          ) : (
            <form
              className={"auth " + page + (editing ? " small" : "")}
              noValidate={!editing}
              onSubmit={submit}
            >
              {!welcome && !editing && (
                <button
                  type="button"
                  className="plain"
                  aria-label="Back"
                  onClick={() => next("welcome")}
                >
                  <ArrowLeft />
                </button>
              )}
              {welcome ? (
                <SignInForm
                  phone={phone}
                  toggle={toggle}
                  id={id}
                  identify={identify}
                  err={err}
                  error={error}
                  next={next}
                />
              ) : editing ? (
                <ProfileForm
                  names={names}
                  refresh={refresh}
                  err={err}
                  error={error}
                  photo={photo}
                  crop={crop}
                  user={user}
                  username={username}
                />
              ) : page === "otp" ? (
                <VerificationCode {...{ id, code, otp, err, error }} />
              ) : (
                <PasswordForm
                  page={page}
                  id={id}
                  pass={pass}
                  password={password}
                  show={show}
                  reveal={reveal}
                  err={err}
                  error={error}
                  strong={strong}
                  next={next}
                  creating={creating}
                />
              )}
            </form>
          )}
        </div>
      )}
    </div>
  );
}
