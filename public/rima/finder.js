/* Buscador de rimas en español: decide por el sonido, no por la ortografía. Sin dependencias ni red. */
const PLAIN = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
const plain = (s) => s.replace(/[áéíóú]/g, (c) => PLAIN[c]);
const isV = (c) => c !== undefined && "aeiouáéíóú".includes(c);
const strong = (c) => "aeoáéó".includes(c), tilde = (c) => "áéíóú".includes(c);

/** Escritura → sonido: v=b, ll=y, g/j, qu, h muda… (z y s se mantienen distintas). */
const phonetic = (w) => w
  .replace(/ch/g, "C").replace(/h/g, "").replace(/C/g, "ch")
  .replace(/qu(?=[eiéí])/g, "k").replace(/g(?=[eiéí])/g, "j").replace(/gu(?=[eiéí])/g, "g").replace(/ü/g, "u")
  .replace(/c(?=[eiéí])/g, "z").replace(/v/g, "b").replace(/ll/g, "y").replace(/y$/, "i");

export const clean = (text) => text.normalize("NFC").toLowerCase().replace(/[^a-záéíóúüñ\s]/g, " ").split(/\s+/).filter(Boolean).at(-1) ?? "";

/** { syllables, full: desde la última vocal tónica, vowels: solo las vocales que cuentan } */
export function sound(raw) {
  const word = clean(raw), p = phonetic(word);
  const nuclei = [];
  for (let i = 0; i < p.length; i++) {
    if (!isV(p[i])) continue;
    const a = p[i - 1], b = p[i];
    const joined = nuclei.length && isV(a) && !(strong(a) && strong(b)) && a !== b
      && !(tilde(a) && !strong(a) && strong(b)) && !(tilde(b) && !strong(b) && strong(a));
    if (joined) nuclei.at(-1)[1] = i + 1; else nuclei.push([i, i + 1]);
  }
  if (!nuclei.length) return null;
  let k = word.length > 5 && word.endsWith("mente") ? -1 : nuclei.findIndex(([x, y]) => [...p.slice(x, y)].some(tilde));
  if (k < 0) k = /[aeiouns]$/.test(word) && nuclei.length > 1 ? nuclei.length - 2 : nuclei.length - 1;
  // Vocal que manda en cada sílaba: la que lleva tilde, la fuerte o la última. En «muy», la u.
  const peak = ([x, y]) => {
    const c = [...p.slice(x, y)];
    let i = c.findIndex(tilde);
    if (i < 0) i = c.findIndex(strong);
    if (i < 0) i = word.endsWith("y") && y === p.length ? 0 : c.length - 1;
    return x + i;
  };
  const at = peak(nuclei[k]), last = nuclei.length - 1;
  return { syllables: nuclei.length, full: plain(p.slice(at)), vowels: plain(p[at] + (k < last ? p[peak(nuclei[last])] : "")) };
}

/* Palabras que nadie busca como rima: artículos, pronombres, auxiliares… */
const FILLER = new Set(("a ante bajo con contra de desde en entre hacia hasta para por según sin sobre tras el la los las lo un una unos unas y e ni o u pero sino aunque porque que qué si como cómo cuando cuándo donde dónde cual cuál quien quién quienes cuanto cuánto cuánta cuántos " +
  "no al tan tal quizá quizás yo tú él ella ellos ellas ello nos nosotros vosotros usted ustedes me te se le les os mí ti sí mi tu su mis tus sus mío mía tuyo tuya suyo suya nuestro nuestra nuestros nuestras este esta esto estos estas ese esa eso esos esas éste ésta ése ésa éso aquel aquella aquello " +
  "algo alguien algún alguno alguna algunos algunas ninguno ninguna ningún mucho mucha muchos muchas poco pocos tanto tanta tantos todo toda todos todas otro otra otros otras cada demasiado muy más menos ya aún también tampoco entonces además así aquí ahí allí acá allá " +
  "es soy eres somos son era eras eran fue fui fueron ser sea sean sería será estoy estás está estamos están estar estaba estabas estaban esté estuvo he has ha hemos han hay haber había habían haya hayas habría hubo tengo tienes tiene tenemos tienen tener tenía tenías tuvo tendría " +
  "hago haces hace hacemos hacen hacer hecho haciendo hizo voy vas va vamos van vaya iba puedo puedes puede podemos pueden poder podría podía debo debe debería quiero quería oh eh ah ay oye bueno dr sé sabes sabe creo significa gustaría supone adónde alrededor durante").split(" "));
const tail = (w) => w.match(/[^aeiouáéíóú]*$/)[0];

/** words: de más a menos usada. Devuelve una función que busca rimas. */
export function createFinder(words) {
  const entries = words.map((word) => ({ word, ...sound(word) })), known = new Set(words), byPlain = new Map(), byVowels = new Map();
  for (const e of entries) {
    if (!byPlain.has(plain(e.word))) byPlain.set(plain(e.word), e.word);
    if (!byVowels.has(e.vowels)) byVowels.set(e.vowels, []);
    byVowels.get(e.vowels).push(e);
  }
  for (const [key, list] of byVowels) byVowels.set(key, list.filter((e) => !FILLER.has(e.word)));
  return (text, syllables = 0) => {
    let word = clean(text);
    if (word && !known.has(word)) word = byPlain.get(word) ?? word;
    const s = sound(word);
    if (!s) return null;
    const list = (byVowels.get(s.vowels) ?? []).filter((e) => e.word !== word && (!syllables || (syllables === 4 ? e.syllables >= 4 : e.syllables === syllables)));
    // En las asonantes, antes las que terminan en la misma letra: se oyen más parecidas.
    const end = tail(word), rest = list.filter((e) => e.full !== s.full);
    const loose = [...rest.filter((e) => tail(e.word) === end), ...rest.filter((e) => tail(e.word) !== end)];
    return { word, ...s, full: list.filter((e) => e.full === s.full).map((e) => e.word), vowels: loose.map((e) => e.word), ending: s.full, key: s.vowels };
  };
}
