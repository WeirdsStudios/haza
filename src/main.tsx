import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "@/App";

// Bug C: prevent browser from restoring scroll position when URL has a hash
window.history.scrollRestoration = "manual";

// Capture and clear hash BEFORE React renders to prevent Chrome's DOM-retry scroll
const _initHash = window.location.hash;
if (_initHash && _initHash.length > 1) {
  history.replaceState(null, "", window.location.pathname + window.location.search);
  (window as unknown as Record<string, unknown>).__initialHash = _initHash;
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

