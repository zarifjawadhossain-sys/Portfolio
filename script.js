/* ============ ALL PERSONAL CONTENT LIVES HERE ============ */
const CONTENT = {
  name: "Zarif Jawad Hossain Afeef",
  cardName: "Zarif Afeef",            // short name shown on the ID card
  heroLines: ["Zarif", "Afeef"],      // big hero name
  job: "Undergrad student | MKT Major",
  cardJob: "MKT MAJOR",
  tagline: "I’m a motivated Business Administration student who thrives on turning curiosity into practical skills.",
  bio: [
    "I’m a motivated Business Administration student who thrives on turning curiosity into practical skills. Beyond academics, I actively seek opportunities to grow, whether through online learning, creative projects, or networking initiatives.",
    "My focus is on building strengths in communication, presentation, digital networking, and data-driven problem solving. I enjoy condensing complex ideas into clear, engaging formats and designing content that connects with diverse audiences."
  ],
  strengths: ["Communication", "Problem solving", "Content creation"],
  skills: ["Photography", "Content creation & writing", "Communication", "Interpersonal skills", "Problem solving", "Team coordination"],
  tools: ["Microsoft Office", "Canva", "CapCut"],
  steps: [
    ["Understand", "Know the audience and the goal before anything else."],
    ["Plan & research", "Gather ideas, data and references. Shape a clear message."],
    ["Create", "Shoot, write and design with a clean, consistent look."],
    ["Polish & share", "Edit, refine and deliver in the right format."]
  ],
  // add photos: { src: "assets/work-01.webp", title: "Title" }  (leave src empty for a placeholder)
  work: [
    { src: "assets/moment-01.webp", title: "Where it all started · Presentation Champs Season 2" },
    { src: "assets/moment-02.webp", title: "Team Amazons Mid Life Crisis with KB Ma’am" },
    { src: "assets/moment-03.webp", title: "EWUIFC" },
    { src: "assets/moment-04.webp", title: "With the volunteers of UDDOKTA101" },
    { src: "assets/moment-05.webp", title: "Fellow ELEVATE 3.0 · Perfetti Van Melle" },
    { src: "assets/moment-06.webp", title: "Appreciation post by EWUIFC" },
    { src: "assets/moment-07.webp", title: "With Don Sumdany" },
    { src: "assets/moment-08.webp", title: "With Ador Bhaia at Rise Above All" },
    { src: "assets/moment-09.webp", title: "Volunteers of TEDxBanani" },
    { src: "assets/moment-10.webp", title: "Volunteers · International Supply Chain Conference, EWU" },
    { src: "assets/moment-11.webp", title: "With ZMD Sir" },
    { src: "assets/moment-12.webp", title: "Booth duty · International Supply Chain Conference, EWU" },
    { src: "assets/moment-13.webp", title: "Champions of Intra Growthade’26" },
    { src: "assets/moment-14.webp", title: "Econprodigy · 8th Edition" },
    { src: "assets/work-01.webp", title: "TEDxBanani team" },
    { src: "assets/work-02.webp", title: "Perfetti van Melle, Dhaka" },
    { src: "assets/work-03.webp", title: "BizCase S1 · 1st Runners Up" },
    { src: "assets/work-04.webp", title: "Econprodigy · 8th edition" },
    { src: "assets/work-05.webp", title: "Campus Ambassador · Infogram" },
    { src: "assets/work-06.webp", title: "EWU Investment & Finance Club" }
  ],
  roles: [
    ["Campus Ambassador", "ELEVATE 3.0 | Perfetti Van Melle"],
    ["Campus Ambassador", "InfoGram"],
    ["Campus Ambassador", "Huawei Bangladesh"],
    ["Co-Ordinator", "Hult Prize at East West University"],
    ["Volunteer", "TEDxBanani"],
    ["General Member", "EWU Investment & Finance Club"],
    ["MKT major", "East West University"]
  ],
  driveFolder: "https://drive.google.com/drive/folders/1mF8LYcYTkc-K9IztUuoVKfgpttTeKN2F",
  // paste a Google Drive FILE link per video (Share > Anyone with the link > Copy link)
  videos: [
    { drive: "https://drive.google.com/file/d/1oFd0UWeCg74XF_XjmQ6WmjE79lctIrVx/view", title: "Video 01" },
    { drive: "https://drive.google.com/file/d/1WObAL6CvUYkL74hACEliJ3-RKgCU7zpE/view", title: "Video 02" },
    { drive: "https://drive.google.com/file/d/1wyYoUE1GeDEe-rnaTE_QE4UN0aafpwhX/view", title: "Video 03" },
    { drive: "https://drive.google.com/file/d/13Q5-mylbE-8P_6unYju1JaDsDqHFqobm/view", title: "Video 04" },
    { drive: "https://drive.google.com/file/d/1oulvzMe8Kul0djsB4TxFHjVXtmgJaW2H/view", title: "Video 05" },
    { drive: "https://drive.google.com/file/d/1FQ27PGdkQ7T0c_b9SN8Gzu8xy-SwJxld/view", title: "Video 06" },
  ],
  // corporate photography: { src: "assets/corp-01.webp", title: "Event name" }
  corporate: [
    // { src: "assets/corp-01.webp", title: "East West University event" },
  ],
  email: "zarifjawadhossain@gmail.com",
  whatsapp: "8801601045697", whatsappShown: "01601045697",
  socials: [
    ["Facebook", "https://www.facebook.com/ZarifJawad05"],
    ["LinkedIn", "https://www.linkedin.com/in/zarif-jawad-hossain-afeef-423288344/"]
  ],
  collabLabel: "let’s collab", collabLink: "#contact",
  year: new Date().getFullYear()
};

const $ = s => document.querySelector(s), C = CONTENT;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const touch = matchMedia("(hover:none)").matches;
if (touch) document.body.classList.add("touch");

/* ---- fill content ---- */
$("#navName").textContent = C.cardName;
$("#heroName").innerHTML = C.heroLines.join("<br>");
$("#tagline").textContent = C.tagline;
$("#tools").innerHTML = C.tools.map(t => `<span>${t}</span>`).join("");
$("#cJob").textContent = C.cardJob; $("#cName").textContent = C.cardName;
$("#cId").textContent = `ID · ${C.year} · ZA-01`;
const strapStr = (C.cardJob + " • " + C.cardName + " • ").toUpperCase().repeat(8);
$("#strapText").textContent = strapStr;
const sk = C.skills.map(s => `<span>${s}</span>`).join("");
$("#strip").innerHTML = sk + sk;
const items = C.work.filter(w => w.src).map(w => `<figure><img loading="lazy" src="${w.src}" alt="${w.title}" draggable="false"><figcaption>${w.title}</figcaption></figure>`).join("");
$("#mtrack").innerHTML = items ? items + items : `<div class="empty">Add photos to CONTENT.work</div>`;
$("#marquee").style.setProperty("--dur", Math.max(40, C.work.length * 9) + "s"); // bigger number = slower
$("#roles").innerHTML = C.roles.map(r => `<li>${r[0]} <span>| ${r[1]}</span></li>`).join("");
const driveId = u => (String(u).match(/\/d\/([\w-]+)/) || String(u).match(/[?&]id=([\w-]+)/) || [])[1];
$("#vgrid").innerHTML = C.videos.map(v => { const id = driveId(v.drive); return id ? `<div class="vcard" data-id="${id}" style="background-image:url('https://drive.google.com/thumbnail?id=${id}&sz=w800')"><div class="play"><i>▶</i></div><span class="t">${v.title}</span></div>` : ""; }).join("");
$("#vgrid").addEventListener("click", e => { const c = e.target.closest(".vcard"); if (!c || c.querySelector("iframe")) return; c.innerHTML = `<iframe src="https://drive.google.com/file/d/${c.dataset.id}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`; });
$("#cgrid").innerHTML = C.corporate.map(p => `<figure><img loading="lazy" src="${p.src}" alt="${p.title}"><figcaption>${p.title}</figcaption></figure>`).join("");
$("#driveBtn").href = C.driveFolder;
$("#steps").innerHTML = C.steps.map((s, i) => `<li><b>0${i + 1}</b><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join("");
$("#bio").innerHTML = C.bio.map(p => `<p>${p}</p>`).join("");
$("#strengths").innerHTML = C.strengths.map(s => `<span>${s}</span>`).join("");
$("#emailTxt").textContent = C.email;
$("#waTxt").textContent = "WhatsApp · " + C.whatsappShown; $("#waRow").href = "https://wa.me/" + C.whatsapp;
$("#socials").innerHTML = C.socials.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join("");
$("#yr").textContent = C.year; $("#fName").textContent = C.name;
$("#gooLink span").textContent = C.collabLabel; $("#gooLink").href = C.collabLink;
$("#emailRow").addEventListener("click", e => {
  e.preventDefault();
  navigator.clipboard?.writeText(C.email).catch(() => {});
  const em = $("#emailRow em"); em.textContent = "Copied ✓"; setTimeout(() => em.textContent = "Copy", 1600);
});

/* ---- loader timecode ---- */
(() => {
  const t0 = performance.now(), tc = $("#tc");
  const p = n => String(n).padStart(2, "0");
  const tick = () => {
    const ms = performance.now() - t0, f = Math.floor((ms % 1000) / 41.7);
    tc.textContent = `00:00:${p(Math.floor(ms / 1000))}:${p(f)}`;
    if (ms < 800) requestAnimationFrame(tick);
  };
  tick();
  addEventListener("load", () => setTimeout(() => { $("#loader").classList.add("off"); startCard(); }, Math.max(0, 800 - performance.now())));
})();

/* ---- nav hide + progress + timeline ---- */
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  $("#nav").classList.toggle("hide", y > lastY && y > 120); lastY = y;
  const tl = $("#timeline"), r = tl.getBoundingClientRect(), k = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .8)));
  tl.style.transform = `rotateX(${14 * (1 - k)}deg)`;
  const w = tl.clientWidth - 70; $("#playhead").style.left = (50 + w * k) + "px";
  const lis = document.querySelectorAll(".steps li");
  lis.forEach((li, i) => li.classList.toggle("on", k > i / lis.length + .02));
}, { passive: true });
dispatchEvent(new Event("scroll"));

/* ---- EFFECT 4: cursor follower ---- */
if (!touch && !reduce) {
  const dot = $("#dot"), ring = $("#ring"), halo = $("#halo");
  let mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my, shown = false;
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    if (!shown) { shown = true; rx = hx = mx; ry = hy = my; [dot, ring, halo].forEach(el => el.style.opacity = 1); }
    const over = e.target.closest("a,button,video,iframe,#card,.row");
    ring.classList.toggle("big", !!over);
    const onPhoto = !!e.target.closest(".reveal");
    [dot, ring, halo].forEach(el => el.style.visibility = onPhoto ? "hidden" : "visible");
  });
  (function loop() {
    rx += (mx - rx) * .2; ry += (my - ry) * .2; hx += (mx - hx) * .12; hy += (my - hy) * .12;
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    halo.style.transform = `translate3d(${hx}px,${hy}px,0)`;
    requestAnimationFrame(loop);
  })();
}

/* ---- EFFECT 2: mask reveal ---- */
(() => {
  const f = $("#reveal"), lens = f.querySelector(".lens");
  let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0, run = false;
  const rect = () => f.getBoundingClientRect();
  const set = e => { const b = rect(); tx = e.clientX - b.left; ty = e.clientY - b.top; if (!run) { x = tx; y = ty; } };
  const go = () => { if (!run) { run = true; requestAnimationFrame(step); } };
  function step() {
    const w = rect().width;
    x += (tx - x) * .18; y += (ty - y) * .18; r += (tr - r) * .18;
    f.style.setProperty("--mx", x + "px"); f.style.setProperty("--my", y + "px"); f.style.setProperty("--r", r + "px");
    lens.style.transform = `translate(${x - r}px,${y - r}px)`; lens.style.width = lens.style.height = r * 2 + "px";
    lens.style.left = lens.style.top = "0"; lens.style.margin = "0";
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > .3 || tr > 0) requestAnimationFrame(step); else run = false;
  }
  f.addEventListener("pointerenter", e => { set(e); tr = rect().width * .42; go(); });
  f.addEventListener("pointermove", e => { set(e); go(); });
  f.addEventListener("pointerleave", () => { tr = 0; go(); });
  f.addEventListener("pointerdown", e => { set(e); tr = rect().width * 1.8; go(); });
  addEventListener("pointerup", () => { if (tr) { tr = rect().width * (touch ? 0 : .42); go(); } });
})();

/* ---- EFFECT 1: hanging stretchy ID card (Verlet rope) ---- */
const card = $("#card"), layer = $("#idlayer"), sp = $("#strapPath");
const N = 12, G = .55, DAMP = .982, MAXV = 16;
let pts = [], L = 18, ax = 0, dragging = false, mouse = { x: 0, y: 0 }, grabOff = { x: 0, y: 0 }, rest = 0, running = false, started = false;
function initRope(hang) {
  const b = layer.getBoundingClientRect(), cw = card.offsetWidth, ch = card.offsetHeight;
  L = innerWidth < 820 ? 14 : 18;
  ax = b.width * (innerWidth < 820 ? .8 : .72);
  const off = hang ? 0 : (N * L + ch + 60);
  pts = [];
  for (let i = 0; i <= N; i++) { const y = i * L - off; pts.push({ x: ax, y, px: ax, py: y }); }
  pts[0].y = pts[0].py = 0;
  draw();
}
function sim() {
  for (let i = 1; i <= N; i++) {
    const p = pts[i]; if (dragging && i === N) continue;
    let vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
    const s = Math.hypot(vx, vy); if (s > MAXV) { vx *= MAXV / s; vy *= MAXV / s; }
    p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G;
  }
  if (dragging) { const p = pts[N]; p.px = p.x; p.py = p.y; p.x = mouse.x - grabOff.x; p.y = mouse.y - grabOff.y; }
  for (let k = 0; k < 10; k++) for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .0001;
    if (d <= L) continue;                      // only pulls when stretched, never pushes
    const diff = (d - L) / d;
    if (i === 0) { b.x -= dx * diff; b.y -= dy * diff; }
    else if (dragging && i + 1 === N) { a.x += dx * diff; a.y += dy * diff; }
    else { a.x += dx * diff * .5; a.y += dy * diff * .5; b.x -= dx * diff * .5; b.y -= dy * diff * .5; }
  }
}
function draw() {
  const p = pts, n = p.length - 1;
  let d = `M${p[0].x},${p[0].y - 40}L${p[0].x},${p[0].y}`;
  for (let i = 1; i < n; i++) { const mx = (p[i].x + p[i + 1].x) / 2, my = (p[i].y + p[i + 1].y) / 2; d += `Q${p[i].x},${p[i].y} ${mx},${my}`; }
  d += `L${p[n].x},${p[n].y}`; sp.setAttribute("d", d);
  const a = p[n - 1], b = p[n], th = Math.atan2(-(b.x - a.x), b.y - a.y);
  card.style.transform = `translate(${b.x - card.offsetWidth / 2}px,${b.y}px) rotate(${th}rad)`;
}
function frame() {
  sim(); draw();
  let m = 0; for (const q of pts) m += Math.abs(q.x - q.px) + Math.abs(q.y - q.py);
  rest = m < .05 && !dragging ? rest + 1 : 0;
  if (rest > 60) { running = false; return; }
  requestAnimationFrame(frame);
}
function wake() { rest = 0; if (!running) { running = true; requestAnimationFrame(frame); } }
function startCard() { if (started) return; started = true; if (reduce) return; wake(); }
initRope(reduce);
card.addEventListener("pointerdown", e => {
  if (reduce) return;
  const b = layer.getBoundingClientRect(); card.setPointerCapture(e.pointerId);
  mouse = { x: e.clientX - b.left, y: e.clientY - b.top };
  grabOff = { x: mouse.x - pts[N].x, y: mouse.y - pts[N].y };
  dragging = true; wake();
});
card.addEventListener("pointermove", e => { if (!dragging) return; const b = layer.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top }; });
const release = () => {
  if (!dragging) return; dragging = false; const p = pts[N];
  let vx = p.x - p.px, vy = p.y - p.py; const s = Math.hypot(vx, vy), cap = 10;
  if (s > cap) { vx *= cap / s; vy *= cap / s; }   // scale the throw so it can't leave the screen
  p.px = p.x - vx; p.py = p.y - vy; wake();
};
card.addEventListener("pointerup", release); card.addEventListener("pointercancel", release);
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { initRope(true); if (!reduce) wake(); }, 150); });

/* ---- EFFECT 3: 3D goo button (iframe) with CSS pill fallback ---- */
(() => {
  const pill = $("#gooLink"); let frame, ready = false;
  if (touch || innerWidth < 820 || localStorage.getItem("goo-off") === "1") return;
  const load = () => {
    const t = []; let last = performance.now(), n = 0;   // speed test: slow frames -> keep the CSS pill
    (function m() { const now = performance.now(); t.push(now - last); last = now;
      if (++n < 7) return requestAnimationFrame(m);
      const med = t.slice(1).sort((a, b) => a - b)[2];
      if (med > 14) { localStorage.setItem("goo-off", "1"); return; }
      mount();
    })();
  };
  function mount() {
    frame = document.createElement("iframe");
    frame.src = "collab/venom.html?label=" + encodeURIComponent(C.collabLabel);
    frame.title = ""; frame.setAttribute("aria-hidden", "true");
    $("#goo").prepend(frame);
    const send = (t, e) => { const r = frame.getBoundingClientRect(); frame.contentWindow?.postMessage({ venom: "ptr", t, x: e.clientX - r.left, y: e.clientY - r.top, pt: e.pointerType }, "*"); };
    addEventListener("pointermove", e => ready && send("move", e), { passive: true });
    addEventListener("pointerdown", e => ready && send("down", e));
    addEventListener("pointerup", e => ready && send("up", e));
    document.documentElement.addEventListener("pointerleave", () => frame.contentWindow?.postMessage({ venom: "ptr", t: "leave" }, "*"));
    addEventListener("message", e => {
      if (e.source !== frame.contentWindow || !e.data) return;
      const d = e.data;
      if (d.venom === "ready") { ready = true; pill.classList.add("ghosted"); }
      if (d.venom === "layout") { pill.style.width = d.hw * 2 + "px"; pill.style.height = d.hh * 2 + "px"; pill.style.padding = "0"; }
      if (d.venom === "engaged") document.body.classList.toggle("engaged", d.on);
    });
  }
  setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(load) : load()), 3500);
})();
