# Web de Rima (marioclv.com/rima)

- `copy.mjs`: textos en español e inglés. Al publicar la app, rellena `APP_STORE_URL`.
- `style.css`, `app.src.js`: diseño y editor.
- `engine.src.js` + `data.json`: motor de sílabas y rima, portado de la app (`Rima/Engine`). Si cambia el motor de la app, hay que portar el cambio aquí.
- `privacidad.md`, `privacy.md`: copia de la política de la app (`Rima/Resources`).
- `rimas.mjs`, `rimas.src.js`, `rimas.css`: buscador de rimas (/rima/rimas). `finder.src.js` es su motor, con pruebas en `finder.test.mjs`; no comparte código con `engine.src.js`.
- `words-es.txt`: 20.000 palabras por frecuencia, generadas con `words.py` (CC BY-SA 4.0, la fuente se cita en la página).

Generar `public/rima/`: `node scripts/rima/build.mjs`
