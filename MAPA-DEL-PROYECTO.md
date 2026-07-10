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
| **Productos + Precios (sección unificada)** | `src/shared/sections/index-4/Section4.tsx` | `#demos` / `#precios` | 6 product tiles (Basics, La Carta, VidaClínica, CotizaPro, Selecto, Reserva+) con precio integrado, mantenimiento mini-cards, franja "100% a la Medida", PWA banner. **Section3 fue eliminada — todo vive aquí.** |
| **Datos de clientes en precios** | `src/hm/clientes-config.ts` | — | `CLIENTES_LA_CARTA` (Las Frescas), `CLIENTES_VIDA_CLINICA` (Greek Gym) |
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
| **Precios centralizados** | `src/hm/precios-config.ts` | `BASICS`, `LA_CARTA`, `VIDA_CLINICA`, `COTIZA_PRO`, `SELECTO`, `RESERVA_PLUS`, `MANT_ESENCIAL`, `MANT_PRIORITARIO`, `waLink()` |
| **Ejemplos de clientes** | `src/hm/clientes-config.ts` | `CLIENTES_LA_CARTA` (Las Frescas), `CLIENTES_VIDA_CLINICA` (Greek Gym) |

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
- **Precios y plazos de entrega**: edítalos en `src/hm/precios-config.ts` (fuente de verdad). La sección de productos renderiza desde esos datos en `Section4.tsx`. Verificar consistencia con `index.html` (JSON-LD) y `public/llms.txt` al cambiar.
- **Productos disponibles**: Basics $5,900 · La Carta $12,900 · VidaClínica $12,900 · CotizaPro $12,900 · Selecto $12,900 · Reserva+ $12,900. Mantenimiento Esencial $199/mes · Prioritario $399/mes.
- **Cotizador wizard (Paso 4)**: lógica de recomendación en `CotizadorSection.tsx` → `getRecommendation(urgentNeedId, businessTypeId)`. Por tipo de negocio: restaurante→laCarta, tienda→selecto, servicios→cotizaPro, gimnasio/belleza→vidaClinica, hospitalidad→reservaPlus. Para "otro": precios→cotizaPro, vender→selecto, else→basics.
- **Número de WhatsApp**: `5215612934010` — aparece en `MainMenu.tsx`, `Section1.tsx`, `Section3.tsx`, `Section4.tsx`, `chatbot-data.ts`, `Header4.tsx`.
- **Botones flotantes**: usan `createPortal(content, document.body)` para salir del `#smooth-content` y que `position:fixed` funcione con GSAP ScrollSmoother.
- **IDs de scroll**: ver tabla de secciones arriba. Agregar `id="X"` al elemento raíz de cualquier nueva sección y el link correspondiente en `MainMenu.tsx`.

## Componentes eliminados o fusionados

- **Topbar.tsx** (`src/shared/header/Topbar.tsx`): ya no se usa en Header4 — tenía datos placeholder del template (dirección de París). El archivo existe pero no se importa.
- **Sección "Proyecto a Medida" independiente**: fusionada como tarjeta dentro de Section4.
- **Bloque "Lo que te llevas" en Section4**: movido a Section6 (Quién está detrás).
- **Bloque editorial "¿Tu operación necesita más...?"**: reemplazado por tarjeta en grid.
- **FOOTER_NAV en Section1**: eliminado (era la franja de 4 atajos al fondo del hero).
- **Section3.tsx (cuadrícula de precios clara)**: eliminada de Home4Page. El archivo existe como stub pero no se monta. Toda la data de precios sigue en `precios-config.ts` y se renderiza desde `Section4.tsx`.
- **Section3 pricing grid**: tarjetas claras tipo SaaS (fondo `#f8f8f8`, botón grande "Empezar por WhatsApp") reemplazadas por product tiles integrados en la sección editorial oscura de Section4.
