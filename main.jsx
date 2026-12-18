import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./src/app/App";
import "@fontsource-variable/geist";
import "@fontsource-variable/figtree";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/urbanist";
import "./style.css";
createRoot(document.getElementById("root")).render(<App />);
