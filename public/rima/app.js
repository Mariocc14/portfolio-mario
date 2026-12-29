import { analyse, detect, lastWord, rhyme, suggest } from "/rima/engine.js?v=069c24be";

const T = JSON.parse(document.getElementById("t").textContent);
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const icon = (d, size = 18) => { const s = document.createElement("span"); s.style.display = "grid"; s.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`; return s; };
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);

/* Medición anónima: visitas y qué botones se usan. Nunca se envía nada de lo que se escribe. */
const id = crypto.randomUUID?.() ?? String(Math.random());
/* Abrir cualquier página con ?no-contar deja de contar las visitas de ese navegador. */
const uncounted = (() => { try { if (new URLSearchParams(location.search).has("no-contar")) localStorage.setItem("rima-no-contar", "1"); return localStorage.getItem("rima-no-contar") === "1"; } catch { return false; } })();
function track(event, props = {}) {
  if (uncounted || !/marioclv\.com$/.test(location.hostname)) return;
  fetch("https://eu.i.posthog.com/i/v0/e/", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({
    api_key: "phc_QPwTqqZbVEIwjiRz7bRvM2W8PXmBEgyjpIjHLq0zJQH", event, distinct_id: id,
    properties: { $process_person_profile: false, site: "rima", lang: T.lang, $current_url: location.origin + location.pathname, $pathname: location.pathname, $host: location.hostname, $referrer: document.referrer || "$direct", utm_source: new URLSearchParams(location.search).get("utm_source"), ...props } }) }).catch(() => {});
}
track("$pageview");
document.querySelectorAll("[data-cta]").forEach((a) => a.addEventListener("click", () => track("cta_clicked", { button_name: a.dataset.cta })));

/* ---------- Editor ---------- */
const KEY = "rima-web-" + T.lang;
const blank = () => ({ idea: "", active: 0, sections: [{ kind: "verse", lines: [] }] });
const example = () => structuredClone(T.example);
let state, undo = null, step = 0, showing = true, usedOnce = false;
try { state = JSON.parse(localStorage.getItem(KEY)); } catch { /* sin almacenamiento */ }
if (!Array.isArray(state?.sections) || !state.sections.length || !state.sections.every((s) => Array.isArray(s.lines) && T.kinds[s.kind])) state = example();
state.active = Math.min(Math.max(0, state.active | 0), state.sections.length - 1);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* modo privado */ } };
const used = () => { if (!usedOnce) { usedOnce = true; track("demo_used"); } };

const song = $("#song"), idea = $("#idea"), draft = $("#draft"), ask = $("#ask"), words = $("#words"), rhymeBtn = $("#rhymes"), send = $("#send"), live = $("#live");
const lang = () => detect(state.sections.flatMap((s) => s.lines), T.lang);
const section = () => state.sections[state.active];
const title = (s) => { const same = state.sections.filter((x) => x.kind === s.kind); return T.kinds[s.kind] + (same.length > 1 ? " " + (same.indexOf(s) + 1) : ""); };
const scheme = (bars) => bars.map((b) => String.fromCharCode(65 + Math.min(b.group, 25))).join("");
const color = (g) => `var(--r${g % 6})`;

function fit(t) { if (!CSS.supports("field-sizing", "content")) { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; } }

function paint(sec, node) {
  const bars = analyse(sec.lines, lang());
  $(".sech span", node).textContent = bars.length ? `${bars.length} · ${scheme(bars)}` : "";
  node.querySelectorAll(".line").forEach((row, i) => {
    const b = bars[i], text = b.text.toLowerCase().replaceAll("’", "'");
    const bub = $(".bub", row);
    bub.textContent = b.syllables; bub.style.setProperty("--c", color(b.group));
    bub.title = fill(T.syl, { n: b.syllables });
    $(".lab", row).textContent = b.label;
    const note = T.cliches.find(([p]) => text.includes(p));
    $(".note", row).textContent = note ? note[1] : ""; $(".note", row).hidden = !note;
  });
}

function render() {
  idea.value = state.idea; fit(idea);
  song.replaceChildren(...state.sections.map((sec, si) => {
    const head = el("button", { type: "button", className: "sech", onclick: () => { state.active = si; step = 0; save(); render(); draft.focus(); } }, title(sec), el("span"));
    head.setAttribute("aria-pressed", si === state.active);
    const node = el("div", { className: "sec" + (si === state.active ? " on" : "") }, head);
    sec.lines.forEach((text, i) => {
      const t = el("textarea", { value: text, rows: 1, spellcheck: false });
      t.setAttribute("aria-label", fill(T.lineN, { n: i + 1 }));
      t.oninput = () => { sec.lines[i] = t.value = t.value.replace(/\n/g, " "); fit(t); state.sections.forEach((s, k) => paint(s, song.children[k])); coach(); save(); used(); undo = null; };
      t.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); draft.focus(); } };
      t.onblur = () => { if (!t.value.trim() && sec.lines[i] === t.value) { sec.lines.splice(i, 1); save(); setTimeout(render); } };
      const del = el("button", { type: "button", className: "x", title: T.del, onmousedown: (e) => e.preventDefault(), onclick: () => { sec.lines.splice(i, 1); save(); render(); draft.focus({ preventScroll: true }); } }, icon("M5 5l10 10M15 5L5 15", 16));
      del.setAttribute("aria-label", fill(T.delN, { n: i + 1 }));
      node.append(el("div", { className: "line" }, el("span", { className: "bub" }), t, el("span", { className: "lab" }), del, el("p", { className: "note", hidden: true })));
    });
    return node;
  }));
  state.sections.forEach((s, k) => paint(s, song.children[k]));
  song.querySelectorAll("textarea").forEach(fit);
  draft.placeholder = fill(T.write, { s: title(section()).toLowerCase() });
  $("#clear").textContent = undo ? T.undo : T.clear;
  coach();
}

/* Las mismas reglas que el coach sin conexión de la app. */
function ideas(bars, lg) {
  const kind = section().kind;
  if (!bars.length) return [T.open[kind], T.openTip, ...T.q];
  const last = bars.at(-1), n = bars.length;
  let streak = 0; for (const b of bars.toReversed()) { if (b.key !== last.key) break; streak++; }
  const v = { r: last.label, n: streak };
  const tip = n === 1 ? T.tips.start : streak >= 3 ? T.tips.streak : streak === 2 ? (n % 4 === 0 ? T.tips.closed : T.tips.two) : T.tips.fresh;
  const pool = kind === "chorus" ? T.chorusQ : T.q, at = (n - 1) % pool.length;
  return [pool[at], fill(tip, v), ...pool.slice(at + 1), ...pool.slice(0, at)];
}
function coach() {
  const lg = lang(), lines = section().lines.filter((l) => l.trim()), bars = analyse(lines, lg), list = ideas(bars, lg);
  ask.textContent = list[step % list.length];
  const last = bars.at(-1), taken = new Set(lines.map((l) => lastWord(l, lg)));
  const found = last ? suggest(last.key, lg).filter((w) => !taken.has(w)).slice(0, 14) : [];
  rhymeBtn.hidden = !found.length;
  rhymeBtn.textContent = showing ? T.hide : T.suggest;
  rhymeBtn.setAttribute("aria-expanded", showing);
  words.hidden = !showing || !found.length;
  if (words.hidden) return;
  $("#wordsLabel").textContent = fill(T.wordsIn, { r: last.label });
  $("#wordList").replaceChildren(...found.map((w) => {
    const b = el("button", { type: "button", className: "chip", textContent: w, onclick: () => { draft.value = (draft.value.trimEnd() + " " + w).trimStart(); send.disabled = false; draft.focus(); } });
    b.style.setProperty("--c", color(last.group)); return b;
  }));
}

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = draft.value.trim();
  if (!text) return;
  section().lines.push(text); draft.value = ""; send.disabled = true; step = 0; undo = null; save(); render(); used();
  const b = analyse(section().lines, lang()).at(-1);
  live.textContent = `${fill(T.syl, { n: b.syllables })}, ${b.label}. ${ask.textContent}`;
});
draft.addEventListener("input", () => { send.disabled = !draft.value.trim(); });
idea.addEventListener("input", () => { state.idea = idea.value = idea.value.replace(/\n/g, " "); fit(idea); save(); });
idea.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); draft.focus(); } });
$("#next").addEventListener("click", () => { step++; coach(); live.textContent = ask.textContent; });
rhymeBtn.addEventListener("click", () => { showing = !showing; coach(); if (showing) track("rhymes_shown"); });
document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => { state.sections.push({ kind: b.dataset.add, lines: [] }); state.active = state.sections.length - 1; step = 0; save(); render(); draft.focus(); }));
$("#clear").addEventListener("click", () => {
  if (undo) { state = undo; undo = null; } else { undo = state; state = blank(); }
  step = 0; save(); render(); draft.focus();
});
$("#copy").addEventListener("click", async (e) => {
  const text = [state.idea, ...state.sections.filter((s) => s.lines.length).map((s) => `[${title(s)}]\n${s.lines.join("\n")}`)].filter(Boolean).join("\n\n");
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(text); b.textContent = T.copied; track("lyrics_copied"); } catch { b.textContent = T.copyFail; }
  setTimeout(() => { b.textContent = T.copy; }, 2000);
});
document.querySelectorAll('a[href="#escribir"],a[href="#write"]').forEach((a) => a.addEventListener("click", () => setTimeout(() => draft.focus({ preventScroll: true }), 500)));
render();
document.fonts?.ready.then(() => song.querySelectorAll("textarea").forEach(fit));

/* ---------- Pregunta grande ---------- */
const bigQ = $("#bigq"); let q = 0;
$("#another").addEventListener("click", () => {
  q = (q + 1) % T.big.length; bigQ.textContent = T.big[q];
  bigQ.classList.remove("in"); void bigQ.offsetWidth; bigQ.classList.add("in");
});

/* ---------- Buscador de rimas ---------- */
const word = $("#word");
let c = 0, searched = false;
function find() {
  const w = word.value.trim();
  const lg = w ? detect([w], T.lang) : T.lang, r = rhyme(w, lg), self = lastWord(w, lg);
  const list = r.key === "?" ? [] : suggest(r.key, lg).filter((x) => x !== self).slice(0, 36);
  const exact = lg === "es" ? list.filter((x) => rhyme(x, "es").end === r.end) : list, loose = list.filter((x) => !exact.includes(x));
  c = [...r.key].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  $("#key").textContent = r.key === "?" ? "" : r.label; $("#key").hidden = r.key === "?"; $("#key").style.setProperty("--c", color(c));
  $("#count").textContent = r.key === "?" ? T.typeWord : list.length ? "" : T.noRhymes;
  const chips = (ws) => el("div", { className: "chips" }, ...ws.map((x) => { const b = el("button", { type: "button", className: "chip", textContent: x, onclick: () => { word.value = x; find(); } }); b.style.setProperty("--c", color(c)); return b; }));
  const group = (name, ws) => el("div", { className: "grp" }, ...(name ? [el("p", { className: "small", textContent: name })] : []), chips(ws));
  $("#found").replaceChildren(...[[T.exact, exact], [T.loose, loose]].filter(([, ws]) => ws.length).map(([n, ws]) => group(lg === "es" ? n : "", ws)));
}
word.addEventListener("input", () => { find(); if (!searched) { searched = true; track("rhyme_search_used"); } });
find();
