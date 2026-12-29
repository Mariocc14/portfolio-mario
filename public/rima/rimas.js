import { createFinder } from "/rima/finder.js?v=19e8cd93";

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const STEP = 40, input = $("#word"), found = $("#found"), count = $("#count");

/* Medición anónima: visitas y botones. Nunca se envía la palabra que se busca. */
const id = crypto.randomUUID?.() ?? String(Math.random());
/* Abrir cualquier página con ?no-contar deja de contar las visitas de ese navegador. */
const uncounted = (() => { try { if (new URLSearchParams(location.search).has("no-contar")) localStorage.setItem("rima-no-contar", "1"); return localStorage.getItem("rima-no-contar") === "1"; } catch { return false; } })();
function track(event, props = {}) {
  if (uncounted || !/marioclv\.com$/.test(location.hostname)) return;
  fetch("https://eu.i.posthog.com/i/v0/e/", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({
    api_key: "phc_QPwTqqZbVEIwjiRz7bRvM2W8PXmBEgyjpIjHLq0zJQH", event, distinct_id: id,
    properties: { $process_person_profile: false, site: "rima", lang: "es", $current_url: location.origin + location.pathname, $pathname: location.pathname, $host: location.hostname, $referrer: document.referrer || "$direct", utm_source: new URLSearchParams(location.search).get("utm_source"), ...props } }) }).catch(() => {});
}
track("$pageview");
document.querySelectorAll("[data-cta]").forEach((a) => a.addEventListener("click", () => track("cta_clicked", { button_name: a.dataset.cta })));

let find = null, size = 0, searched = false;
const asked = new URLSearchParams(location.search).get("p");
if (asked) input.value = asked.slice(0, 80);

function group(name, words) {
  const chips = el("div", { className: "chips" }), box = el("section", { className: "grp" }, el("h2", { className: "rh", textContent: `${name} (${words.length})` }), chips);
  let shown = 0;
  const more = el("button", { type: "button", className: "txt", onclick: () => add(true) });
  const add = (focus) => {
    const next = words.slice(shown, shown + STEP).map((w) => el("button", { type: "button", className: "chip", textContent: w, onclick: () => go(w) }));
    chips.append(...next); shown += next.length;
    if (focus) next[0]?.focus();
    more.textContent = `Ver más (${words.length - shown})`;
    if (shown >= words.length) more.remove(); else box.append(more);
  };
  add(false);
  return box;
}
function render() {
  if (!find) return;
  const r = find(input.value, size), key = $("#key");
  key.hidden = !r;
  if (!r) { count.textContent = "Escribe una palabra para ver sus rimas."; found.replaceChildren(); return; }
  key.textContent = `-${r.ending}`;
  count.textContent = r.full.length + r.vowels.length ? `Rimas con «${r.word}», de ${r.syllables} ${r.syllables === 1 ? "sílaba" : "sílabas"}` : size ? "Con esas sílabas no hay rimas. Prueba con todas." : "No encuentro rimas. Prueba con otra palabra.";
  found.replaceChildren(...[["Consonantes", r.full], ["Asonantes", r.vowels]].filter(([, w]) => w.length).map(([n, w]) => group(n, w)));
}
function go(w) {
  input.value = w; render(); link();
  $("#tool").scrollIntoView({ block: "start" }); input.focus({ preventScroll: true });
  used();
}
const link = () => { const w = input.value.trim(); history.replaceState(null, "", w ? `?p=${encodeURIComponent(w)}` : location.pathname); };
const used = () => { if (!searched) { searched = true; track("rhyme_search_used"); } };

let wait;
input.addEventListener("input", () => { render(); used(); clearTimeout(wait); wait = setTimeout(link, 600); });
$("#search").addEventListener("submit", (e) => { e.preventDefault(); render(); link(); input.blur(); });
document.querySelectorAll("[data-size]").forEach((b) => b.addEventListener("click", () => {
  size = +b.dataset.size;
  document.querySelectorAll("[data-size]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  render();
}));
document.querySelectorAll("[data-word]").forEach((b) => b.addEventListener("click", () => go(b.dataset.word)));

try {
  const res = await fetch(document.body.dataset.words);
  if (!res.ok) throw new Error(res.status);
  find = createFinder((await res.text()).trim().split("\n"));
  render();
} catch {
  count.textContent = "No se ha podido cargar el diccionario. Recarga la página.";
}
