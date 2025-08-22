// --- Theme handling ---
const THEME_KEY = "pwa-theme"; // "light" | "dark" | "auto"

function applyTheme(value) {
  document.documentElement.setAttribute("data-theme", value);
  // Optional: update theme-color for better A2HS titlebar contrast
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const isDark = getComputedStyle(document.documentElement)
      .getPropertyValue("--bg").trim() === "#000000";
    meta.setAttribute("content", isDark ? "#000000" : "#ffffff");
  }
}

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "auto";
  applyTheme(saved);
}

function nextTheme(current) {
  // Cycle: auto -> light -> dark -> auto
  return current === "auto" ? "light" : current === "light" ? "dark" : "auto";
}

document.getElementById("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "auto";
  const next = nextTheme(current);
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
  // Optional: show current mode in button text
  document.getElementById("themeToggle").textContent =
    (next === "light" ? "🌞" : next === "dark" ? "🌙" : "🌗") + " Toggle";
});

initTheme();

// --- Location capture ---
document.getElementById('getLocationBtn').addEventListener('click', () => {
  const out = document.getElementById('output');

  if (!navigator.geolocation) {
    out.textContent = "Geolocation is not supported by your browser.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const now = new Date().toISOString();
      const data = {
        datetime: now,
        latitude: Number(pos.coords.latitude.toFixed(6)),
        longitude: Number(pos.coords.longitude.toFixed(6))
      };
      out.textContent = JSON.stringify(data, null, 2);
    },
    (err) => {
      out.textContent = "Error: " + err.message;
    },
    {
      enableHighAccuracy: false,
      timeout: 10000,
      maximumAge: 0
    }
  );
});

// --- PWA service worker registration ---
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .catch(err => console.log("SW registration failed: ", err));
}