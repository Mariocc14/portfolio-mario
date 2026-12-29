"""Genera words-es.txt: palabras españolas de más a menos usadas, sin erratas ni nombres propios.
Uso: python3 -I words.py es_50k.txt es_ES.dic es_ES.aff words-es.txt
Frecuencias: hermitdave/FrequencyWords (OpenSubtitles 2018), CC BY-SA 4.0. Los .dic/.aff (LibreOffice/RLA-ES) solo se usan para validar."""
import re, sys
freq, dic, aff, out = sys.argv[1:5]
TOP = 20000
rules, flags_long = {}, False
for line in open(aff, encoding="utf-8"):
    p = line.split()
    if len(p) >= 5 and p[0] in ("SFX", "PFX"):
        rules.setdefault(p[1], []).append((p[0], "" if p[2] == "0" else p[2], "" if p[3].split("/")[0] == "0" else p[3].split("/")[0], p[3].split("/")[1] if "/" in p[3] else "", re.compile(("(?:%s)$" if p[0] == "SFX" else "^(?:%s)") % p[4])))
wanted = [l.split()[0] for l in open(freq, encoding="utf-8")]
wantset, valid = set(wanted), set()
def expand(w, flags, depth=0):
    if w in wantset: valid.add(w)
    if depth == 2: return
    for f in flags:
        for kind, strip, add, more, cond in rules.get(f, ()):
            if not cond.search(w): continue
            if kind == "SFX" and w.endswith(strip): expand(w[:len(w) - len(strip)] + add, more, depth + 1)
            elif kind == "PFX" and w.startswith(strip): expand(add + w[len(strip):], more, depth + 1)
for line in list(open(dic, encoding="utf-8"))[1:]:
    w, _, f = line.split()[0].partition("/") if line.strip() else ("", "", "")
    if w and w == w.lower(): expand(w, f)
# El .dic no despliega algunos plurales derivados (dedos, anuncios): se aceptan si el singular es válido.
NOT_PLURAL = {"estes", "hayes", "miles", "charles", "james", "andes", "reyes"} - valid
extra = {w for w in wanted if w not in valid and len(w) > 4 and re.search("[aeo]s$", w) and w[:-1] in valid} - NOT_PLURAL
valid |= extra
# Insultos discriminatorios: no los sugerimos.
BLOCK = re.compile(r"^(maric|sudac|negrat|subnormal|retrasad|mongol|violador|violar|violaci|pederast|pedofil|pedófil|bollera|travelo|sidos|tour$|glamour$)")
ok = [w for w in wanted if w in valid and re.fullmatch(r"[a-záéíóúüñ]{2,}", w) and re.search("[aeiouáéíóú]", w) and not BLOCK.match(w)]
open(out, "w", encoding="utf-8").write("\n".join(ok[:TOP]) + "\n")
print(len(wanted), "leídas;", len(ok), "válidas;", min(TOP, len(ok)), "guardadas")
print("plurales añadidos:", len(extra), " ".join([w for w in wanted if w in extra][:140]))
print("descartadas:", " ".join([w for w in wanted[:6000] if w not in valid][:150]))
