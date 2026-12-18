export const calls = [
  [
    "Priya Sharma",
    "@priya.wellness · First-time booking",
    "Thu, Oct 8",
    "4:00 – 4:30 PM",
    "Video",
    1500,
    "Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.",
  ],
  [
    "Rohan Mehta",
    "@rohan.lifts · Booked 2 calls before",
    "Fri, Oct 9",
    "11:00 – 11:15 AM",
    "Voice",
    800,
    "Quick fitness Q&A, following up on our last call.",
  ],
  ["Kabir Singh", "@kabir", "Today, Oct 5", "4:00 – 4:30 PM", "Video", 1500],
  ["Ananya Rao", "@ananya", "Wed, Oct 7", "6:00 – 6:15 PM", "Voice", 800],
  ["Meera Iyer", "@meera", "Sat, Oct 10", "12:00 – 12:30 PM", "Video", 1500],
];
export const money = (c) => "₹" + c[5].toLocaleString("en-IN");
export const kind = (c) =>
  c[4] + (c[4] === "Video" ? " · 30 min" : " · 15 min");
