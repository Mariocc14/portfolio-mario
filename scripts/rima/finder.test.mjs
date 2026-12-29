/* node --test scripts/rima/finder.test.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import { createFinder, sound } from "./finder.src.js";

const s = (w) => { const r = sound(w); return [r.syllables, r.full, r.vowels]; };
test("sílabas, rima consonante y vocales", () => {
  for (const [w, want] of Object.entries({
    amor: [2, "or", "o"], canción: [2, "on", "o"], noche: [2, "oche", "oe"], vida: [2, "ida", "ia"],
    deseo: [3, "eo", "eo"], idea: [3, "ea", "ea"], feo: [2, "eo", "eo"], canoa: [3, "oa", "oa"], poeta: [3, "eta", "ea"],
    ciudad: [2, "ad", "a"], ruido: [2, "ido", "io"], viuda: [2, "uda", "ua"], reina: [2, "eina", "ea"], aire: [2, "aire", "ae"],
    guitarra: [3, "arra", "aa"], sigue: [2, "ige", "ie"], querer: [2, "er", "e"], pingüino: [3, "ino", "io"],
    vive: [2, "ibe", "ie"], escribe: [3, "ibe", "ie"], calle: [2, "aye", "ae"], ahora: [3, "ora", "oa"], ahí: [2, "i", "i"],
    maría: [3, "ia", "ia"], "país": [2, "is", "i"], "corazón": [3, "on", "o"], rey: [1, "ei", "e"], muy: [1, "ui", "u"],
    lágrima: [3, "agrima", "aa"], luz: [1, "uz", "u"], hoy: [1, "oi", "o"], historia: [3, "oria", "oa"], agua: [2, "agua", "aa"], y: [1, "i", "i"],
  })) assert.deepEqual(s(w), want, w);
});
test("lo que no es una palabra devuelve null", () => { for (const w of ["", "   ", "123", "brr"]) assert.equal(sound(w), null); });

const find = createFinder(["amor", "calor", "dolor", "sol", "voz", "corazón", "vida", "herida", "mentira", "vive", "escribe", "pasión", "noche", "coche", "flor"]);
test("separa consonantes y asonantes, sin repetir la palabra", () => {
  const r = find("amor");
  assert.deepEqual(r.full, ["calor", "dolor", "flor"]);
  assert.deepEqual(r.vowels, ["sol", "voz", "corazón", "pasión"]);
});
test("v y b suenan igual", () => assert.deepEqual(find("vive").full, ["escribe"]));
test("de una frase usa la última palabra", () => { const r = find("Me perdí en la noche…"); assert.equal(r.word, "noche"); assert.deepEqual(r.full, ["coche"]); });
test("sin tilde encuentra la palabra con tilde que sí existe", () => { const r = find("corazon"); assert.equal(r.word, "corazón"); assert.deepEqual(r.full, ["pasión"]); });
test("una palabra que no está en la lista también funciona", () => assert.deepEqual(find("tambor").full, ["amor", "calor", "dolor", "flor"]));
test("nada que buscar", () => assert.equal(find("  "), null));
test("las palabras de relleno no salen, y las asonantes que acaban igual van primero", () => {
  const f = createFinder(["pero", "esto", "tenemos", "cielos", "dinero", "cielo", "espejo", "sueño"]);
  assert.deepEqual(f("sueño").vowels, ["dinero", "cielo", "espejo", "cielos"]);
});
test("filtra por sílabas; 4 significa cuatro o más", () => {
  const f = createFinder(["vida", "comida", "despedida", "herida"]);
  assert.deepEqual(f("vida", 3).full, ["comida", "herida"]);
  assert.deepEqual(f("vida", 4).full, ["despedida"]);
});
test("los adverbios en -mente riman por «mente»", () => { for (const w of ["rápidamente", "fácilmente", "lentamente"]) assert.equal(s(w)[1], "ente", w); });
