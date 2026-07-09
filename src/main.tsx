import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@/App";

// Bug C: prevent browser from restoring scroll position when URL has a hash
window.history.scrollRestoration = "manual";

// Clear any hash from the URL immediately and force scroll to top.
// Hash anchors are navigation shortcuts, not page state — we never want to
// auto-scroll to a section on load/reload because it causes the "page loads
// at the bottom" bug (GSAP ScrollSmoother would restore the position later).
if (window.location.hash) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
  window.scrollTo(0, 0);
}

// PWA service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => { /* SW is optional */ });
  });
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

