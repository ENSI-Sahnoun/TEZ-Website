{
/* =====================================================================
   DATA: crew, lanes, trophies, channels
   Crew photos: drop assets/crew/<handle>.jpg (portrait or square).
   Favourite songs: a ~30 s clip at assets/songs/<handle>.mp3, plus song: { title, artist }.
   Socials: links: [{ kind, label, href }]; kind picks the chip (Site, GitHub, LinkedIn, Facebook, X, Discord…).
   ===================================================================== */
const LANES = {
  osint:     { name: "OSINT",               icon: "assets/ink/osint.png" },
  forensics: { name: "Forensics",           icon: "assets/ink/forensics.png" },
  crypto:    { name: "Cryptography",        icon: "assets/ink/crypto.png" },
  rev:       { name: "Reverse engineering", icon: "assets/ink/rev.png" },
  web:       { name: "Web exploitation",    icon: "assets/ink/web.png" },
  network:   { name: "Network & Wireshark", icon: "assets/ink/network.png" },
};

const CREW = [
  { handle: "sahsouha",  role: "Team lead", lanes: ["osint", "forensics"], cap: true,
    song: { title: "Let It Happen", artist: "Tame Impala" },
    links: [
      { kind: "Site", label: "sahnoun.dev", href: "https://sahnoun.dev" },
      { kind: "GitHub", label: "ENSI-Sahnoun", href: "https://github.com/ENSI-Sahnoun" },
      { kind: "LinkedIn", label: "@sahnounyoussef", href: "https://www.linkedin.com/in/sahnounyoussef/" },
      { kind: "Facebook", label: "ENGYoussefSahnoun", href: "https://www.facebook.com/ENGYoussefSahnoun" },
    ] },
  { handle: "G4M30Ver",  role: "Cryptography", lanes: ["crypto"] },
  { handle: "H0K0M4",    role: "Reverse engineering", lanes: ["rev"] },
  { handle: "perfectjo", role: "Forensics and Wireshark", lanes: ["forensics", "network"],
    song: { title: "Billie Jean", artist: "Michael Jackson" } },
  /* extras: listed under the core crew */
  { handle: "Bl1nta",    role: "Forensics and web exploitation", lanes: ["forensics", "web"], extra: true },
  { handle: "rdy2hck",   role: "Extra member", lanes: [], extra: true },
  { handle: "r3d33m3r",  role: "Extra member", lanes: [], extra: true },
];

const TROPHIES = [
  { place: "1ST", event: "UniversityAlone CTF", host: "ENET'Com Sfax", date: "", stat: "", note: "Latest win." },
  { place: "1ST", event: "ZeroTrace 2.0 CTF", host: "ENIS", date: "4 October 2026", stat: "", note: "Six-hour on-site jeopardy." },
  { place: "1ST", event: "Rage Against the Flag", host: "Securinets MSE × OSSEC ENSI", date: "4 April 2026", stat: "11,937 pts",
    note: "6,837 of them from sahsouha, mostly OSINT." },
  { place: "2ND", event: "CyberQuest: Ramadan Nights", host: "ENET'Com Sfax", date: "22 February 2026", stat: "", note: "" },
  { place: "5TH", event: "Click2Trace CTF", host: "Online", date: "", stat: "", note: "" },
  { place: "8TH", event: "CTF in Sousse", host: "Sousse", date: "", stat: "", note: "" },
];

const CHANNELS = [
  { kind: "Email the team lead", value: "work@sahnoun.dev", href: "mailto:work@sahnoun.dev", copy: true },
  { kind: "Team lead's site", value: "sahnoun.dev", href: "https://sahnoun.dev" },
  { kind: "GitHub", value: "ENSI-Sahnoun", href: "https://github.com/ENSI-Sahnoun" },
  { kind: "LinkedIn", value: "in/sahnounyoussef", href: "https://www.linkedin.com/in/sahnounyoussef/" },
];

/* platform icons for crew socials; an unknown kind falls back to its name */
const ICONS = {
  site: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><ellipse cx="12" cy="12" rx="4" ry="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 12h18" stroke="currentColor" stroke-width="2"/>',
  github: '<path fill="currentColor" d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/>',
  linkedin: '<rect x="2.5" y="8.5" width="4.2" height="13" fill="currentColor"/><circle cx="4.6" cy="4.4" r="2.4" fill="currentColor"/><path fill="currentColor" d="M9.6 8.5h4v1.8c.6-1.1 2-2.2 4.1-2.2 4.3 0 5 2.8 5 6.4v7h-4.2v-6.2c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.3H9.6z"/>',
  facebook: '<path fill="currentColor" d="M13.6 23v-9.6h3.2l.5-3.8h-3.7V7.3c0-1.1.3-1.8 1.9-1.8h2V2.1c-.3 0-1.5-.1-2.9-.1-2.9 0-4.9 1.8-4.9 5v2.6H6.5v3.8h3.2V23z"/>',
  x: '<path fill="currentColor" d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-5.9 6.6H1.4l7.7-8.8L1 2.5h6.8l4.7 6.1zm-1.2 17.1h1.8L7.5 4.3H5.6z"/>',
  discord: '<path fill="currentColor" d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.3a18.4 18.4 0 0 0-5.5 0L8.6 3a19.7 19.7 0 0 0-4.9 1.5C.6 9.1-.3 13.7.1 18.2a19.9 19.9 0 0 0 6 3l1.3-2.1-2-1 .5-.4a14.2 14.2 0 0 0 12.2 0l.5.4-2 1 1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.9-9.8-3.6-13.8zM8 15.4c-1.2 0-2.2-1.1-2.2-2.4S6.8 10.6 8 10.6s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/>',
};
const icon = kind => ICONS[kind.toLowerCase()] ? `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[kind.toLowerCase()]}</svg>` : esc(kind);

/* =====================================================================
   HELPERS
   ===================================================================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hash = str => { let h = 9; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 387420489); return (h ^ h >>> 9) >>> 0; };
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function ransomize(el, text) {
  const calm = el.hasAttribute("data-calm");
  text ??= el.dataset.ransom || el.textContent;
  el.textContent = "";
  el.setAttribute("aria-label", text);
  el.setAttribute("role", "text");
  [...text].forEach((c, i) => {
    const span = document.createElement("span");
    span.setAttribute("aria-hidden", "true");
    if (c === " ") { span.className = "sp"; el.appendChild(span); return; }
    span.className = "ch";
    span.textContent = c;
    span.style.setProperty("--i", i);
    const h = hash(text + i);
    const t = calm
      ? `rotate(${(h % 9) - 4}deg) scale(${0.95 + ((h >> 3) % 10) / 100}) translateY(${((h >> 5) % 5) - 2}px)`
      : `rotate(${(h % 17) - 8}deg) scale(${0.86 + ((h >> 3) % 30) / 100}) translateY(${((h >> 5) % 9) - 4}px)`;
    span.style.setProperty("--t", t);
    span.style.transform = t;
    const v = (h >> 7) % 9;
    if (v === 0) span.classList.add("box");
    else if (v === 1) span.classList.add("boxw");
    else if (v === 2 || v === 5) span.classList.add("grn");
    else if (v === 3) span.classList.add("boxg");
    el.appendChild(span);
  });
}

/* sound: a short square-wave blip */
let muted = false, actx;
try { muted = localStorage.getItem("tez-muted") === "1"; } catch {}
function blip(freq = 660, dur = .05) {
  if (muted) return;
  try {
    actx ||= new AudioContext();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "square"; o.frequency.value = freq;
    g.gain.setValueAtTime(.045, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + dur);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur);
  } catch {}
}
const muteBtn = $("#mute-btn");
const paintMute = () => { muteBtn.setAttribute("aria-pressed", muted); muteBtn.textContent = muted ? "Sound off" : "Sound on"; };
muteBtn.addEventListener("click", () => { muted = !muted; try { localStorage.setItem("tez-muted", muted ? "1" : "0"); } catch {} paintMute(); blip(880); });
paintMute();

let keyNav = false;
addEventListener("keydown", () => { keyNav = true; }, true);
addEventListener("pointerdown", () => { keyNav = false; }, true);

/* =====================================================================
   TROPHIES: ladder
   ===================================================================== */
$("#ladder").innerHTML = TROPHIES.map((t, n) => `
  <li class="rung reveal${t.place === "1ST" ? " win" : ""}" style="--n:${[0, 1, 2, 1, 0, 1][n % 6]};--k:${n}">
    <div class="place" role="img" aria-label="${esc(t.place.toLowerCase())} place"><b>${esc(t.place.slice(0, -2))}</b><i>${esc(t.place.slice(-2).toLowerCase())}</i></div>
    <div>
      <h3>${esc(t.event)}</h3>
      <span class="meta"><span>${esc(t.host)}</span>${t.date ? `<span>${esc(t.date)}</span>` : ""}</span>
      ${t.note ? `<span class="note">${esc(t.note)}</span>` : ""}
    </div>
    ${t.stat ? `<span class="stat">${esc(t.stat)}</span>` : ""}
  </li>`).join("");

/* =====================================================================
   CREW: party screen
   ===================================================================== */
const photo = h => `assets/crew/${encodeURIComponent(h)}.jpg`;
const hideBroken = img => { img.addEventListener("error", () => img.remove(), { once: true }); };
let crewIdx = 0;
$("#crew-list").innerHTML = CREW.map((m, n) => `${m.extra && !CREW[n - 1]?.extra ? `<li class="crew-sep reveal" style="--k:${n}" role="presentation">Extras</li>` : ""}
  <li class="reveal${m.extra ? " extra" : ""}" style="--k:${n}">
    <button type="button" class="member" role="option" aria-selected="${n === 0}" data-i="${n}" data-lanes="${m.lanes.join(" ")}" style="--n:${[0, 1, 2, 1, 0][n % 5]}">
      <span class="mini">${esc(m.handle[0].toUpperCase())}</span>
      <span><b>${esc(m.handle)}</b><small>${esc(m.role)}</small></span>
    </button>
  </li>`).join("");
$$(".member .mini").forEach((box, n) => {
  const img = new Image(); img.alt = ""; img.src = photo(CREW[n].handle);
  img.onload = () => { box.textContent = ""; box.appendChild(img); };
});

function stageMember(i, animate = true) {
  crewIdx = (i + CREW.length) % CREW.length;
  const m = CREW[crewIdx];
  $$(".member").forEach((b, j) => b.setAttribute("aria-selected", j === crewIdx));
  const st = $("#party-stage");
  st.innerHTML = `
    <div class="portrait"><span class="big-mono" aria-hidden="true">${esc(m.handle[0].toUpperCase())}</span>
      <img src="${photo(m.handle)}" alt="${esc(m.handle)}"></div>
    <div class="stage-info">
      ${m.cap ? `<span class="lead-tag">team lead</span>` : m.extra ? `<span class="lead-tag extra">extra</span>` : `<span class="lead-tag" style="visibility:hidden">.</span>`}
      <div class="handle" style="--len:${m.handle.length}"><span class="ransom" data-calm></span></div>
      <div class="role">${esc(m.role)}</div>
      <ul class="stage-lanes">${m.lanes.map(l => `<li><img src="${esc(LANES[l].icon)}" alt="">${esc(LANES[l].name)}</li>`).join("")}</ul>
      ${m.song ? `<div class="track${tune.who === m.handle && !tune.el.paused ? " on" : ""}" data-who="${esc(m.handle)}">
        <button type="button" class="play" aria-pressed="${tune.who === m.handle && !tune.el.paused}" aria-label="Play ${esc(m.song.title)} by ${esc(m.song.artist)}"><span class="ico" aria-hidden="true"></span></button>
        <span class="track-meta"><span class="track-k">On repeat</span><b>${esc(m.song.title)}</b><small>${esc(m.song.artist)}</small></span>
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
        <span class="track-bar" aria-hidden="true"><span class="fill"></span></span>
      </div>` : ""}
      ${m.links?.length ? `<ul class="links">${m.links.map(l => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener" aria-label="${esc(l.kind)}: ${esc(l.label)}" title="${esc(l.kind)}"><span class="k${ICONS[l.kind.toLowerCase()] ? " ico" : ""}">${icon(l.kind)}</span>${esc(l.label)}</a></li>`).join("")}</ul>` : ""}
    </div>`;
  st.classList.toggle("rich", !!(m.song || m.links?.length));
  ransomize(st.querySelector(".handle .ransom"), m.handle);
  const gh = $("#party-ghost");
  gh.textContent = m.handle; gh.style.setProperty("--len", m.handle.length);
  if (animate && !reduced()) { gh.classList.remove("swap"); void gh.offsetWidth; gh.classList.add("swap"); }
  st.querySelectorAll("img").forEach(hideBroken);
  if (animate && !reduced()) { st.classList.remove("swap"); void st.offsetWidth; st.classList.add("swap"); }
}
/* favourite songs: one player for the whole crew; it keeps playing while you browse */
const tune = { el: new Audio(), who: null, an: null, bins: null, raf: 0 };
tune.el.preload = "none";
function tuneUI() {
  const box = $("#party-stage .track"); if (!box) return;
  const on = box.dataset.who === tune.who && !tune.el.paused;
  box.classList.toggle("on", on);
  box.querySelector(".play").setAttribute("aria-pressed", on);
}
function tuneLoop() {
  const box = $("#party-stage .track"), mine = box && box.dataset.who === tune.who;
  let lvl = 0;
  if (tune.an) {
    tune.an.getByteFrequencyData(tune.bins);
    const bars = mine ? box.querySelectorAll(".eq i") : [];
    for (let i = 0; i < 5; i++) {
      const v = tune.bins[2 + i * 5] / 255; if (i < 2) lvl += v / 2;
      if (bars[i]) bars[i].style.setProperty("--h", v.toFixed(3));
    }
  }
  window.tezBeat = tune.el.paused ? 0 : lvl;
  if (mine) box.querySelector(".fill").style.setProperty("--p", (tune.el.currentTime / (tune.el.duration || 30)).toFixed(4));
  tune.raf = tune.el.paused ? 0 : requestAnimationFrame(tuneLoop);
}
function playTune(who) {
  if (tune.who === who && !tune.el.paused) { tune.el.pause(); return; }
  if (tune.who !== who) { tune.el.src = `assets/songs/${encodeURIComponent(who)}.mp3`; tune.who = who; }
  try {
    actx ||= new AudioContext();
    if (!tune.an) {
      const src = actx.createMediaElementSource(tune.el);
      tune.an = actx.createAnalyser(); tune.an.fftSize = 64; tune.an.smoothingTimeConstant = .7;
      tune.bins = new Uint8Array(tune.an.frequencyBinCount);
      src.connect(tune.an).connect(actx.destination);
    }
    actx.resume();
  } catch {}
  tune.el.play().catch(() => {});
}
["play", "pause", "ended"].forEach(ev => tune.el.addEventListener(ev, () => {
  if (ev === "ended") tune.el.currentTime = 0;
  tuneUI(); if (ev === "play" && !tune.raf) tuneLoop();
}));
$("#party-stage").addEventListener("click", e => { const b = e.target.closest(".track .play"); if (b) playTune(b.closest(".track").dataset.who); });
new MutationObserver(() => { if (document.body.dataset.screen !== "crew") tune.el.pause(); })
  .observe(document.body, { attributes: true, attributeFilter: ["data-screen"] });

stageMember(0, false);
$("#crew-list").addEventListener("click", e => {
  const b = e.target.closest(".member"); if (!b) return;
  if (+b.dataset.i !== crewIdx) { stageMember(+b.dataset.i); blip(600 + +b.dataset.i * 50); }
});
$("#crew-list").addEventListener("pointerover", e => {
  const b = e.target.closest(".member");
  if (b && +b.dataset.i !== crewIdx) { stageMember(+b.dataset.i); blip(600 + +b.dataset.i * 50, .03); }
});

/* lane strip: light up who plays a lane */
const strip = $("#lane-strip");
strip.innerHTML = Object.entries(LANES).map(([k, l]) =>
  `<button type="button" class="lane-btn" data-lane="${k}" aria-label="${esc(l.name)}"><img src="${esc(l.icon)}" alt=""></button>`).join("") +
  `<span class="lane-name" id="lane-name">Lanes</span>`;
const party = $(".party");
function lightLane(k) {
  $$(".lane-btn").forEach(b => b.classList.toggle("on", b.dataset.lane === k));
  party.classList.toggle("filtering", !!k);
  $$(".member").forEach(b => b.classList.toggle("lit", !!k && b.dataset.lanes.split(" ").includes(k)));
  if (k) {
    const who = CREW.filter(m => m.lanes.includes(k)).map(m => m.handle).join(", ");
    $("#lane-name").textContent = `${LANES[k].name}: ${who}`;
  } else $("#lane-name").textContent = "Lanes";
}
strip.addEventListener("pointerover", e => { const b = e.target.closest(".lane-btn"); if (b) lightLane(b.dataset.lane); });
strip.addEventListener("focusin", e => { const b = e.target.closest(".lane-btn"); if (b) lightLane(b.dataset.lane); });
strip.addEventListener("pointerleave", () => lightLane(null));
strip.addEventListener("focusout", () => lightLane(null));

/* =====================================================================
   CONTACT
   ===================================================================== */
$("#channels").innerHTML = CHANNELS.map((c, n) => `
  <li class="channel reveal" style="--k:${n}">
    <a href="${esc(c.href)}" target="_blank" rel="noopener"><span class="k">${esc(c.kind)}</span><span class="v">${esc(c.value)}</span></a>
    ${c.copy ? `<button type="button" class="copy" data-copy="${esc(c.value)}">Copy</button>` : ""}
  </li>`).join("");
$("#channels").addEventListener("click", async e => {
  const b = e.target.closest(".copy"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied"; b.classList.add("done"); blip(990); }
  catch { b.textContent = "Select it"; }
  setTimeout(() => { b.textContent = "Copy"; b.classList.remove("done"); }, 1600);
});

$$("img[data-fallback]").forEach(i => i.addEventListener("error", () => { if (!i.src.endsWith(i.dataset.fallback)) i.src = i.dataset.fallback; }, { once: true }));
$$("[data-ransom]").forEach(el => ransomize(el));
$$(".menu-item").forEach((m, i) => m.style.setProperty("--mi", i));

/* =====================================================================
   HOME MENU: selecting an item previews its screen's pattern
   ===================================================================== */
const items = $$(".menu-item");
const sel = $("#menu-sel");
let idx = 0;
function moveSel(kick = true) {
  const it = items[idx]; if (!it || !it.offsetHeight) return;
  const w = it.querySelector(".ransom");
  sel.style.setProperty("--x", it.offsetLeft - 16 + "px");
  sel.style.setProperty("--y", it.offsetTop + "px");
  sel.style.setProperty("--w", w.offsetWidth + 58 + "px");
  sel.style.setProperty("--h", it.offsetHeight + "px");
  if (kick) { sel.classList.remove("kick"); void sel.offsetWidth; sel.classList.add("kick"); }
}
function select(i, sound = true) {
  i = (i + items.length) % items.length;
  if (current === "home") document.body.dataset.peek = items[i].dataset.target;
  if (i === idx) return;
  idx = i;
  items.forEach((m, j) => m.classList.toggle("sel", j === idx));
  moveSel(); if (sound) blip(520 + idx * 60);
}
items.forEach((m, i) => { m.addEventListener("pointerenter", () => select(i)); m.addEventListener("focus", () => select(i, false)); });
$("#menu").addEventListener("pointerleave", () => { delete document.body.dataset.peek; });
addEventListener("resize", () => moveSel(false));
document.fonts?.ready.then(() => moveSel(false));
setTimeout(() => moveSel(false), 60);

/* =====================================================================
   ROUTING with a wipe that flashes the next screen's name
   ===================================================================== */
const screens = ["home", "trophies", "crew", "contact"];
let current = "home";
function show(name, animate = true) {
  if (name === "shell") { openConsole(); return; }
  if (!screens.includes(name)) name = "home";
  if (name === current && animate) return;
  const swap = () => {
    current = name;
    delete document.body.dataset.peek;
    $$(".screen").forEach(s => s.classList.remove("active", "enter"));
    const sc = $("#screen-" + name);
    sc.classList.add("active"); sc.scrollTop = 0;
    document.body.dataset.screen = name;
    void sc.offsetWidth; sc.classList.add("enter");
    setTimeout(() => sc.classList.remove("enter"), 1700);
    document.title = name === "home" ? "TEZ · CTF team" : `${name[0].toUpperCase() + name.slice(1)} · TEZ`;
    if (name === "home") { moveSel(false); if (keyNav) items[idx].focus({ preventScroll: true }); }
    else if (keyNav) sc.querySelector(".back-hint")?.focus({ preventScroll: true });
  };
  if (!animate || reduced()) return swap();
  ransomize($("#wipe-word"), name === "home" ? "TEZ" : name.toUpperCase());
  const w = $("#wipe");
  w.classList.remove("go"); void w.offsetWidth; w.classList.add("go");
  blip(name === "home" ? 330 : 780, .09);
  setTimeout(swap, 300);
}
const goHome = () => { history.pushState(null, "", location.pathname); show("home"); };
const fromHash = () => location.hash.slice(1) || "home";
addEventListener("hashchange", () => show(fromHash()));
addEventListener("popstate", () => show(fromHash()));
document.addEventListener("click", e => {
  if (e.target.closest("[data-back]")) goHome();
  const sh = e.target.closest('[data-target="shell"]');
  if (sh) { e.preventDefault(); openConsole(); }
});
setTimeout(() => document.body.classList.remove("first"), 2400);

/* =====================================================================
   CONSOLE: drops over any screen
   ===================================================================== */
const con = $("#console"), body = $("#term-body"), input = $("#term-in"), conBtn = $("#console-btn");
con.hidden = false;
con.inert = true;
const out = html => { body.insertAdjacentHTML("beforeend", html + "\n"); body.scrollTop = body.scrollHeight; };
const runBtn = c => `<button type="button" data-run="${c}">${c}</button>`;
const CMDS = {
  help: () => out(`<span class="d">try:</span> ${["whoami", "ls", "crew", "trophies", "lanes", "cd crew", "cat flag.txt", "clear"].map(runBtn).join(" ")}`),
  whoami: () => out(`visitor`),
  ls: () => out(`crew/  trophies/  contact/  flag.txt`),
  "ls -a": () => out(`.  ..  .konami  crew/  trophies/  contact/  flag.txt`),
  "cat .konami": () => out(`↑ ↑ ↓ ↓ ← → ← → b a`),
  crew: () => out(CREW.map(m => `<span class="g">${esc(m.handle.padEnd(10))}</span>${esc(m.lanes.map(l => LANES[l].name).join(", "))}`).join("\n")),
  lanes: () => out(Object.entries(LANES).map(([k, l]) => `<span class="g">${esc(l.name.padEnd(20))}</span>${esc(CREW.filter(m => m.lanes.includes(k)).map(m => m.handle).join(", "))}`).join("\n")),
  trophies: () => out(TROPHIES.map(t => `<span class="g">${t.place}</span>  ${esc(t.event)}`).join("\n")),
  "cat flag.txt": () => out(`<span class="d">cat: flag.txt: Permission denied</span>`),
  "sudo cat flag.txt": () => out(`<span class="g">TEZ{sud0_w4s_n0t_th3_p01nt}</span>`),
  clear: () => { body.innerHTML = ""; },
  exit: () => closeConsole(),
};
function run(cmd) {
  cmd = cmd.trim().replace(/\s+/g, " ");
  if (!cmd) return;
  out(`<span class="g">visitor@tez:~$</span> ${esc(cmd)}`); blip(700, .03);
  const cd = cmd.match(/^cd\s+(\w+)\/?$/);
  if (cd) {
    const to = cd[1] === "~" || cd[1] === ".." ? "home" : cd[1];
    if (screens.includes(to)) { closeConsole(); location.hash = to === "home" ? "" : to; if (to === "home") goHome(); return; }
    return out(`cd: ${esc(cd[1])}: No such file or directory`);
  }
  const f = CMDS[cmd] || CMDS[cmd.toLowerCase()];
  if (f) return f();
  if (cmd.startsWith("sudo ")) return out(`visitor is not in the sudoers file.`);
  out(`<span class="d">${esc(cmd.split(" ")[0])}: command not found.</span> ${runBtn("help")}`);
}
let booted = false;
function openConsole() {
  if (con.classList.contains("open")) return input.focus();
  con.inert = false; con.classList.add("open"); conBtn.setAttribute("aria-expanded", "true");
  blip(240, .08);
  setTimeout(() => input.focus({ preventScroll: true }), 120);
  if (!booted) { booted = true; out(`<span class="d">TEZ console. Backtick or Esc closes it.</span>`); CMDS.help(); }
  if (location.hash === "#shell") history.replaceState(null, "", location.pathname + (current === "home" ? "" : "#" + current));
}
function closeConsole() {
  if (!con.classList.contains("open")) return;
  con.classList.remove("open"); con.inert = true; conBtn.setAttribute("aria-expanded", "false");
  blip(200, .06);
  if (keyNav) (current === "home" ? items[idx] : conBtn).focus({ preventScroll: true });
}
conBtn.addEventListener("click", () => con.classList.contains("open") ? closeConsole() : openConsole());
$("#console-close").addEventListener("click", closeConsole);
const hist = []; let hpos = 0;
$("#term-form").addEventListener("submit", e => { e.preventDefault(); if (input.value.trim()) hist.push(input.value); hpos = hist.length; run(input.value); input.value = ""; });
input.addEventListener("keydown", e => {
  if (e.key === "ArrowUp" && hpos > 0) { input.value = hist[--hpos]; e.preventDefault(); }
  if (e.key === "ArrowDown") { hpos = Math.min(hpos + 1, hist.length); input.value = hist[hpos] ?? ""; e.preventDefault(); }
  if (e.key === "Tab" && input.value) { e.preventDefault(); const m = Object.keys(CMDS).find(k => k.startsWith(input.value)); if (m) input.value = m; }
});
body.addEventListener("click", e => { const r = e.target.closest("[data-run]"); if (r) run(r.dataset.run); });

/* =====================================================================
   KEYBOARD
   ===================================================================== */
const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let kpos = 0;
document.addEventListener("keydown", e => {
  if (e.code === "Backquote") { e.preventDefault(); con.classList.contains("open") ? closeConsole() : openConsole(); return; }
  if (con.classList.contains("open")) { if (e.key === "Escape") closeConsole(); return; }
  kpos = e.key === konami[kpos] ? kpos + 1 : (e.key === konami[0] ? 1 : 0);
  if (kpos === konami.length) { kpos = 0; openCard(); return; }
  if (!$("#calling-card").hidden) { if (e.key === "Escape") closeCard(); return; }
  if (e.target.matches("input")) return;
  const up = e.key === "ArrowUp", down = e.key === "ArrowDown";
  if (current === "home") {
    if (up || down) { e.preventDefault(); select(idx + (down ? 1 : -1)); items[idx].focus({ preventScroll: true }); }
  } else if (e.key === "Escape" || e.key === "Backspace") { e.preventDefault(); goHome(); }
  else if (current === "crew" && (up || down)) { e.preventDefault(); stageMember(crewIdx + (down ? 1 : -1)); blip(600 + crewIdx * 50); }
});

function openCard() { const c = $("#calling-card"); c.hidden = false; blip(440, .15); setTimeout(() => blip(880, .2), 120); $("#cc-close").focus(); }
function closeCard() { $("#calling-card").hidden = true; }
$("#cc-close").addEventListener("click", closeCard);
$("#calling-card").addEventListener("click", e => { if (e.target.id === "calling-card") closeCard(); });

const clock = $("#clock");
const tick = () => { clock.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Africa/Tunis" }) + " Tunis"; };
tick(); setInterval(tick, 1000);

if (location.hash) show(fromHash(), false);
console.log("%c TEZ ", "background:#2bff5c;color:#070907;font:900 28px 'Archivo Black',Impact", "\nTEZ{c0ns0l3_0p3n3d}  (try the backtick key)");
}
