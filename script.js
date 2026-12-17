/* Nothing to edit here. All details come from config.js */
const $ = s => document.querySelector(s), C = CONFIG;
const wa = (t = "") => `https://wa.me/${C.phone}${t ? `?text=${encodeURIComponent(t)}` : ""}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* basic info */
document.querySelectorAll("[data-c=name]").forEach(e => e.textContent = C.name);
document.title = C.name + " | Video Editor";
$("#tagline").textContent = C.tagline;
$("#yr").textContent = new Date().getFullYear();
const img = $("#myPhoto"); img.src = C.photo; img.onerror = () => img.parentElement.classList.add("empty");

/* contact links */
const hi = "Hello Shovan, I saw your portfolio and I'd like to talk about a video project.";
["#waBtn", "#cWa", "#fWa"].forEach(s => $(s).href = wa(hi));
["#callBtn", "#cCall", "#fCall"].forEach(s => $(s).href = "tel:+" + C.phone);
$("#cSms").href = "sms:+" + C.phone;
$("#cMail").href = "mailto:" + C.email;
$("#phoneTxt").textContent = "+" + C.phone.replace(/^(\d{2})(\d{5})(\d{5})$/, "$1 $2 $3");
$("#mailTxt").textContent = C.email;
["#igBtn", "#igBtn2", "#cIg"].forEach(s => $(s).href = C.instagram);
$("#quick").innerHTML = C.categories.slice(0, 5).map(c => `<a target="_blank" rel="noopener" href="${wa("Hello Shovan, I need a quote for: " + c)}">${esc(c)} quote</a>`).join("");

/* sections */
$("#pills").innerHTML = C.categories.map(c => `<span>${esc(c)}</span>`).join("");
$("#stats").innerHTML = C.stats.map(s => `<div><b data-n="${s[0]}" data-s="${s[1]}">0${s[1]}</b><span>${s[2]}</span></div>`).join("");
$("#aboutTxt").innerHTML = C.about.map(p => `<p>${esc(p)}</p>`).join("");
$("#tools").innerHTML = C.tools.map(t => `<span>${esc(t)}</span>`).join("");
$("#skills").innerHTML = C.skills.map(s => `<div>${esc(s[0])}<i style="--w:${s[1]}%"></i></div>`).join("");
$("#why-grid").innerHTML = C.why.map((s, i) => `<div class="tilt"><div class="n">0${i + 1}</div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join("");
$("#srv").innerHTML = C.services.map((s, i) => `<div class="tilt"><div class="n">0${i + 1}</div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join("");
$("#price").innerHTML = C.packages.map(p => `<div class="${p[3] ? "hot" : ""}"><h3>${esc(p[0])}</h3><div class="tg">${esc(p[1])}</div><ul>${p[2].map(f => `<li>${esc(f)}</li>`).join("")}</ul><a class="btn ${p[3] ? "pri" : ""}" target="_blank" rel="noopener" href="${wa("Hello Shovan, I'm interested in the " + p[0] + " package.")}">Get a quote</a></div>`).join("");
$("#rev").innerHTML = C.reviews.map(r => `<blockquote class="tilt"><div class="st">★★★★★</div><p>“${esc(r[0])}”</p><cite>${esc(r[1])}</cite><small>${esc(r[2])}</small></blockquote>`).join("");
$("#faqList").innerHTML = C.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");
$("#typeSel").innerHTML = C.categories.map(c => `<option>${esc(c)}</option>`).join("") + "<option>Other</option>";
const mq = C.services.map(s => `<span>${esc(s[0])}</span>`).join("");
$("#marq").innerHTML = mq + mq;

/* showreel */
if (C.showreel) {
  const s = $("#show"); s.hidden = false;
  s.innerHTML = `<img src="https://img.youtube.com/vi/${C.showreel}/maxresdefault.jpg" alt="Showreel">`;
  s.onclick = () => openLb({ type: "youtube", src: C.showreel });
}

/* work gallery + lightbox */
const cats = ["All", ...C.categories];
let shown = [], cur = 0;
$("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
function draw(cat) {
  shown = C.works.filter(w => cat === "All" || w.cat === cat);
  $("#grid").innerHTML = shown.map((w, i) => {
    const th = w.thumb || (w.type === "youtube" ? `https://img.youtube.com/vi/${w.src}/hqdefault.jpg` : "");
    return `<button class="card tilt${w.vertical ? " vt" : ""}" data-i="${i}"><div class="th">${th ? `<img src="${th}" alt="${esc(w.title)}" loading="lazy">` : ""}</div><div class="tx"><h3>${esc(w.title)}</h3><small>${esc(w.cat)}</small></div></button>`;
  }).join("") || `<p class="sub">Projects coming soon.</p>`;
}
draw("All");
$("#filters").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.remove("on"));
  b.classList.add("on"); draw(b.dataset.c);
};
function openLb(w) {
  const box = $("#lbBox"); box.classList.toggle("v", !!w.vertical);
  box.innerHTML = w.type === "youtube"
    ? `<iframe src="https://www.youtube.com/embed/${w.src}?autoplay=1&rel=0" allow="autoplay;fullscreen" allowfullscreen></iframe>`
    : `<video src="${w.src}" controls autoplay playsinline></video>`;
  $("#lb").classList.add("open");
}
$("#grid").onclick = e => { const c = e.target.closest(".card"); if (!c) return; cur = +c.dataset.i; openLb(shown[cur]); };
const step = d => { if (!shown.length) return; cur = (cur + d + shown.length) % shown.length; openLb(shown[cur]); };
const closeLb = () => { $("#lb").classList.remove("open"); $("#lbBox").innerHTML = ""; };
$("#lbx").onclick = closeLb; $("#lbp").onclick = () => step(-1); $("#lbn").onclick = () => step(1);
$("#lb").onclick = e => { if (e.target.id === "lb") closeLb(); };
addEventListener("keydown", e => { if (!$("#lb").classList.contains("open")) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* contact form: WhatsApp + email */
$("#form").onsubmit = async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const text = `New project request\nName: ${f.name}\nPhone: ${f.phone}\nVideo type: ${f.type}` + (f.date ? `\nDate: ${f.date}` : "") + (f.budget ? `\nBudget: ${f.budget}` : "") + `\nMessage: ${f.message}`;
  if (C.web3formsKey) {
    try {
      await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_key: C.web3formsKey, subject: "New portfolio message from " + f.name, ...f }) });
    } catch (_) {}
  }
  $("#msg").textContent = "Thank you! Opening WhatsApp...";
  window.open(wa(text), "_blank");
  e.target.reset();
};

/* mobile menu */
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#menu").onclick = e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); };

/* timecode */
let fr = 0;
setInterval(() => {
  fr++; const p = n => String(n).padStart(2, "0");
  $("#tc").textContent = `${p(Math.floor(fr / 86400) % 100)}:${p(Math.floor(fr / 3600) % 60)}:${p(Math.floor(fr / 24) % 60)}:${p(fr % 24)}`;
}, 42);

/* scroll progress, cursor glow, 3D tilt */
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#bar").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });
addEventListener("pointermove", e => {
  const g = $("#glow"); g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px";
  const t = e.target.closest && e.target.closest(".tilt");
  document.querySelectorAll(".tilt").forEach(x => { if (x !== t) { x.style.setProperty("--rx", "0deg"); x.style.setProperty("--ry", "0deg"); } });
  if (t && e.pointerType === "mouse") {
    const r = t.getBoundingClientRect();
    t.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg");
    t.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 8 + "deg");
  }
});

/* reveal, counters, skill bars */
function count(el) {
  const to = +el.dataset.n, sfx = el.dataset.s; let v = 0;
  const t = setInterval(() => { v += Math.max(1, Math.ceil(to / 40)); if (v >= to) { v = to; clearInterval(t); } el.textContent = v + sfx; }, 35);
}
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  x.target.classList.add("in"); x.target.querySelectorAll("[data-n]").forEach(count); io.unobserve(x.target);
}), { threshold: .15 });
document.querySelectorAll(".rv,.skills").forEach(e => io.observe(e));

/* preloader */
let n = 0;
const iv = setInterval(() => { n += 4; $("#preN").textContent = Math.min(n, 100); if (n >= 100) { clearInterval(iv); $("#pre").classList.add("off"); } }, 28);
setTimeout(() => $("#pre").classList.add("off"), 3000);
