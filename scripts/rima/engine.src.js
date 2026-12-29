/* Motor de Rima en la web: mismas reglas que la app (Prosody.swift y EnglishProsody.swift).
   Todo corre en el navegador. Los datos salen de la app; ver scripts/rima/README.md. */
const D = /*DATA*/{};

const split = (s) => s.split(" ");
const groupsEN = {}, familyEN = {};
for (const [k, v] of Object.entries(D.groups)) for (const w of split(v)) familyEN[w] ??= k;
for (const [k, v] of Object.entries(D.ger)) groupsEN[k] = split(v);

/* ---------- Español ---------- */
const V = new Set("aeiouáéíóúü"), STRONG = new Set("aeoáéó"), WEAKT = new Set("íú"), ACC = new Set("áéíóú");
const PLAIN = { á: "a", é: "e", í: "i", ó: "o", ú: "u", ü: "u" }, TILDE = { a: "á", e: "é", i: "í", o: "ó", u: "ú" };

const wordsES = (line) =>
  line.normalize("NFC").toLowerCase().replace(/[^a-záéíóúüñ\s]/g, "").split(/\s+/).filter(Boolean);

/* Un núcleo por sílaba. Se separan dos fuertes (pa-se-o) o una débil con tilde y una fuerte (frí-o). */
function nuclei(c) {
  const out = [];
  c.forEach((b, i) => {
    if (!V.has(b)) return;
    const a = c[i - 1], last = out.at(-1);
    const hiatus = a === b || (STRONG.has(a) && STRONG.has(b)) || (WEAKT.has(a) && STRONG.has(b)) || (STRONG.has(a) && WEAKT.has(b));
    if (last && last[1] === i && !hiatus) last[1] = i + 1; else out.push([i, i + 1]);
  });
  return out;
}

/* Vocal que manda en la sílaba: la que lleva tilde, la fuerte o, entre dos débiles, la segunda. */
function peak([x, y], c) {
  for (const set of [ACC, STRONG]) for (let i = x; i < y; i++) if (set.has(c[i])) return i;
  return y - 1;
}

function syllablesES(line) {
  const ws = wordsES(line);
  let n = 0;
  ws.forEach((w, k) => {
    const c = w === "y" ? 1 : nuclei([...w]).length;
    n += c;
    const next = ws[k + 1];
    if (next && (V.has(w.at(-1)) || w === "y") && (V.has(next[0]) || (next[0] === "h" && next.length > 1 && V.has(next[1])))) n--;
  });
  return n;
}

function rhymeES(line) {
  const none = { key: "?", label: "—" };
  const w = wordsES(line).at(-1);
  if (!w) return none;
  const c = [...w], syl = nuclei(c), last = syl.length - 1;
  if (last < 0) return none;
  // Los adverbios en -mente llevan la tilde del adjetivo, pero riman por «mente».
  let k = c.length > 5 && w.endsWith("mente") ? -1 : syl.findLastIndex(([x, y]) => c.slice(x, y).some((ch) => ACC.has(ch)));
  if (k < 0) k = "aeiouns".includes(c.at(-1)) && last > 0 ? last - 1 : last;
  const plain = (x) => PLAIN[x] ?? x, pos = peak(syl[k], c), v = plain(c[pos]);
  const end = c.slice(pos).map(plain).join("");
  if (k === last) return { key: v, label: `-${TILDE[v] ?? v}${c.slice(pos + 1).join("")}`, end };
  const f = plain(c[peak(syl[last], c)]);
  return { key: `${v}-${f}`, label: `${TILDE[v] ?? v}-${f}`, end };
}

/* ---------- Inglés ---------- */
const VE = new Set("aeiouy");
const own = (o, k) => (Object.hasOwn(o, k) ? o[k] : undefined);
const fam = (w) => own(familyEN, w);

const wordsEN = (line) =>
  line.normalize("NFC").toLowerCase().replaceAll("’", "'").split(/[^a-z']+/)
    .map((w) => (/^'*$/.test(w) ? "" : w.endsWith("in'") && w.length > 4 ? w.slice(0, -1) + "g" : w.replace(/^'+|'+$/g, "")))
    .filter(Boolean);

const sibilant = (s) => /(s|x|z|ch|sh|c|g|ce|se|ge|ze)$/.test(s);

function countEN(raw) {
  const fixed = (w) => own(D.count, w);
  if (fixed(raw) !== undefined) return fixed(raw);
  let word = raw, extra = 0;
  if (word.endsWith("n't")) {
    word = word.slice(0, -3);
    if (/[ds]$/.test(word)) extra = 1;
  } else if (word.includes("'")) {
    const i = word.indexOf("'"), tail = word.slice(i);
    word = word.slice(0, i);
    if (tail === "'s" && sibilant(word)) extra = 1;
  }
  if (fixed(word) !== undefined) return fixed(word) + extra;
  if (word.endsWith("s") && !word.endsWith("ss") && fixed(word.slice(0, -1)) !== undefined) return fixed(word.slice(0, -1)) + extra;
  const c = [...word], L = c.length;
  if (!L) return extra;
  let n = 0, prev = false;
  c.forEach((ch, i) => {
    const v = VE.has(ch) && !(ch === "y" && i === 0) && !(ch === "u" && i > 0 && c[i - 1] === "q");
    if (v && !prev) n++;
    prev = v;
  });
  const ends = (s) => word.endsWith(s);
  if (ends("e") && L > 2 && !VE.has(c[L - 2])) {
    if (!(c[L - 2] === "l" && !VE.has(c[L - 3]))) n--;
  } else if (ends("ed") && L > 3 && !"td".includes(c[L - 3]) && !VE.has(c[L - 3])) {
    if (!(c[L - 3] === "l" && !VE.has(c[L - 4]))) n--;
  } else if (ends("es") && L > 3 && !VE.has(c[L - 3])) {
    if (!sibilant(word.slice(0, -2)) && !(c[L - 3] === "l" && !VE.has(c[L - 4]))) n--;
  }
  for (const suffix of ["fully", "ly", "less", "ness", "ment", "ful", "times", "time", "where", "thing", "one", "body", "self", "side"]) {
    if (!ends(suffix)) continue;
    const stem = word.slice(0, -suffix.length), before = stem.at(-2);
    if (stem.length > 3 && stem.endsWith("e") && !VE.has(before)) {
      if (!(before === "l" && !VE.has(stem.at(-3)))) n--;
      break;
    }
  }
  for (const pair of ["ia", "io", "iu", "eo", "ua", "uou"]) {
    const i = word.indexOf(pair);
    if (i < 0) continue;
    const b = word[i - 1];
    if (pair[0] === "i" && b && "tcsgxnl".includes(b)) continue;
    if (pair === "ua" && b && "qg".includes(b)) continue;
    if (pair === "eo" && (word.includes("people") || b === "g")) continue;
    n++;
    break;
  }
  if ((word.startsWith("creat") && !word.startsWith("creature")) || word.startsWith("react")) n++;
  for (const s of ["ying", "uing", "eing", "oing", "iest", "ier"]) if (ends(s) && L > s.length) { n++; break; }
  if (ends("sm") || ends("thm")) n++;
  return Math.max(1, n) + extra;
}

function familyOf(raw) {
  let word = raw;
  if (fam(word)) return fam(word);
  if (word.endsWith("'s")) word = word.slice(0, -2);
  word = word.replaceAll("'", "");
  if (fam(word)) return fam(word);
  if (word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word)) {
    const one = word.slice(0, -1);
    if (fam(one)) return fam(one);
    if (word.endsWith("ies") && fam(word.slice(0, -3) + "y")) return fam(word.slice(0, -3) + "y");
    if (word.endsWith("es") && fam(word.slice(0, -2))) return fam(word.slice(0, -2));
    word = one;
  }
  if (word.length > 4 && word.endsWith("in")) {
    const stem = word.slice(0, -2);
    if (fam(stem) || fam(stem + "e") || fam(stem.slice(0, -1))) word += "g";
  }
  for (const [suffix, min] of [["ing", 4], ["ed", 3], ["er", 4]]) {
    if (word.length > min && word.endsWith(suffix)) {
      const stem = stemFamily(word.slice(0, -suffix.length));
      if (stem !== null) return (stem.endsWith("e") && !stem.endsWith("ee") ? stem.slice(0, -1) : stem) + suffix;
    }
  }
  return spelled(word);
}

function stemFamily(stem) {
  if (![...stem].some((x) => VE.has(x))) return null;
  if (fam(stem)) return fam(stem);
  if (fam(stem + "e")) return fam(stem + "e");
  const c = [...stem], L = c.length, last = c[L - 1];
  if (L > 2 && last === c[L - 2]) {
    const single = stem.slice(0, -1), base = fam(single) ?? spelled(single);
    return base.at(-1) === last && !base.endsWith(last + last) ? base + last : base;
  }
  if (stem.endsWith("i")) return fam(stem.slice(0, -1) + "y") ?? spelled(stem.slice(0, -1) + "y");
  if (L >= 2 && !VE.has(last) && VE.has(c[L - 2]) && (L < 3 || !VE.has(c[L - 3])) && !"wxr".includes(last)) return spelled(stem + "e");
  return spelled(stem);
}

const WEAK = /(er|or|y|ey|le|en|on|tion|sion|a|o|al|el|ow|ic|it|et|ish|us|um|an|ess|ness|est|age)$/;
function spelled(word) {
  const c = [...word], groups = [];
  for (let i = 0; i < c.length; ) {
    if (!VE.has(c[i]) || (c[i] === "y" && i === 0)) { i++; continue; }
    let j = i;
    while (j < c.length && VE.has(c[j])) j++;
    groups.push([i, j]);
    i = j;
  }
  if (!groups.length) return word;
  const lastG = groups.at(-1);
  let start = lastG[0];
  const silentE = c.at(-1) === "e" && groups.length > 1 && lastG[1] - lastG[0] === 1 && !(word.endsWith("le") && c.length > 2 && !VE.has(c.at(-3)));
  if (silentE) start = groups.at(-2)[0];
  else if (groups.length > 1 && WEAK.test(word) && !/(oy|ay)$/.test(word)) start = groups.at(-2)[0];
  const ending = c.slice(start).join("");
  return own(D.same, ending) ?? ending;
}

/* ---------- API ---------- */
const bankES = {};
for (const w of D.es) (bankES[rhymeES(w).key] ??= []).push(w);

const EN_WORDS = new Set("the and you my me is in it of to that this for with your i'm i on be was we are but not don't all she her he his they what when so just like love know no never from at up out down can can't if gonna ain't every through home night".split(" "));
const ES_WORDS = new Set("el la los las de del que y en un una por con sin para mi tu te se lo le no me es como pero si ya más este esta yo al su nos todo nada hay soy eres voy cuando donde quiero casa noche".split(" "));

export function detect(lines, fallback) {
  const text = lines.join(" ").toLowerCase().replaceAll("’", "'");
  if (/[ñáéíóúü¿¡]/.test(text)) return "es";
  let es = 0, en = 0;
  for (const w of text.split(/[^a-z']+/)) { if (ES_WORDS.has(w)) es++; if (EN_WORDS.has(w)) en++; }
  return es === en ? fallback : es > en ? "es" : "en";
}
export const syllables = (line, lang) => (lang === "en" ? wordsEN(line).reduce((n, w) => n + countEN(w), 0) : syllablesES(line));
export function rhyme(line, lang) {
  if (lang !== "en") return rhymeES(line);
  const w = wordsEN(line).at(-1);
  if (!w) return { key: "?", label: "—" };
  const key = familyOf(w);
  return { key, label: "-" + key };
}
export const lastWord = (line, lang) => (lang === "en" ? wordsEN(line) : wordsES(line)).at(-1) ?? "";
export const suggest = (key, lang) => own(lang === "en" ? groupsEN : bankES, key) ?? [];
/** Analiza una sección: sílabas, rima y grupo (A, B, C…) de cada línea. */
export function analyse(lines, lang) {
  const groups = new Map();
  return lines.map((text) => {
    const r = rhyme(text, lang);
    if (!groups.has(r.key)) groups.set(r.key, groups.size);
    return { text, syllables: syllables(text, lang), ...r, group: groups.get(r.key) };
  });
}
