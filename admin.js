/* Visit log + admin panel.
   Paste your Google Apps Script web app link (ends in /exec) between the quotes. */
const LOG_URL = "";

const visit = {
  id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
  start: new Date().toISOString(), seconds: 0, page: "welcome", name: "", device: describeDevice()
};

function describeDevice() {
  const u = navigator.userAgent;
  const touchMac = /Macintosh/.test(u) && navigator.maxTouchPoints > 1;
  const os = /iPhone/.test(u) ? "iPhone" : (/iPad/.test(u) || touchMac) ? "iPad" : /Android/.test(u) ? "Android" :
    /Windows/.test(u) ? "Windows PC" : /Mac/.test(u) ? "Mac" : /Linux/.test(u) ? "Linux PC" : "Unknown";
  const br = /Instagram/.test(u) ? "Instagram" : /Edg/.test(u) ? "Edge" : /SamsungBrowser/.test(u) ? "Samsung Internet" :
    /OPR/.test(u) ? "Opera" : /Firefox|FxiOS/.test(u) ? "Firefox" : /Chrome|CriOS/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "Browser";
  return `${os} · ${br} · ${screen.width}×${screen.height}`;
}

/* Time is counted only while the page is on screen. */
let shownSince = document.hidden ? 0 : Date.now(), shownTotal = 0;
function sendVisit() {
  visit.seconds = Math.round((shownTotal + (shownSince ? Date.now() - shownSince : 0)) / 1000);
  if (LOG_URL) fetch(LOG_URL, { method: "POST", mode: "no-cors", keepalive: true, body: JSON.stringify({ action: "log", ...visit }) }).catch(() => {});
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { if (shownSince) shownTotal += Date.now() - shownSince; shownSince = 0; sendVisit(); }
  else shownSince = Date.now();
});
addEventListener("pagehide", sendVisit);
setInterval(() => { if (!document.hidden) sendVisit(); }, 15000);
sendVisit();

/* ---------- Admin panel ---------- */
function openAdmin() {
  visit.name = "ADMIN (you)"; sendVisit();
  const box = document.createElement("div");
  box.className = "admin"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Admin panel");
  box.innerHTML = `<div class="admin-box"><h2>Admin panel 👑</h2>
    <form><input type="password" aria-label="Admin password" placeholder="Admin password" autocomplete="off"><button class="btn">Open</button></form>
    <p class="admin-msg" role="status"></p><div class="admin-table"></div>
    <button class="btn alt" type="button">Close</button></div>`;
  document.body.appendChild(box);
  stage.inert = true;
  const q = s => box.querySelector(s), msg = q(".admin-msg");
  let timer;
  q(".alt").addEventListener("click", () => { clearInterval(timer); box.remove(); stage.inert = false; });
  if (!LOG_URL) { q("form").hidden = true; msg.textContent = "Tracking is not connected yet. Add your Google Apps Script link in admin.js."; return; }

  async function load(password) {
    try {
      const res = await (await fetch(LOG_URL, { method: "POST", body: JSON.stringify({ action: "list", password }) })).json();
      if (!res.ok) { msg.textContent = "Wrong password."; return false; }
      show(res.visits); return true;
    } catch { msg.textContent = "Couldn't load the visits. Check your internet and the script link."; return false; }
  }
  function show(visits) {
    msg.textContent = `${visits.length} visit(s). Refreshes every 15 seconds.`;
    q("form").hidden = true;
    const table = document.createElement("table");
    const row = (cells, tag) => { const tr = table.insertRow(); cells.forEach(c => { const td = document.createElement(tag); td.textContent = c; tr.appendChild(td); }); };
    row(["Date & time", "Name typed", "Device", "Stayed", "Reached"], "th");
    const names = { welcome: "Welcome", realSister: "Sister question", nameCheck: "Name check", twoStep: "2-step", childPhoto: "Baby photo", message: "Wish", thenNow: "Then & Now", letter: "Letter", christmas: "Christmas", babyNote: "Manglish", wishes: "Wish cards", cake: "Cake", finale: "Gift", theEnd: "Finished" };
    visits.forEach(v => row([new Date(v.start).toLocaleString(), v.name || "—", v.device,
      `${Math.floor(v.seconds / 60)}m ${v.seconds % 60}s`, names[v.page] || v.page], "td"));
    q(".admin-table").replaceChildren(table);
  }
  q("form").addEventListener("submit", async e => {
    e.preventDefault();
    const password = q("input").value;
    msg.textContent = "Loading…";
    if (await load(password)) timer = setInterval(() => load(password), 15000);
  });
  q("input").focus();
}
