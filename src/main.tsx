import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// FONTS — "Green Field" (docs/design.md). Cardo is the display serif (400 + 700 only, no
// variable axis); DM Sans Variable is the label and body machine.
import "@fontsource/cardo/400.css";
import "@fontsource/cardo/700.css";
import "@fontsource-variable/dm-sans";
import "@/styles/index.css";
import { App } from "@/router";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("#root missing from index.html");

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
