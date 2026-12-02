# Fuentes de marca (con licencia)

Coloca aquí estos archivos con EXACTAMENTE estos nombres:

| Archivo                      | Fuente               | Uso                                   |
|------------------------------|----------------------|---------------------------------------|
| `GabrielSans-Bold.woff2`     | Gabriel Sans (Bold)  | Títulos, portada, frases ancla        |
| `AgrandirNarrow-Bold.woff2`  | Agrandir Narrow Bold | Textos especiales (etiquetas, puntos) |

- Formato: **WOFF2** (si tienes .otf/.ttf, conviértelos con https://cloudconvert.com/ttf-to-woff2 o `fonttools`).
- Se activan solos al hacer `npm run build` o `npm run dev`: el sitio detecta los archivos y genera el `@font-face`.
- Mientras no existan, se usa Anton (títulos) e Inter (textos especiales) como respaldo. No hay errores 404.
- Verifica que tu licencia permita uso web (webfont / self-hosting).
