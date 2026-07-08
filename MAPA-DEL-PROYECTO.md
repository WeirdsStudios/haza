# Mapa del Proyecto — haza.help

> Actualizado cada vez que se termina una tarea. Úsalo para saber exactamente dónde vive cada cosa.

## Página principal (Home4Page)

| Qué ves en el sitio | Archivo(s) | Qué contiene |
|---|---|---|
| **Header / Navegación** | `src/shared/header/Header4.tsx` | Logo, links de nav (Precios, Cotizador, WhatsApp), menú móvil |
| **Nav items (texto y hrefs)** | `src/shared/MainMenu.tsx` | 3 ítems: Precios `#precios`, Cotizador `#cotizador`, WhatsApp externo |
| **Hero — sección 1** | `src/shared/sections/index-4/Section1.tsx` | Tagline, headline, subtítulo, 2 botones CTA, 3 imágenes, 4 etiquetas de servicio |
| **Cotizador — 5 pasos** | `src/shared/sections/index-4/CotizadorSection.tsx` | Preguntas, opciones (FA icons), lógica de recomendación, resumen, PDF, link WA |
| **Servicios — sección 2** | `src/shared/sections/index-4/Section2.tsx` | 3 stats, 4 tarjetas de servicio (Diseño Web, Cotizador, SEO Local, Tienda), botón |
| **Precios — 4 planes** | `src/shared/sections/index-4/Section3.tsx` | 4 tarjetas de plan, banner de oferta, mantenimiento; datos vienen de la misma sección |
| **Datos de clientes en precios** | `src/hm/clientes-config.ts` | Greek Gym, Las Frescas — nombre, link, descripción por plan |
| **Demos en vivo — sección 4** | `src/shared/sections/index-4/Section4.tsx` | 5 tarjetas demo, bloque "Plan App desde $28k", lista "Lo que te llevas" |
| **Quién soy — sección 6** | `src/shared/sections/index-4/Section6.tsx` | Foto, nombre, cargo, bio, habilidades, counters |
| **Testimonios — sección 7** | `src/shared/sections/index-4/Section7.tsx` | Reseñas de clientes (texto + rating), fondo con imagen |
| **Blog / Artículos — sección 8** | `src/shared/sections/index-4/Section8.tsx` | 4 tarjetas de artículos, links al blog |
| **Chatbot — sección 9** | `src/shared/sections/index-4/Section9.tsx` | Chat por reglas, bienvenida, bullets de contexto |
| **Footer** | `src/shared/footer/Footer1.tsx` | Logo, links, contacto (email + WA), copyright |
| **Botones flotantes (bottom-right)** | `src/shared/elements/FloatingButtons.tsx` | "Cotizar" (scroll a #cotizador) + "WhatsApp" — aparecen 1.8s tras carga |
| **Banner PWA instalación** | `src/shared/elements/PwaInstallBanner.tsx` | iOS vs Android — detecta si ya está instalado |

## Datos y configuración

| Qué configura | Archivo | Qué contiene |
|---|---|---|
| **Lógica del chatbot** | `src/hm/chatbot-engine.ts` | Reglas por palabras clave, respuestas por industria |
| **Textos del chatbot** | `src/hm/chatbot-data.ts` | `BOT_NAME`, `BOT_WELCOME`, industrias, respuestas |
| **Precios centralizados** | `src/hm/precios-config.ts` | `PLANES` (Negocio, Tienda, App, Medida, Mantenimiento), `waLink()`, placeholders URL demo |
| **Ejemplos de clientes** | `src/hm/clientes-config.ts` | `CLIENTES_NEGOCIO`, `CLIENTES_TIENDA` — nombre, link, descripción |

## SEO y archivos públicos

| Qué es | Archivo | Qué contiene |
|---|---|---|
| **SEO / meta tags** | `index.html` | `<title>`, `<meta description>`, OG, Twitter Card, JSON-LD (LocalBusiness + FAQPage) |
| **Sitemap** | `public/sitemap.xml` | URL única: `https://haza.help/` |
| **Robots** | `public/robots.txt` | `Allow: /`, apunta al sitemap |
| **LLMs / AI crawlers** | `public/llms.txt` | Resumen factual del negocio para rastreadores IA |
| **PWA manifest** | `public/manifest.json` | Nombre, íconos SVG, `display: standalone`, theme `#0d0d0d` |
| **Service Worker** | `public/sw.js` | Cache-first para GET del mismo origen |

## Layouts y efectos globales

| Qué es | Archivo | Qué contiene |
|---|---|---|
| **Layout principal** | `src/layouts/MainLayout.tsx` | Envuelve todas las páginas, monta Header4 + Footer1 + GlobalEffects |
| **Efectos globales** | `src/shared/effects/GlobalEffects.tsx` | Monta FadeAnimEffect (scroll reveal), RevealText, OdometerCounter |
| **Scroll suave** | `src/shared/effects/SmoothScrollEffect.tsx` | GSAP ScrollSmoother; expone `window.__gsapSmoother` |
| **Scroll reveal** | `src/shared/effects/FadeAnimEffect.tsx` | Anima elementos con clase `at_fade_anim` al entrar en viewport |
| **Tema oscuro** | `scripts/theme-init.js` + `index.html` | `data-bs-theme="dark"` en `<html>` |

## Reglas de código importantes

- **Íconos**: SIEMPRE Font Awesome Pro 6 Light (`fa-light fa-<nombre>`). La hoja de estilos está cargada en `index.html`. NUNCA emojis.
- **Precios y plazos de entrega**: edítalos en `src/hm/precios-config.ts` (fuente de verdad) y en `src/shared/sections/index-4/Section3.tsx` (renderizado). Verificar consistencia con `index.html` (JSON-LD) al cambiar.
- **URLs de demos pendientes**: `DEMO_APP_URL = "#"` y `DEMO_MEDIDA_URL = "#"` en `Section3.tsx` y `precios-config.ts` — reemplazar cuando existan los sitios reales.
- **Número de WhatsApp**: `5215612934010` — aparece en `MainMenu.tsx`, `Section1.tsx`, `Section3.tsx`, `Section4.tsx`, `FloatingButtons.tsx`, `chatbot-data.ts`.
