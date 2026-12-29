/* Genera public/rima/ (landing, soporte y privacidad en español e inglés).
   Uso: node scripts/rima/build.mjs */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { APP_STORE_URL, MAIL, en, es } from "./copy.mjs";
import { createFinder } from "./finder.src.js";
import * as R from "./rimas.mjs";

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, "../../public/rima");
const SITE = "https://www.marioclv.com";
const read = (f) => readFile(join(here, f), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
await mkdir(out, { recursive: true });

const engine = (await read("engine.src.js")).replace("/*DATA*/{}", () => "");
const data = JSON.stringify(JSON.parse(await read("data.json")));
const engineJs = engine.replace("const D = ;", () => `const D = ${data};`);
await writeFile(join(out, "engine.js"), engineJs);
const v = (s) => createHash("sha1").update(s).digest("hex").slice(0, 8);
const app = (await read("app.src.js")).replace('"/rima/engine.js"', `"/rima/engine.js?v=${v(engineJs)}"`);
await writeFile(join(out, "app.js"), app);
const css = (await read("style.css")).replace(/\/\*.*?\*\//gs, "").replace(/\n+/g, "\n");
const { analyse } = await import(join(out, "engine.js"));

const FONTS = "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap";
const star = '<svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.5c.7 5 3.5 7.8 8.5 8.5-5 .7-7.8 3.5-8.5 8.5-.7-5-3.5-7.8-8.5-8.5 5-.7 7.8-3.5 8.5-8.5z"/></svg>';

function head(c, { title, desc, path, alt, ld = [], type = "website", extra = "" }) {
  const [esPath, enPath] = c.lang === "es" ? [path, alt] : [alt, path];
  return `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${path}">
${alt ? `<link rel="alternate" hreflang="es" href="${SITE}${esPath}">
<link rel="alternate" hreflang="en" href="${SITE}${enPath}">
<link rel="alternate" hreflang="x-default" href="${SITE}${enPath}">
` : ""}<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#fafaf7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111110" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Rima">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:locale" content="${c.locale}">
<meta property="og:image" content="${SITE}/rima/og-${c.lang}.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/rima/icon-64.png" type="image/png"><link rel="apple-touch-icon" href="/rima/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<style>${css}${extra}</style>
${ld.map((x) => `<script type="application/ld+json">${json({ "@context": "https://schema.org", ...x })}</script>`).join("\n")}
</head>`;
}

const header = (c, alt, home) => `<header class="wrap"><a class="mark" href="${c.path}" aria-label="Rima">rima</a>
<nav>${home ? c.nav.map(([t, h]) => `<a href="${h}">${t}</a>`).join("") : ""}<a class="lang" href="${alt}" hreflang="${c.lang === "es" ? "en" : "es"}" aria-label="${c.otherLabel}">${c.otherName}</a></nav></header>`;
const footer = (c) => `<footer><div class="wrap"><a class="mark" href="${c.path}" aria-label="Rima">rima</a><a href="${c.support[1]}">${c.support[0]}</a><a href="${c.privacy[1]}">${c.privacy[0]}</a><a href="${c.terms[1]}">${c.terms[0]}</a><a href="${c.refunds[1]}">${c.refunds[0]}</a><span>${c.by} <a href="/">Mario Calvo</a></span></div></footer>`;

const mailto = (c) => `mailto:${MAIL}?subject=${encodeURIComponent(c.mailSubject)}&amp;body=${encodeURIComponent(c.mailBody)}`;
const BADGE = "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store";
const store = (c, where) => APP_STORE_URL
  ? `<a class="store" data-cta="app_store_${where}" href="${APP_STORE_URL}"><picture><source media="(prefers-color-scheme: dark)" srcset="${BADGE}/white/${c.badge}"><img src="${BADGE}/black/${c.badge}" alt="${c.store}" height="48"${where === "hero" ? "" : ` loading="lazy"`} decoding="async"></picture></a>`
  : `<span class="soon">${c.soon} <a data-cta="notify_${where}" href="${mailto(c)}">${c.notify}</a></span>`;

function landing(c) {
  const bars = analyse(c.verse.map((l) => l.join(" ")), c.lang);
  const ld = [
    { "@type": "WebApplication", name: "Rima", url: SITE + c.path, description: c.desc, applicationCategory: "MusicApplication", operatingSystem: "Web", inLanguage: ["es", "en"], isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, image: `${SITE}/rima/icon-512.png`, author: { "@type": "Person", name: "Mario Calvo", url: SITE } },
    ...(APP_STORE_URL ? [{ "@type": "MobileApplication", name: "Rima: Componer Canciones", url: APP_STORE_URL, downloadUrl: APP_STORE_URL, applicationCategory: "MusicApplication", operatingSystem: "iOS 17", inLanguage: ["es", "en"], offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, image: `${SITE}/rima/icon-512.png`, author: { "@type": "Person", name: "Mario Calvo", url: SITE } }] : []),
    { "@type": "FAQPage", mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `${head(c, { title: c.title, desc: c.desc, path: c.path, alt: c.other, ld })}
<body>
<a class="skip" href="#${c.write}">${c.skip}</a>
${header(c, c.other, true)}
<main>
<section class="hero wrap">
<h1 class="verse">${bars.map((b, i) => { const order = [0, 2, 1, 3][i]; return `<span class="ln" style="--c:var(--r${b.group});--i:${order}"><i class="bub" aria-hidden="true">${b.syllables}</i><span>${esc(c.verse[i][0])} <mark>${esc(c.verse[i][1])}</mark></span><span class="lab" aria-hidden="true">${b.label}</span></span>`; }).join("\n")}</h1>
<div class="lead"><p>${c.lead}</p><div class="cta"><a class="btn" data-cta="write_hero" href="#${c.write}">${c.cta}</a>${store(c, "hero")}</div></div>
</section>

<section class="wrap" id="${c.write}" aria-labelledby="ed">
<h2 class="sr" id="ed">${c.edTitle}</h2>
<div class="sheet">
<div class="paper">
<textarea class="idea" id="idea" rows="1" aria-label="${c.idea}" placeholder="${c.idea}" autocomplete="off" maxlength="140">${esc(c.ui.example.idea)}</textarea>
<div class="bar"><button type="button" id="copy">${c.copy}</button><button type="button" id="clear">${c.clear}</button></div>
<div id="song"><noscript><p>${c.lang === "es" ? "El editor necesita JavaScript." : "The editor needs JavaScript."}</p></noscript></div>
<div class="add" role="group" aria-label="${c.addLabel}">${c.add.map(([k, t]) => `<button type="button" class="pill" data-add="${k}">+ ${t}</button>`).join("")}</div>
<form class="draft" id="form"><input id="draft" aria-label="${c.draft}" autocomplete="off" autocapitalize="sentences" enterkeyhint="send" maxlength="200"><button class="send" id="send" aria-label="${c.send}" disabled><svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16V4M5 9l5-5 5 5"/></svg></button></form>
</div>
<aside class="coach" aria-label="${c.coach}">
<div class="who"><i>${star}</i>${c.coach}</div>
<p class="ask" id="ask">${esc(c.ui.q[2])}</p>
<div class="acts"><button type="button" class="pill" id="next">${c.next}</button><button type="button" class="pill" id="rhymes" aria-expanded="false" aria-controls="words">${c.suggest}</button></div>
<div id="words" hidden><p class="small" id="wordsLabel" style="margin-bottom:10px"></p><div class="chips" id="wordList"></div></div>
<p class="small" style="margin-top:auto">${c.underApp}</p>
</aside>
</div>
<p class="small under">${c.under}</p><p class="sr" id="live" aria-live="polite"></p>
</section>

<section class="big"><div class="wrap">
<h2>${c.bigH}</h2>
<blockquote id="bigq" aria-live="polite">${esc(c.ui.big[0])}</blockquote>
<div class="row"><button type="button" class="btn" id="another" data-cta="another_question">${c.bigBtn}</button><p>${c.bigP}</p></div>
</div></section>

<section class="find wrap" id="${c.rhymesId}-tool"><span id="${c.rhymesId === "rhymes" ? "find" : c.rhymesId}" hidden></span>
<div><h2>${c.findH}</h2><p>${c.findP}</p>${c.findMore ? `<p><a href="${c.findMore[1]}">${c.findMore[0]}</a></p>` : ""}</div>
<div><input class="word" id="word" aria-label="${c.findLabel}" value="${c.findWord}" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="30">
<div class="res"><span class="bub" id="key" hidden></span><span class="small" id="count" role="status"></span></div><div id="found"></div></div>
</section>

<section class="app wrap" id="app">
<div class="phones">${c.shots.map(([f, a]) => `<img src="/rima/${f}" alt="${esc(a)}" width="603" height="1311" loading="lazy" decoding="async">`).join("")}</div>
<div><h2>${c.appH}</h2><p style="margin-top:18px;color:var(--soft)">${c.appP}</p>
<dl>${c.feats.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
<div class="cta">${store(c, "app")}</div></div>
</section>

<section class="faq wrap"><h2>${c.faqH}</h2><div>${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>
</main>
${footer(c)}
<script type="application/json" id="t">${json({ lang: c.lang, ...c.ui })}</script>
<script type="module" src="/rima/app.js?v=${v(app)}"></script>
</body></html>`.replaceAll('href="#rimas"', 'href="#rimas-tool"').replaceAll('href="#rhymes"', 'href="#rhymes-tool"').replace(/<span id="(find|rimas)" hidden><\/span>/, "");
}

const inline = (t) => esc(t).replace(/&quot;/g, '"').replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replaceAll(MAIL, `<a href="mailto:${MAIL}">${MAIL}</a>`);
const md = (t) => t.trim().split(/\n{2,}/).map((b) => {
  const h = b.match(/^(#+) (.*)/);
  if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;
  if (b.startsWith("- ")) return `<ul>${b.split("\n").map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
  return `<p>${inline(b)}</p>`;
}).join("\n");
const doc = (c, o, body) => `${head(c, { ...o, type: "article" })}\n<body>\n${header(c, o.alt, false)}\n<main class="doc">\n${body}\n</main>\n${footer(c)}\n</body></html>`;

/* Buscador de rimas: página propia, solo en español. Los resultados de la palabra inicial van ya en el HTML. */
const words = await read("words-es.txt"), finderJs = await read("finder.src.js");
await writeFile(join(out, "words-es.txt"), words);
await writeFile(join(out, "finder.js"), finderJs);
const rimasJs = (await read("rimas.src.js")).replace('"/rima/finder.js"', `"/rima/finder.js?v=${v(finderJs)}"`);
await writeFile(join(out, "rimas.js"), rimasJs);
const rimasCss = (await read("rimas.css")).replace(/\n+/g, "\n");
function rimas(c) {
  const r = createFinder(words.trim().split("\n"))(R.START), url = SITE + R.PATH;
  const chip = (w) => `<button type="button" class="chip" data-word="${esc(w)}">${esc(w)}</button>`;
  const group = (n, ws) => `<section class="grp"><h2 class="rh">${n} (${ws.length})</h2><div class="chips">${ws.slice(0, 40).map((w) => `<span class="chip" style="display:inline-flex;align-items:center">${esc(w)}</span>`).join("")}</div></section>`;
  const ld = [
    { "@type": "WebApplication", name: R.h1, url, description: R.desc, applicationCategory: "MusicApplication", operatingSystem: "Web", inLanguage: "es", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, author: { "@type": "Person", name: "Mario Calvo", url: SITE } },
    { "@type": "BreadcrumbList", itemListElement: [["Rima", SITE + c.path], [R.h1, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
    { "@type": "FAQPage", mainEntity: R.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `${head(c, { title: R.title, desc: R.desc, path: R.PATH, ld, extra: rimasCss })}
<body data-words="/rima/words-es.txt?v=${v(words)}">
<a class="skip" href="#word">Ir al buscador</a>
<header class="wrap"><a class="mark" href="${c.path}" aria-label="Rima">rima</a><nav><a href="${c.path}#${c.write}">Escribir una letra</a><a href="${c.path}#app">La app</a></nav></header>
<main>
<section class="tool wrap" id="tool">
<h1>${R.h1}</h1><p class="intro">${R.lead}</p>
<form id="search" role="search"><input class="word" id="word" aria-label="Palabra o verso" value="${R.START}" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" maxlength="80"></form>
<div class="row2 sizes" role="group" aria-label="Sílabas de la rima"><span class="small">Sílabas</span>${[["Todas", 0], ["1", 1], ["2", 2], ["3", 3], ["4 o más", 4]].map(([t, n]) => `<button type="button" class="pill" data-size="${n}" aria-pressed="${n === 0}">${t}</button>`).join("")}</div>
<div class="res"><span class="bub" id="key">-${r.ending}</span><span class="small" id="count" role="status">Rimas con «${r.word}», de ${r.syllables} sílabas</span></div>
<div id="found">${group("Consonantes", r.full)}${group("Asonantes", r.vowels)}</div>
<div class="row2" style="margin-top:44px"><span class="small">Muy buscadas</span>${R.popular.map(chip).join("")}</div>
</section>
<section class="part wrap"><h2>Rimas según tu canción</h2><div class="items">${R.styles.map(([t, p, ws]) => `<div><h3>${t}</h3><p>${p}</p><div class="chips">${ws.map(chip).join("")}</div></div>`).join("")}</div></section>
<section class="part wrap"><h2>Cómo encontrar una rima que no suene forzada</h2><div class="items">${R.tips.map(([t, p]) => `<div><h3>${t}</h3><p>${p}</p></div>`).join("")}</div></section>
<section class="part join wrap"><h2>¿Ya tienes la rima? Escribe el verso</h2><div><p>En Rima escribes la letra completa: cuenta las sílabas, marca qué rima con qué y te hace preguntas cuando te atascas.</p><div class="cta"><a class="btn" data-cta="write_rimas" href="${c.path}#${c.write}">Escribir ahora</a>${store(c, "rimas")}</div></div></section>
<section class="part faq wrap"><h2>${c.faqH}</h2><div>${R.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>
<p class="credit wrap small">Lista de palabras adaptada de <a href="https://github.com/hermitdave/FrequencyWords" rel="noopener">FrequencyWords</a>, de Hermit Dave, con datos de OpenSubtitles (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" rel="license noopener">CC BY-SA 4.0</a>). <a href="/rima/words-es.txt">Descargar nuestra versión</a>, con la misma licencia.</p>
</main>
${footer(c)}
<script type="module" src="/rima/rimas.js?v=${v(rimasJs)}"></script>
</body></html>`;
}

const pages = [[R.PATH, rimas(es)]];
for (const [c, o] of [[es, en], [en, es]]) {
  pages.push([c.path, landing(c)]);
  pages.push([c.support[1], doc(c, { title: c.supportTitle, desc: c.supportDesc, path: c.support[1], alt: o.support[1] }, c.supportHtml)]);
  pages.push([c.privacy[1], doc(c, { title: c.privacyTitle, desc: c.privacyDesc, path: c.privacy[1], alt: o.privacy[1] }, md((await read(c.privacyMd)) + c.webPrivacy))]);
  pages.push([c.terms[1], doc(c, { title: c.termsTitle, desc: c.termsDesc, path: c.terms[1], alt: o.terms[1] }, md(await read(c.termsMd)))]);
  pages.push([c.refunds[1], doc(c, { title: c.refundsTitle, desc: c.refundsDesc, path: c.refunds[1], alt: o.refunds[1] }, md(await read(c.refundsMd)))]);
}
for (const [path, html] of pages) {
  const dir = join(out, path.replace(/^\/rima\/?/, ""));
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}
console.log(pages.map(([p, h]) => `${p}  ${(h.length / 1024).toFixed(0)} KB`).join("\n"));
