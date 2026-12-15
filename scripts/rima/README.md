# Web de Rima (marioclv.com/rima)

- `copy.mjs`: textos en español e inglés. Al publicar la app, rellena `APP_STORE_URL`.
- `style.css`, `app.src.js`: diseño y editor.
- `engine.src.js` + `data.json`: motor de sílabas y rima, portado de la app (`Rima/Engine`). Si cambia el motor de la app, hay que portar el cambio aquí.
- `privacidad.md`, `privacy.md`: copia de la política de la app (`Rima/Resources`).

Generar `public/rima/`: `node scripts/rima/build.mjs`
