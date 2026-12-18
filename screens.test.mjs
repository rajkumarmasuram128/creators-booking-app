import assert from "node:assert/strict";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
globalThis.localStorage = {};
globalThis.location = { hash: "" };
try {
  const load = (path) => server.ssrLoadModule("/src/" + path + ".jsx");
  const { App, startPage } = await load("app/App");
  const { Intro } = await load("bookings/Intro");
  const { Dashboard } = await load("bookings/Dashboard");
  const { HomeNotice } = await load("bookings/HomeNotice");
  const { VerificationCode: Code, matchesDemoCode } = await load(
    "auth/VerificationCode",
  );
  const { Crop } = await load("auth/Crop");
  assert.ok(matchesDemoCode("123456"));
  assert.ok(!matchesDemoCode("482916"));
  const { Availability } = await load("availability/Availability");
  const { Calendar } = await load("availability/Calendar");
  function check(Component, props, expected) {
    const html = renderToStaticMarkup(createElement(Component, props));
    for (const text of expected)
      assert.ok(html.includes(text), Component.name + " missing " + text);
    console.log("PASS", Component.name, location.hash);
  }
  check(App, {}, ["Join as a Creator", "Get Started", "Learn More"]);
  location.hash = "#login";
  check(App, {}, [
    "Welcome to Creators.app",
    "Continue with Email",
    "Sign in with Apple",
  ]);
  check(Code, { id: "9876543210", code: "482916", err: "Try again" }, [
    "+91 98765 43210",
    "Enter <strong>123456</strong> to continue.",
    "Try again",
    "Verify",
  ]);
  check(Crop, { image: { width: 350, height: 600, src: "/portrait.jpg" } }, [
    "Crop your photo",
    "Save Photo",
  ]);
  const profile = { user: "newcreator", name: "Sam" };
  assert.equal(startPage(profile, false), "intro");
  assert.equal(startPage(profile, true), "dashboard");
  localStorage["ready:newcreator"] = "yes";
  assert.equal(startPage(profile, false), "dashboard");
  assert.equal(startPage({ user: "another" }, false), "intro");
  check(Intro, {}, ["Set up bookings", "0 of 2 done"]);
  check(Availability, {}, [
    "Weekly hours",
    "Unavailable days",
    "Booking rules",
    "Barter collaborations",
  ]);
  check(Calendar, { away: [["Oct 15–18", "Travelling"]] }, [
    "October 2026",
    "already unavailable",
  ]);
  for (const [hash, action] of [
    ["", "Join call"],
    ["#waiting", "Opens at 3:50 PM"],
    ["#conflict", "1 other request"],
    ["#live", "Join now"],
  ]) {
    location.hash = hash;
    check(Dashboard, { account: "demo" }, [
      action,
      "Priya Sharma",
      "Rohan Mehta",
      "View details",
    ]);
    check(HomeNotice, {}, [hash === "#live" ? "Join now" : "Open lobby"]);
  }
} finally {
  await server.close();
}
