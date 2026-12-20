{
const P = window.POINTS, R = window.REGIONS;
const $ = s => document.querySelector(s);
const byCode = Object.fromEntries(P.map(p => [p.code, p]));
const regionName = id => (R.find(r => r.id === id) || {}).name || "";
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Zones data ---------- */
const ZONES = [
  { id: "forehead", color: "#c9b98f",
    muscles: "Frontalis, procerus, corrugator supercilii, temporalis at the sides.",
    channels: "Gallbladder (GB), Bladder (BL), Governing Vessel (GV), Stomach (ST) at the hairline corner.",
    concerns: ["Horizontal forehead lines", "Vertical frown lines between the brows", "Heavy or low brows", "Temple tension"],
    approach: "Needle transversely and shallow: the skin lies straight over bone. Thread along lines rather than across them.",
    points: ["GV24", "GB14", "GV29", "ST8", "EX-HN5"] },
  { id: "eye", color: "#8fb0a0",
    muscles: "Orbicularis oculi, levator palpebrae (upper lid), corrugator at the inner brow.",
    channels: "Bladder (BL) at the inner corner, Triple Energiser (TE) at the brow tail, Gallbladder (GB) at the outer corner, Stomach (ST) below.",
    concerns: ["Crow's feet", "Under-eye puffiness and dark circles", "Hooded upper lids", "Tired-looking eyes"],
    approach: "The most vascular and delicate zone. Use the finest needles, direct away from the eyeball, and press every point after removal.",
    points: ["BL2", "EX-HN4", "TE23", "GB1", "BL1", "ST1"] },
  { id: "cheek", color: "#b6a3b8",
    muscles: "Zygomaticus major and minor, levator labii superioris, orbicularis oris, buccinator.",
    channels: "Stomach (ST) runs down the cheek, Large Intestine (LI) beside the nose, Small Intestine (SI) under the cheekbone, Governing Vessel (GV) at the philtrum.",
    concerns: ["Nasolabial folds", "Flat or sagging cheeks", "Fine lines above the lip", "Marionette lines"],
    approach: "Lift points sit under the cheekbone; fold points sit in the grooves. The Stomach channel is the backbone of this zone.",
    points: ["ST2", "ST3", "LI20", "SI18", "ST4", "GV26"] },
  { id: "jaw", color: "#8ea5bd",
    muscles: "Masseter, depressor anguli oris, mentalis, platysma, suprahyoid muscles under the chin.",
    channels: "Stomach (ST) at the jaw and neck, Small Intestine (SI) in front of the ear, Conception Vessel (CV) on the midline.",
    concerns: ["Jaw clenching and a wide jaw", "Jowls and a soft jawline", "Chin dimpling", "Double chin and neck lines"],
    approach: "Release the masseter first, then define the jawline. Palpate for the facial and carotid arteries before any neck work.",
    points: ["CV24", "ST6", "ST5", "ST7", "SI19", "CV23", "ST9"] }
];

/* ---------- Face diagram ---------- */
let faceN = 0;
function faceSVG({ points = P, labels = true, zones = false } = {}) {
  const id = "f" + (++faceN);
  const head = "M150 40 C 96 40 68 82 66 142 C 64 202 72 258 90 298 C 108 334 128 348 150 348 C 172 348 192 334 210 298 C 228 258 236 202 234 142 C 232 82 204 40 150 40 Z";
  const mir = d => `<g transform="translate(300 0) scale(-1 1)">${d}</g>`;
  const halfFeat = `
    <path class="feat" d="M95 136 Q114 125 137 133"/>
    <path class="feat" d="M100 162 Q116 151 132 161 Q116 170 100 162 Z"/>
    <circle class="iris" cx="116" cy="161.5" r="4.2"/>
    <path class="feat" d="M143 152 Q141 196 137 220"/>
    <path class="feat" d="M137 222 Q127 232 134 239 Q141 242 146 238"/>
    <path class="soft" d="M131 236 Q121 258 126 276"/>
    <path class="feat" d="M126 279 Q138 271 150 275"/>
    <path class="feat" d="M126 279 Q138 287 150 288"/>
    <path class="soft" d="M90 210 Q110 196 132 200"/>`;
  const ear = `<path class="skin" d="M68 150 C 52 146 46 168 50 192 C 53 212 60 226 72 222 Z"/><path class="feat" d="M62 162 C 56 172 57 192 63 206"/>`;
  const zoneLayer = zones ? `
    <defs>
      <clipPath id="${id}h"><path d="${head}"/></clipPath>
    </defs>
    <g clip-path="url(#${id}h)">
      <rect class="zone z-forehead" data-zone="forehead" x="0" y="0" width="300" height="126"/>
      <rect class="zone z-cheek" data-zone="cheek" x="0" y="180" width="300" height="88"/>
      <rect class="zone z-jaw" data-zone="jaw" x="0" y="268" width="300" height="100"/>
    </g>
    <path class="zone z-jaw" data-zone="jaw" d="M110 330 L106 420 L194 420 L190 330 Q170 348 150 348 Q130 348 110 330 Z"/>
    <ellipse class="zone z-eye" data-zone="eye" cx="116" cy="155" rx="30" ry="25"/>
    <ellipse class="zone z-eye" data-zone="eye" cx="184" cy="155" rx="30" ry="25"/>` : "";
  const dot = (p, x) => {
    const right = x > 150, mid = !p.bilateral;
    const [lx, ly, anchor, onRight, ex, ey] = p.lab || [mid ? x + 9 : x - 9, p.y + 3.5, mid ? "start" : "end", 0];
    const showLabel = labels && (mid || right === !!onRight);
    return `<g class="pt" data-code="${esc(p.code)}" tabindex="0" role="button" aria-label="${esc(p.code + " " + p.pinyin)}">
      <circle class="hit" cx="${x}" cy="${p.y}" r="12"/>
      ${showLabel && ex != null ? `<line class="lead" x1="${x}" y1="${p.y}" x2="${ex}" y2="${ey}"/>` : ""}
      <circle class="dot" cx="${x}" cy="${p.y}" r="5"/>
      ${showLabel ? `<text x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(p.code)}</text>` : ""}
    </g>`;
  };
  const dots = points.map(p => dot(p, p.x) + (p.bilateral ? dot(p, 300 - p.x) : "")).join("");
  return `<svg viewBox="2 30 296 392" role="img" aria-label="Front view of a face with acupoints">
    <path class="skin" d="M110 330 L106 422 L194 422 L190 330 Z"/>
    <path class="feat" d="M143 374 Q150 366 157 374"/>
    ${ear}${mir(ear)}
    <path class="skin" d="${head}"/>
    ${zoneLayer}
    <path class="soft" d="M80 104 Q84 74 112 66 Q150 58 188 66 Q216 74 220 104"/>
    ${halfFeat}${mir(halfFeat)}
    <path class="soft" d="M134 306 Q150 300 166 306"/>
    ${dots}
  </svg>`;
}
function bindFace(el, onPick, onHover) {
  el.addEventListener("click", e => { const g = e.target.closest(".pt"); if (g) onPick(g.dataset.code); });
  el.addEventListener("keydown", e => {
    const g = e.target.closest(".pt");
    if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onPick(g.dataset.code); }
  });
  if (onHover) {
    el.addEventListener("pointerover", e => { const g = e.target.closest(".pt"); onHover(g ? g.dataset.code : null); });
    el.addEventListener("focusin", e => { const g = e.target.closest(".pt"); if (g) onHover(g.dataset.code); });
    el.addEventListener("pointerleave", () => onHover(null));
  }
}
const markFace = (el, fn) => el.querySelectorAll(".pt").forEach(g => fn(g, g.dataset.code));

/* ---------- Routing ---------- */
const VIEWS = ["home", "acupoints", "zones", "safety", "study"];
let pendingPoint = null;
function route() {
  const h = location.hash.slice(1);
  const v = VIEWS.includes(h) ? h : "home";
  document.querySelectorAll(".view").forEach(s => s.hidden = s.dataset.view !== v);
  document.querySelectorAll(".nav a").forEach(a => a.getAttribute("href") === "#" + v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (pendingPoint && v === "acupoints") { const c = pendingPoint; pendingPoint = null; requestAnimationFrame(() => selectPoint(c)); }
  else window.scrollTo(0, 0);
  if (v === "study") renderStudy();
}
addEventListener("hashchange", route);
const goPoint = code => { pendingPoint = code; filter.region = "all"; filter.q = ""; $("#search").value = ""; renderPoints(); if (location.hash === "#acupoints") route(); else location.hash = "acupoints"; };

/* ---------- Home ---------- */
const homeFace = $("#home-face");
homeFace.innerHTML = faceSVG();
bindFace(homeFace, goPoint, code => {
  const p = byCode[code];
  $("#home-cap").textContent = p ? `${p.code} · ${p.pinyin} (${p.english}) · ${regionName(p.region)}` : "Front view · dots on both sides are bilateral points";
});
$("#home-regions").innerHTML = R.map(r => `<a class="chip" href="#acupoints" data-region="${r.id}">${r.name} <span style="color:var(--muted);margin-left:6px">${P.filter(p => p.region === r.id).length}</span></a>`).join("");
$("#home-regions").addEventListener("click", e => { const a = e.target.closest("[data-region]"); if (a) { filter.region = a.dataset.region; renderPoints(); } });

/* ---------- Acupoints ---------- */
const filter = { region: "all", q: "" };
const pointsFace = $("#points-face");
pointsFace.innerHTML = faceSVG();
bindFace(pointsFace, code => selectPoint(code));
$("#region-filter").innerHTML = [{ id: "all", short: "All" }, ...R].map(r => `<button class="chip" data-region="${r.id}" aria-pressed="false">${r.short}</button>`).join("");
$("#region-filter").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { filter.region = b.dataset.region; renderPoints(); } });
$("#search").addEventListener("input", e => { filter.q = e.target.value.trim().toLowerCase(); renderPoints(); });

const cardHTML = p => `
  <article class="card" id="pt-${esc(p.code)}">
    <header>
      <div><div class="code">${esc(p.code)}</div><div class="pname">${esc(p.pinyin)} <em>· ${esc(p.english)}</em></div></div>
      <span class="tag">${p.bilateral ? "Bilateral" : "Midline"}</span>
    </header>
    <dl>
      <div><dt>Standard location</dt><dd>${esc(p.loc)}</dd></div>
      <div><dt>How to find it</dt><dd>${esc(p.landmark)}</dd></div>
      <div><dt>Cosmetic &amp; TCM function</dt><dd>${esc(p.fn)}</dd></div>
      <div class="needle"><b>Angle</b><span>${esc(p.angle)}</span><b>Depth</b><span>${esc(p.depth)}</span></div>
      <div class="caution"><strong>Safety:</strong> ${esc(p.caution)}</div>
    </dl>
  </article>`;
const matches = p => (filter.region === "all" || p.region === filter.region) &&
  (!filter.q || [p.code, p.pinyin, p.english, p.loc, p.landmark, p.fn].join(" ").toLowerCase().includes(filter.q));

function renderPoints() {
  document.querySelectorAll("#region-filter .chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.region === filter.region));
  const html = R.map(r => {
    const list = P.filter(p => p.region === r.id && matches(p));
    return list.length ? `<div class="region-title"><h2>${r.name}</h2><span>${list.length} point${list.length > 1 ? "s" : ""}</span></div><div class="cards">${list.map(cardHTML).join("")}</div>` : "";
  }).join("");
  $("#cards").innerHTML = html || `<p class="empty">No points match that search. Try a code like ST2 or a word like "eyebrow".</p>`;
  markFace(pointsFace, (g, c) => g.classList.toggle("dim", !matches(byCode[c])));
}
function selectPoint(code) {
  if (!matches(byCode[code])) { filter.region = "all"; filter.q = ""; $("#search").value = ""; renderPoints(); }
  markFace(pointsFace, (g, c) => g.classList.toggle("sel", c === code));
  const card = document.getElementById("pt-" + code);
  if (!card) return;
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  card.classList.add("flash");
  setTimeout(() => card.classList.remove("flash"), 1800);
}
renderPoints();

/* ---------- Zones ---------- */
const zonesFace = $("#zones-face");
zonesFace.innerHTML = faceSVG({ zones: true, labels: false });
zonesFace.classList.add("zones", "nolabels");
bindFace(zonesFace, goPoint);
$("#zones-list").innerHTML = ZONES.map(z => `
  <article class="zone-card" data-zone="${z.id}" style="--zc:${z.color}" tabindex="0">
    <h2>${regionName(z.id)}</h2>
    <div class="zone-grid">
      <div><h4>Key muscles</h4><p>${z.muscles}</p></div>
      <div><h4>Channels passing through</h4><p>${z.channels}</p></div>
      <div><h4>Common concerns</h4><ul>${z.concerns.map(c => `<li>${c}</li>`).join("")}</ul></div>
      <div><h4>Approach</h4><p>${z.approach}</p></div>
    </div>
    <div class="pt-links">${z.points.map(c => `<a href="#acupoints" data-code="${c}" title="${esc(byCode[c].pinyin)}">${c} · ${esc(byCode[c].pinyin)}</a>`).join("")}</div>
  </article>`).join("");
const lightZone = id => {
  zonesFace.querySelectorAll(".zone").forEach(z => z.classList.toggle("on", z.dataset.zone === id));
  document.querySelectorAll(".zone-card").forEach(c => c.classList.toggle("on", c.dataset.zone === id));
  markFace(zonesFace, (g, c) => g.classList.toggle("dim", !!id && byCode[c].region !== id));
};
$("#zones-list").addEventListener("pointerover", e => { const c = e.target.closest(".zone-card"); if (c) lightZone(c.dataset.zone); });
$("#zones-list").addEventListener("focusin", e => { const c = e.target.closest(".zone-card"); if (c) lightZone(c.dataset.zone); });
$("#zones-list").addEventListener("pointerleave", () => lightZone(null));
$("#zones-list").addEventListener("click", e => { const a = e.target.closest("a[data-code]"); if (a) { e.preventDefault(); goPoint(a.dataset.code); } });

/* ---------- Safety ---------- */
const STOP = [
  ["Pregnancy", "Especially the first trimester. Many practitioners avoid cosmetic treatment entirely until after birth."],
  ["Bleeding disorders or anticoagulants", "Warfarin, heparin and similar drugs greatly raise bruising and bleeding risk."],
  ["Active skin infection or broken skin", "Cold sores, active acne cysts, eczema flares, rashes or open wounds in the area."],
  ["Acute migraine or severe headache", "Treat once the episode has passed."],
  ["Uncontrolled high blood pressure", "Facial work can trigger headaches; wait until it is managed."],
  ["Recent fillers, Botox or facial surgery", "Commonly wait 2 to 4 weeks after injectables and until fully healed after surgery. Do not needle into filler."],
  ["Acute illness, fever or flu", "Reschedule until the person is well."],
  ["Keloid tendency or metal allergy", "Check history; consider gold-plated or alternative needles if a nickel allergy is reported."]
];
const CAUTION = [
  ["Diabetes", "Slower healing and higher infection risk; keep technique very clean."],
  ["Immune suppression", "Raised infection risk; consider whether to treat."],
  ["Severe allergies or eczema", "Skin may react; test a few points first."],
  ["Bell's palsy, acute phase", "Treat gently and only with proper training."],
  ["Pacemaker", "No electro-acupuncture."],
  ["Needle anxiety or fainting history", "Treat lying down; start with a few body points."]
];
const DANGER = [
  ["BL1, ST1", "Orbit", "Bleeding behind the eye, black eye. Often acupressure only."],
  ["ST9", "Carotid artery and carotid sinus", "Drop in blood pressure or fainting. Never both sides together; often not needled."],
  ["ST5", "Facial artery", "Palpate the pulse and needle beside it."],
  ["EX-HN5, ST8, SI19", "Superficial temporal artery", "Bruising; check for a pulse before insertion."],
  ["ST2", "Infraorbital foramen", "Nerve irritation if needled deep into the foramen."],
  ["GB1, TE23, BL2", "Thin periorbital skin", "Bruising; direct away from the eye and press after removal."]
];
const STEPS = [
  "Screen every time: health changes, medications, recent cosmetic procedures, pregnancy.",
  "Use body points first (for example LI4, ST36, SP6) to ground the treatment and reduce facial flushing.",
  "Choose fine, short needles: commonly 0.12 to 0.16 mm gauge, 13 to 15 mm long, for the face.",
  "Clean technique: wash hands, single-use sterile needles, clean skin; avoid needling through makeup.",
  "Insert shallow and mostly transverse on the face. Avoid strong lifting, thrusting or twisting.",
  "Palpate arteries before needling near the temple, jaw and neck.",
  "On removal, press each point with dry cotton for a few seconds, longer around the eyes.",
  "Tell the person to expect possible small bruises, and to skip heavy exercise, saunas and new skincare for the rest of the day."
];
$("#safety-content").innerHTML = `
  <section class="safe-block"><h2>Do not treat</h2><p class="meta">Absolute or strong contraindications for facial cosmetic work.</p>
    <div class="list-grid">${STOP.map(([a, b]) => `<div class="item stop"><b>${a}</b><span>${b}</span></div>`).join("")}</div></section>
  <section class="safe-block"><h2>Treat with care</h2>
    <div class="list-grid">${CAUTION.map(([a, b]) => `<div class="item"><b>${a}</b><span>${b}</span></div>`).join("")}</div></section>
  <section class="safe-block"><h2>Points that need extra care</h2>
    <table class="danger stack"><thead><tr><th>Point</th><th>Structure</th><th>Risk and what to do</th></tr></thead>
    <tbody>${DANGER.map(r => `<tr>${r.map((c, i) => `<td data-l="${["Point", "Structure", "Risk"][i]}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table></section>
  <section class="safe-block"><h2>Session checklist</h2><ol class="steps">${STEPS.map(s => `<li>${s}</li>`).join("")}</ol></section>`;

/* ---------- Study ---------- */
const S = window.claude?.hot?.data?.study || {
  mode: "cards", region: "all",
  fc: { order: null, i: 0, flipped: false, dir: "code" },
  quiz: null
};
window.claude?.hot?.snapshot?.(() => ({ study: S }));
let known = new Set(store.get("fca-known", []));
let best = store.get("fca-best", null);

$("#study-region").innerHTML = `<option value="all">All regions</option>` + R.map(r => `<option value="${r.id}">${r.name}</option>`).join("");
$("#study-region").value = S.region;
$("#study-region").addEventListener("change", e => { S.region = e.target.value; S.fc = { order: null, i: 0, flipped: false, dir: S.fc.dir }; S.quiz = null; renderStudy(); });
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => { S.mode = t.dataset.mode; renderStudy(); }));
const pool = () => P.filter(p => S.region === "all" || p.region === S.region);

function renderStudy() {
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.mode === S.mode));
  S.mode === "cards" ? renderCards() : renderQuiz();
}

/* Flashcards */
function renderCards() {
  const deck = pool();
  if (!S.fc.order || S.fc.order.some(c => !byCode[c]) || S.fc.order.length !== deck.length) S.fc.order = deck.map(p => p.code);
  const n = S.fc.order.length, i = Math.min(S.fc.i, n - 1), p = byCode[S.fc.order[i]];
  const k = deck.filter(d => known.has(d.code)).length;
  const front = S.fc.dir === "code"
    ? `<div class="big">${esc(p.code)}</div><div class="sub">${esc(p.pinyin)}</div><div class="tap">Where is it, and what does it do? Tap or press Space to flip.</div>`
    : `<div class="q-kind">Which point is this?</div><div class="sub" style="font-family:var(--serif);font-size:22px;line-height:1.35">${esc(p.loc)}</div><div class="tap">Tap or press Space to flip.</div>`;
  $("#study-area").innerHTML = `
    <div class="study-grid">
      <div>
        <div class="dir" role="group" aria-label="Card direction">
          <button class="chip" data-dir="code" aria-pressed="${S.fc.dir === "code"}">Code → location</button>
          <button class="chip" data-dir="loc" aria-pressed="${S.fc.dir === "loc"}">Location → code</button>
        </div>
        <div class="flash-wrap">
          <button class="flashcard ${S.fc.flipped ? "flipped" : ""}" id="fc" aria-label="Flashcard, press to flip">
            <div class="side front">${front}</div>
            <div class="side back">
              <div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin-bottom:12px">
                <span class="code">${esc(p.code)}</span><span class="tag">${regionName(p.region)}</span>
              </div>
              <div class="pname" style="margin:-4px 0 12px">${esc(p.pinyin)} <em>· ${esc(p.english)}</em></div>
              <dl>
                <div><dt>Location</dt><dd>${esc(p.loc)}</dd></div>
                <div><dt>Function</dt><dd>${esc(p.fn)}</dd></div>
                <div><dt>Needling</dt><dd>${esc(p.angle)} ${esc(p.depth)}.</dd></div>
              </dl>
            </div>
          </button>
        </div>
        <div class="fc-controls">
          <div class="group">
            <button class="btn" id="fc-prev" aria-label="Previous card">← Prev</button>
            <button class="btn" id="fc-next" aria-label="Next card">Next →</button>
          </div>
          <div class="group">
            <button class="btn again" id="fc-again">Still learning</button>
            <button class="btn good" id="fc-know">I know it</button>
          </div>
        </div>
        <div class="fc-controls">
          <span class="meta">Card ${i + 1} of ${n}${known.has(p.code) ? " · marked as known" : ""}</span>
          <div class="group">
            <button class="btn" id="fc-shuffle">Shuffle</button>
            <button class="btn" id="fc-unknown">Only cards I am learning</button>
          </div>
        </div>
      </div>
      <aside class="side-panel">
        <div class="face nolabels" id="fc-face">${faceSVG({ points: [p], labels: false })}</div>
        <p class="meta">${S.fc.flipped ? "Here it is on the face." : "Flip the card to see it on the face."}</p>
        <div class="progress" aria-hidden="true"><i style="width:${(k / deck.length) * 100}%"></i></div>
        <p class="meta">${k} of ${deck.length} known in this set</p>
      </aside>
    </div>`;
  const f = $("#fc-face svg .pt"); if (f) f.closest("svg").querySelectorAll(".pt").forEach(g => g.style.visibility = S.fc.flipped ? "visible" : "hidden");
  const go = d => { S.fc.i = (i + d + n) % n; S.fc.flipped = false; renderCards(); };
  $("#fc").onclick = () => { S.fc.flipped = !S.fc.flipped; renderCards(); $("#fc").focus(); };
  $("#fc-prev").onclick = () => go(-1);
  $("#fc-next").onclick = () => go(1);
  $("#fc-know").onclick = () => { known.add(p.code); store.set("fca-known", [...known]); go(1); };
  $("#fc-again").onclick = () => { known.delete(p.code); store.set("fca-known", [...known]); go(1); };
  $("#fc-shuffle").onclick = () => { S.fc.order = shuffle(S.fc.order); S.fc.i = 0; S.fc.flipped = false; renderCards(); };
  $("#fc-unknown").onclick = () => {
    const rest = deck.filter(d => !known.has(d.code)).map(d => d.code);
    if (!rest.length) { known = new Set([...known].filter(c => !deck.some(d => d.code === c))); store.set("fca-known", [...known]); S.fc.order = deck.map(d => d.code); }
    else S.fc.order = shuffle(rest).concat(deck.filter(d => known.has(d.code)).map(d => d.code));
    S.fc.i = 0; S.fc.flipped = false; renderCards();
  };
  document.querySelectorAll(".dir .chip").forEach(b => b.onclick = () => { S.fc.dir = b.dataset.dir; S.fc.flipped = false; renderCards(); });
}
addEventListener("keydown", e => {
  if (location.hash !== "#study" || S.mode !== "cards" || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") $("#fc-next")?.click();
  else if (e.key === "ArrowLeft") $("#fc-prev")?.click();
  else if (e.key === " " && e.target.id !== "fc" && !e.target.closest("button")) { e.preventDefault(); $("#fc")?.click(); }
});

/* Quiz */
const KINDS = ["loc2code", "code2loc", "map2code"];
function newQuiz() {
  const list = shuffle(pool()).slice(0, Math.min(10, pool().length));
  return { qs: list.map(p => makeQ(p)), i: 0, score: 0, picked: null, missed: [] };
}
function makeQ(p) {
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  let others = pool().filter(o => o.code !== p.code);
  if (others.length < 3) others = P.filter(o => o.code !== p.code);
  const opts = shuffle([p, ...shuffle(others).slice(0, 3)]).map(o => o.code);
  return { code: p.code, kind, opts };
}
function renderQuiz() {
  if (!S.quiz) S.quiz = newQuiz();
  const Q = S.quiz, total = Q.qs.length;
  if (Q.i >= total) return renderResult();
  const q = Q.qs[Q.i], p = byCode[q.code], done = Q.picked !== null;
  const prompt = {
    loc2code: ["Name the point", esc(p.loc)],
    code2loc: ["Where is it?", `${esc(p.code)} · ${esc(p.pinyin)}`],
    map2code: ["Name the highlighted point", "Which point is marked on the face?"]
  }[q.kind];
  const optText = c => q.kind === "code2loc" ? esc(byCode[c].loc) : `<b>${esc(c)}</b> &nbsp;${esc(byCode[c].pinyin)}`;
  $("#study-area").innerHTML = `
    <div class="study-grid">
      <div class="q-card">
        <div class="q-kind">Question ${Q.i + 1} of ${total} · ${prompt[0]}</div>
        <p class="q-prompt">${prompt[1]}</p>
        <div class="opts">${q.opts.map(c => `<button class="opt ${done && c === q.code ? "right" : ""} ${done && c === Q.picked && c !== q.code ? "wrong" : ""}" data-c="${esc(c)}" ${done ? "disabled" : ""}>${optText(c)}</button>`).join("")}</div>
        ${done ? `<div class="feedback ${Q.picked === q.code ? "" : "no"}" role="status">
          <strong>${Q.picked === q.code ? "Correct." : "Not quite."}</strong> ${esc(p.code)} (${esc(p.pinyin)}) is ${esc(p.landmark.charAt(0).toLowerCase() + p.landmark.slice(1))}</div>` : ""}
        <div class="q-foot">
          <span class="meta">Score ${Q.score} / ${Q.i + (done ? 1 : 0)}</span>
          ${done ? `<button class="btn primary" id="q-next">${Q.i + 1 < total ? "Next question" : "See results"}</button>` : `<button class="btn" id="q-restart">Restart</button>`}
        </div>
      </div>
      <aside class="side-panel">
        <div class="face nolabels" id="q-face">${faceSVG({ labels: false })}</div>
        <p class="meta">${q.kind === "map2code" ? "Find the highlighted dot." : done ? "The answer is marked on the face." : "The answer appears here after you choose."}</p>
        <div class="score" style="justify-content:center;margin-top:12px">
          <div><b>${Q.score}</b>Correct</div>
          <div><b>${best ? best : "–"}</b>Best %</div>
        </div>
      </aside>
    </div>`;
  const show = q.kind === "map2code" || done;
  markFace($("#q-face"), (g, c) => { g.classList.toggle("quiz", show && c === q.code); g.classList.toggle("dim", !(show && c === q.code)); });
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    Q.picked = b.dataset.c;
    if (Q.picked === q.code) Q.score++; else Q.missed.push(q.code);
    renderQuiz(); $("#q-next")?.focus();
  });
  $("#q-next") && ($("#q-next").onclick = () => { Q.i++; Q.picked = null; renderQuiz(); });
  $("#q-restart") && ($("#q-restart").onclick = () => { S.quiz = null; renderQuiz(); });
}
function renderResult() {
  const Q = S.quiz, pct = Math.round((Q.score / Q.qs.length) * 100);
  if (best === null || pct > best) { best = pct; store.set("fca-best", best); }
  const missed = [...new Set(Q.missed)];
  $("#study-area").innerHTML = `
    <div class="q-card result">
      <div class="big">${pct}%</div>
      <p class="q-prompt" style="margin-top:12px">${Q.score} of ${Q.qs.length} correct. ${pct >= 80 ? "Lovely work." : pct >= 50 ? "Good progress, keep going." : "A great start. Review the cards and try again."}</p>
      <p class="meta">Best score: ${best}%</p>
      ${missed.length ? `<div class="missed"><h3>Review these</h3><div class="pt-links">${missed.map(c => `<a href="#acupoints" data-code="${esc(c)}">${esc(c)} · ${esc(byCode[c].pinyin)}</a>`).join("")}</div></div>` : ""}
      <div class="cta" style="justify-content:center;margin-top:24px"><button class="btn primary" id="q-again">New quiz</button></div>
    </div>`;
  $("#q-again").onclick = () => { S.quiz = null; renderQuiz(); };
  $("#study-area .missed")?.addEventListener("click", e => { const a = e.target.closest("a[data-code]"); if (a) { e.preventDefault(); goPoint(a.dataset.code); } });
}

route();
}
