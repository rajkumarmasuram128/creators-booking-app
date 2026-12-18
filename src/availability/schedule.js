export const days =
  "Monday Tuesday Wednesday Thursday Friday Saturday Sunday".split(" ");
export const defaults = {
  zone: "Asia/Kolkata (IST)",
  hours: [
    "10-13 15-18",
    "10-13 14-18",
    "10-18",
    "11-13 14-18",
    "10-16",
    "11-14",
    "",
  ].map((s) =>
    s ? s.split(" ").map((p) => p.split("-").map((h) => h + ":00")) : [],
  ),
  away: [["Oct 15–18", "Travelling"]],
  rules: ["15 min", "24 hours", "30 days ahead"],
  prices: [1500, 800],
};
export const options = [
  ["Break between calls", "0 min", "15 min", "30 min", "60 min"],
  ["Notice before a booking", "2 hours", "12 hours", "24 hours", "48 hours"],
  [
    "Book up to",
    "7 days ahead",
    "14 days ahead",
    "30 days ahead",
    "60 days ahead",
  ],
];
export const pretty = (t) =>
  (+t.slice(0, 2) % 12 || 12) +
  t.slice(2) +
  (+t.slice(0, 2) >= 12 ? " PM" : " AM");
// The assignment's booking fixtures use October 2026.
export const dayMs = 86400000;
export const shortDate = (t) =>
  new Date(t).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
