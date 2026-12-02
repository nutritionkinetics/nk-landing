# Nutrition Kinetics: landing page

Sitio de una sola página para **Nutrition Kinetics (NK)**.
Stack: **Astro 5 + Tailwind CSS 4**. Genera HTML estático, casi sin JavaScript, y se despliega gratis en Vercel o Netlify.

> *Amor por la nutrición, pasión por el movimiento.*

---

## 1. Cómo correrlo

Requisitos: Node.js 18.20+ (recomendado 20 o 22).

```bash
npm install
cp .env.example .env    # y llena los valores
npm run dev             # http://localhost:4321  (muestra marcas "Precio pendiente" solo en desarrollo)
npm run build           # genera /dist
npm run preview         # sirve /dist para revisarlo como en producción
npm run check           # revisa que el copy no use vocabulario prohibido por la guía de marca
```

## 2. Cómo editar contenido (sin tocar componentes)

| Qué quieres cambiar | Archivo |
|---|---|
| WhatsApp, Instagram, redes, correo, formulario, analítica, SEO, menú, mostrar precios | `src/config/site.ts` (o variables en `.env`) |
| Textos de todas las secciones (hero, enfoque, nosotros, recursos, contacto, footer) | `src/data/contenido.json` |
| Servicios y planes (nombre, descripción, qué incluye, mensaje de WhatsApp, precio) | `src/data/servicios.json` |
| Perfiles del equipo | `src/data/equipo.json` |
| Artículos del blog/recursos | `src/data/blog.json` |
| Testimonios | `src/data/testimonios.json` |
| Colores y tipografías (tokens) | `src/styles/global.css` (bloque `@theme`) |

**Fotos:** copia la imagen (JPG/PNG/WebP, idealmente de 1600 px o más en el lado mayor) a `src/assets/fotos/` y escribe el nombre del archivo en el JSON correspondiente, por ejemplo `"foto": "equipo-ana.jpg"`. El build la convierte a AVIF/WebP en varios tamaños con lazy loading. Mientras el campo sea `null` se muestra un recuadro **"Foto pendiente"**.

**Blog:** si un artículo tiene `"url": ""`, la tarjeta muestra **"Próximamente"** y no es un enlace. Cuando publiques el artículo (en el blog, Notion, Medium, etc.), pon su URL y la tarjeta se convierte en enlace con su fecha.

**Precios:** cada servicio tiene `"precio": null`. Para mostrarlos, escribe el precio (por ejemplo `"Desde $1,200 MXN / mes"`) y cambia `showPrices: true` en `src/config/site.ts`.

**Testimonios:** reemplaza cada elemento con `"pendiente": false` y un texto real, **siempre con autorización por escrito**. Para ocultar la sección completa, usa `"mostrarSeccion": false`.

## 3. Placeholders que debes reemplazar

| # | Pendiente | Dónde |
|---|---|---|
| 1 | ✅ **Logo**: listo. Vectorizado del original (`brand/logo-original.gif`) en `public/logo.svg` (completo), `public/logo-icon.svg` (símbolo) y `public/logo-512.png`. Si tienes el SVG oficial del diseñador, reemplaza esos archivos. | `public/` |
| 2 | ✅ **Favicon**: listo (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) | `public/` |
| 3 | **Imagen para compartir** (1200×630): provisional con logo y slogan. Ideal: una foto real de marca. | `public/og.png` |
| 4 | **Fuentes con licencia** | `public/fonts/GabrielSans-Bold.woff2` y `public/fonts/AgrandirNarrow-Bold.woff2` (ver `public/fonts/LEEME.md`). Se activan solas al hacer build. |
| 5 | **Número de WhatsApp** | `PUBLIC_WHATSAPP_NUMBER` (ej. `5215512345678`) |
| 6 | **Instagram** | `PUBLIC_INSTAGRAM_HANDLE` (sin @) |
| 7 | **Dominio** | `PUBLIC_SITE_URL` (canonical, sitemap, Open Graph, datos estructurados) |
| 8 | **Formulario** | `PUBLIC_FORM_PROVIDER` y `PUBLIC_FORM_ENDPOINT` (ver abajo) |
| 9 | **Foto del hero** | `src/data/contenido.json` → `hero.foto` |
| 10 | **Equipo**: nombres, roles, cédula profesional, bios y retratos | `src/data/equipo.json` |
| 11 | **Artículos reales** (los actuales son ejemplos) | `src/data/blog.json` |
| 12 | ✅ **Testimonios**: 6 reseñas reales de Avena. Actualiza `resumen` (calificación y total) y agrega el enlace al perfil en `resumen.url` | `src/data/testimonios.json` |
| 13 | **Aviso de privacidad** (LFPDPPP) | `src/pages/aviso-de-privacidad.astro` |
| 14 | Precios (opcional) | `src/data/servicios.json` + `showPrices` |
| 15 | Otras redes y correo (opcional) | `src/config/site.ts` → `social`, `email` |
| 16 | Analítica (opcional) | `PUBLIC_ANALYTICS_PROVIDER` + ID |

Mientras falten WhatsApp, Instagram o dominio, el build muestra en consola `[NK] Configuración pendiente: …`.

## 4. Formulario de contacto

Elige con `PUBLIC_FORM_PROVIDER`:

- **`whatsapp`** (por defecto): no necesita servicio externo. Al enviar, abre WhatsApp con el mensaje armado (nombre, correo, objetivo y mensaje). No guarda datos.
- **`netlify`**: Netlify Forms. Solo funciona si despliegas en Netlify. Los envíos aparecen en *Site → Forms*. Ahí configura la notificación por correo.
- **`formspree`**: funciona en cualquier hosting (incluido Vercel). Crea un formulario en formspree.io y pon su URL en `PUBLIC_FORM_ENDPOINT` (`https://formspree.io/f/xxxx`).

Todos incluyen protección *honeypot* contra spam y una casilla de aceptación del aviso de privacidad.

## 5. Analítica (desactivada)

No se carga ningún script hasta que definas:

- Plausible: `PUBLIC_ANALYTICS_PROVIDER=plausible` y `PUBLIC_PLAUSIBLE_DOMAIN=tudominio.mx`
- GA4: `PUBLIC_ANALYTICS_PROVIDER=ga4` y `PUBLIC_GA4_ID=G-XXXXXXX`

Si activas GA4, menciónalo en el aviso de privacidad y considera un banner de cookies.

## 6. Despliegue

**Vercel:** importa el repositorio en vercel.com. Detecta Astro solo (build `npm run build`, salida `dist`). Agrega las variables `PUBLIC_*` en *Settings → Environment Variables* y vuelve a desplegar.

**Netlify:** importa el repositorio en netlify.com. `netlify.toml` ya define build y caché. Agrega las variables en *Site configuration → Environment variables*.

Después de cambiar cualquier variable de entorno, vuelve a desplegar: los valores se escriben en el HTML durante el build.

## 7. Qué ya está resuelto

- Paleta de marca como tokens (`bg-huevo`, `text-verde-nk`, `text-cafe`, `verde-sof`, `verde-iki`). Contraste AA verificado: `verde-sof` se usa solo en íconos, bordes y tags con texto oscuro, porque su contraste sobre Huevo (4.0:1) no alcanza AA para texto normal.
- Tipografías: Gabriel Sans → títulos, Anton → subtítulos y copy corto, Agrandir Narrow → textos especiales, Inter → párrafos. Anton e Inter son *self-hosted* (sin peticiones a Google).
- SEO: `lang="es-MX"`, metadatos, Open Graph/Twitter, canonical, `sitemap-index.xml`, `robots.txt` y JSON-LD `Organization`.
- Accesibilidad: HTML semántico, enlace "Saltar al contenido", foco visible, menú móvil con `aria-expanded` y Escape, y `prefers-reduced-motion` respetado.
- Lighthouse (build local): **100 / 100 / 100 / 100** en Performance, Accessibility, Best Practices y SEO, en móvil y en escritorio.

## Estructura

```
├─ public/            logo.svg, favicon.svg, og.png, fonts/ (fuentes con licencia)
├─ scripts/check-copy.mjs   validador de vocabulario de marca
├─ src/
│  ├─ assets/fotos/   fotos reales (optimizadas en build)
│  ├─ components/     una sección por archivo + Photo, Placeholder, Icon, BrandFonts, Analytics
│  ├─ config/site.ts  configuración central
│  ├─ data/*.json     todo el contenido editable
│  ├─ layouts/Base.astro   <head>, SEO, JSON-LD, animaciones
│  ├─ pages/          index, aviso-de-privacidad, robots.txt
│  └─ styles/global.css    tokens de marca
├─ astro.config.mjs, netlify.toml, vercel.json, .env.example
```
