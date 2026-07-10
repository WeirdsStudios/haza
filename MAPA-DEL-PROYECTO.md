# Mapa del Proyecto — haza.help

> Actualizado cada vez que se termina una tarea. Úsalo para saber exactamente dónde vive cada cosa.

## ⚠️ Archivos sin usar

Todo lo que no está en uso (plantillas del template original, demos, páginas de ejemplo) vive en **`_sin-usar-revisar/`** en la raíz del repo. No lo necesitas para nada — puedes borrar esa carpeta cuando quieras. El sitio en vivo funciona igual sin ella.

## Página principal (Home4Page)

| Qué ves en el sitio | Archivo(s) | ID de scroll | Qué contiene |
|---|---|---|---|
| **Header / Navegación** | `src/shared/header/Header4.tsx` | — | Logo haza.help, nav con 9 secciones (desktop), botón WhatsApp, hamburguesa mobile |
| **Nav items (texto y hrefs)** | `src/shared/MainMenu.tsx` | — | 9 ítems: Inicio, Servicios, Precios, Cotizador, Ejemplos, Quién soy, Testimonios, Blog, Chat |
| **Hero — sección 1** | `src/shared/sections/index-4/Section1.tsx` | `#inicio` / `#cotizador` | Tagline, headline, subtítulo, 2 botones CTA, cotizador embebido en columna derecha |
| **Cotizador embebido** | `src/shared/sections/index-4/CotizadorSection.tsx` (export `CotizadorWizard`) | `#cotizador` | Wizard de 5 pasos dentro del hero; también existe como sección autónoma (export default) |
| **Servicios — sección 2** | `src/shared/sections/index-4/Section2.tsx` | `#servicios` | 3 stats, 4 tarjetas de servicio, botón |
| **Precios — 5 productos** | `src/shared/sections/index-4/Section3.tsx` | `#precios` | 5 tarjetas de producto (Negocio, Tienda en Línea, Cotizador Inteligente, Reservas y Citas, A la Medida), banner de oferta, mantenimiento |
| **Datos de clientes en precios** | `src/hm/clientes-config.ts` | — | Greek Gym, Las Frescas — nombre, link, descripción por plan |
| **Ejemplos / Demos — sección 4** | `src/shared/sections/index-4/Section4.tsx` | `#demos` | 5 tarjetas demo por industria + tarjeta "100% a la Medida" + tarjeta PWA install/uninstall |
| **Quién está detrás — sección 6** | `src/shared/sections/index-4/Section6.tsx` | `#quien` | Foto, nombre, cargo, bio, habilidades, counter "10+ años", bloque "Lo que te llevas" (4 checks) |
| **Testimonios — sección 7** | `src/shared/sections/index-4/Section7.tsx` | `#testimonios` | Reseñas de clientes (texto + rating), fondo con imagen |
| **Blog / Artículos — sección 8** | `src/shared/sections/index-4/Section8.tsx` | `#blog` | 4 tarjetas de artículos, links al blog |
| **Chat — sección 9** | `src/shared/sections/index-4/Section9.tsx` | `#chat` | Chatbot por reglas (ChatWidget), bullets de contexto |
| **Footer** | `src/shared/footer/Footer1.tsx` | — | Logo, links, contacto (email + WA), copyright |
| **Botones flotantes (bottom-right)** | `src/shared/elements/FloatingButtons.tsx` | — | "Chat" (abre ChatWidget overlay) + "Cotizar" (scroll a #cotizador). **Usan createPortal para salir del smooth-wrapper de GSAP.** |
| **Widget de chat reutilizable** | `src/shared/elements/ChatWidget.tsx` | — | Lógica y UI del chatbot; acepta prop `onClose` para uso como overlay |
| **Banner PWA instalación** | `src/shared/elements/PwaInstallBanner.tsx` | — | iOS vs Android — detecta si ya está instalado; también aparece en tarjeta PWA de Section4 |

## Datos y configuración

| Qué configura | Archivo | Qué contiene |
|---|---|---|
| **Lógica del chatbot** | `src/hm/chatbot-engine.ts` | Reglas por palabras clave, respuestas por industria |
| **Textos del chatbot** | `src/hm/chatbot-data.ts` | `BOT_NAME`, `BOT_WELCOME`, industrias, respuestas |
| **Precios centralizados** | `src/hm/precios-config.ts` | `PLANES` (Negocio, TiendaEnLinea, CotizadorInteligente, ReservasYCitas, Medida, Mantenimiento), `waLink()`, placeholder URL demo |
| **Ejemplos de clientes** | `src/hm/clientes-config.ts` | `CLIENTES_NEGOCIO` (Greek Gym, Las Frescas), `CLIENTES_TIENDA` (mismos como placeholder para Tienda en Línea) |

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

- **Íconos**: SIEMPRE Lucide React (`import { NombreIcono } from "lucide-react"`). NUNCA Font Awesome ni emojis.
- **Precios y plazos de entrega**: edítalos en `src/hm/precios-config.ts` (fuente de verdad) y en `src/shared/sections/index-4/Section3.tsx` (renderizado). Verificar consistencia con `index.html` (JSON-LD) y `public/llms.txt` al cambiar.
- **URL de demo pendiente**: `DEMO_MEDIDA_URL = "#"` en `Section3.tsx` — reemplazar cuando exista el sitio real de A la Medida.
- **Productos disponibles**: Negocio $5,499 · Tienda en Línea $14,900 · Cotizador Inteligente $13,900 · Reservas y Citas $12,900 · A la Medida desde $60,000.
- **Cotizador wizard (Paso 4)**: lógica de recomendación en `CotizadorSection.tsx` → `getRecommendation(urgentNeedId, businessTypeId)`. Gimnasio/Belleza sin intención de vender → Reservas y Citas. "Preguntas de precio" → Cotizador Inteligente.
- **Número de WhatsApp**: `5215612934010` — aparece en `MainMenu.tsx`, `Section1.tsx`, `Section3.tsx`, `Section4.tsx`, `chatbot-data.ts`, `Header4.tsx`.
- **Botones flotantes**: usan `createPortal(content, document.body)` para salir del `#smooth-content` y que `position:fixed` funcione con GSAP ScrollSmoother.
- **IDs de scroll**: ver tabla de secciones arriba. Agregar `id="X"` al elemento raíz de cualquier nueva sección y el link correspondiente en `MainMenu.tsx`.

## Componentes eliminados o fusionados en esta sesión

- **Topbar.tsx** (`src/shared/header/Topbar.tsx`): ya no se usa en Header4 — tenía datos placeholder del template (dirección de París). El archivo existe pero no se importa.
- **Sección "Proyecto a Medida" independiente**: fusionada como tarjeta dentro de Section4.
- **Bloque "Lo que te llevas" en Section4**: movido a Section6 (Quién está detrás).
- **Bloque editorial "¿Tu operación necesita más...?"**: reemplazado por tarjeta en grid.
- **FOOTER_NAV en Section1**: eliminado (era la franja de 4 atajos al fondo del hero).
