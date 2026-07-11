# Mapa del Proyecto — haza.help

> Actualizado cada vez que se termina una tarea. Úsalo para saber exactamente dónde vive cada cosa.

## ⚠️ Archivos sin usar

Todo lo que no está en uso (plantillas del template original, demos, páginas de ejemplo) vive en **`_sin-usar-revisar/`** en la raíz del repo. No lo necesitas para nada — puedes borrar esa carpeta cuando quieras. El sitio en vivo funciona igual sin ella.

## Página principal (Home4Page)

| Qué ves en el sitio | Archivo(s) | ID de scroll | Qué contiene |
|---|---|---|---|
| **Header / Navegación** | `src/shared/header/Header4.tsx` | — | Logo haza.help, nav desktop, botón WhatsApp en **indigo** (`var(--color-indigo)`), hamburguesa mobile |
| **Nav items (texto y hrefs)** | `src/shared/MainMenu.tsx` | — | 5 ítems: Inicio, Cotizador, Ejemplos, Quién soy, Blog. Usa `useLocation` — en home hace scroll, en páginas de producto guarda target en `sessionStorage` y navega a `/` |
| **Hero — sección 1** | `src/shared/sections/index-4/Section1.tsx` | `#inicio` / `#cotizador` | Headline, subtítulo, cotizador inline en desktop (col-lg-5); en mobile/tablet un botón abre modal full-screen via createPortal |
| **Cotizador embebido** | `src/shared/sections/index-4/CotizadorSection.tsx` (export `CotizadorWizard`) | `#cotizador` | Wizard de 5 pasos dentro del hero (desktop); modal full-screen en mobile/tablet; también existe como sección autónoma (export default) |
| **Productos + Precios (sección unificada)** | `src/shared/sections/index-4/Section4.tsx` | `#demos` / `#precios` | 6 product tiles (Basics, La Carta, VidaClínica, CotizaPro, Selecto, Reserva+) con precio integrado, mantenimiento mini-cards, franja "100% a la Medida". Clic en tile/nombre navega a `/producto/:slug`. |
| **Datos de clientes en precios** | `src/hm/clientes-config.ts` | — | `CLIENTES_LA_CARTA` (Las Frescas), `CLIENTES_VIDA_CLINICA` (Greek Gym) |
| **Quién está detrás — sección 6** | `src/shared/sections/index-4/Section6.tsx` | `#quien` | Foto, nombre, cargo, bio, habilidades, counter "10+ años", bloque "Lo que te llevas" (4 checks) |
| **Testimonios — sección 7** | `src/shared/sections/index-4/Section7.tsx` | `#testimonios` | Reseñas de clientes (texto + rating), fondo con imagen |
| **Blog / Artículos — sección 8** | `src/shared/sections/index-4/Section8.tsx` | `#blog` | 4 tarjetas de artículos (links a rutas `/blog/*` aún sin página real). Botón "Ver todos" eliminado. |
| **Footer** | `src/shared/footer/Footer1.tsx` | — | Layout 2 columnas: izquierda (logo, email, social, nav, wordmark "Haza") + derecha (ChatWidget height=420). Chat sin `id`. |
| **Botones flotantes (bottom-right)** | `src/shared/elements/FloatingButtons.tsx` | — | "Chat" (abre ChatWidget overlay) + "Cotizar" (scroll a #cotizador). Usan createPortal para salir del smooth-wrapper de GSAP. Botón "ir arriba" (`BackToTop`) está en esquina inferior **izquierda**. |
| **Widget de chat reutilizable** | `src/shared/elements/ChatWidget.tsx` | — | Lógica y UI del chatbot; acepta prop `onClose` para uso como overlay. Usado en: (1) FloatingButtons overlay, (2) Footer derecha (height=420). `scrollIntoView` usa `block:"nearest"` para no arrastrar la página. |

## Páginas de producto

| Ruta | Slug | Producto | URL demo (`DEMO_*_URL`) | Imagen demo (`DEMO_*_IMG`) |
|---|---|---|---|---|
| `/producto/basics` | `basics` | Basics $5,900 | `https://haza.help` | `img-82.webp` |
| `/producto/la-carta` | `la-carta` | La Carta $12,900 | `#` → TODO | `img-81.webp` → TODO |
| `/producto/vidaclinica` | `vidaclinica` | VidaClínica $12,900 | `#` → TODO | `clinica.webp` → TODO |
| `/producto/cotizapro` | `cotizapro` | CotizaPro $12,900 | `#` → TODO | `img-83.webp` → TODO |
| `/producto/selecto` | `selecto` | Selecto $12,900 | `#` → TODO | `img-84.webp` → TODO |
| `/producto/reserva-mas` | `reserva-mas` | Reserva+ $12,900 | `#` → TODO | `img-85.webp` → TODO |

- **Plantilla única**: `src/pages/ProductPage.tsx` — alimentada por `PRODUCT_CATALOG` de `precios-config.ts`
- **Datos de features**: campo `features[]` en cada constante de `src/hm/precios-config.ts`
- **Constantes de demo** (URL e imagen por producto): al inicio de `src/pages/ProductPage.tsx` — `DEMO_BASICS_URL`, `DEMO_LA_CARTA_URL`, `DEMO_VIDACLINICA_URL`, `DEMO_COTIZAPRO_URL`, `DEMO_SELECTO_URL`, `DEMO_RESERVA_MAS_URL` y sus equivalentes `_IMG`. Reemplazar ahí cuando exista cada sitio demo real.
- **Bloque demo en página**: label "DEMO", imagen 16:9 (placeholder), nombre del producto, link "Ver sitio" solo visible cuando `url !== "#"`.
- **Clientes reales (Las Frescas, Greek Gym)**: siguen en `src/hm/clientes-config.ts` — no se usan en ProductPage, disponibles para secciones de casos de éxito.
- **Nav desde producto → home**: `sessionStorage.setItem("scrollTo", section)` + `navigate("/")`. Home4Page lee en `useEffect` y hace scroll tras 800ms (GSAP init delay).
- **Routing**: `src/App.tsx` — `BrowserRouter` + `/producto/:slug` route

## Tokens de color

| Token | Valor | Uso |
|---|---|---|
| `--color-terracota` | `#C1633C` | **ACCION** — botones CTA, estados activos/seleccionados en cotizador, focus |
| `--color-terracota-bg` | `rgba(193,99,60,0.12)` | Fondo semitransparente para estado activo/seleccionado |
| `--color-terracota-text` | `#2B1006` | Texto oscuro sobre fondo terracota |
| `--color-indigo` | `#3F4B8C` | **CLASIFICACION** — color sólido (no se usa directamente en UI) |
| `--color-indigo-bg` | `#2B3060` | Fondo oscuro de etiqueta de clasificación |
| `--color-indigo-text` | `#AAB4E8` | Texto claro de etiqueta / precio / badge de categoría |

**Fuente de verdad:** `public/assets/css/haza-tokens.css` (cargado en `index.html` después de `main.css`).
No usar valores hex de naranja (`#FF6530`, `#F0460E`) directamente en ningún archivo — referenciar siempre los tokens.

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
| **Service Worker** | `public/sw.js` | Network-first para HTML/navegación; cache-first para assets estáticos. Cache versionado `haza-v2` — bumping invalida caches en navegadores de usuarios anteriores. |

## Layouts y efectos globales

| Qué es | Archivo | Qué contiene |
|---|---|---|
| **Layout principal** | `src/layouts/MainLayout.tsx` | Envuelve todas las páginas, monta Header4 + Footer1 + GlobalEffects |
| **Efectos globales** | `src/shared/effects/GlobalEffects.tsx` | Monta FadeAnimEffect (scroll reveal), RevealText, OdometerCounter |
| **Scroll suave** | `src/shared/effects/SmoothScrollEffect.tsx` | GSAP ScrollSmoother; expone `window.__gsapSmoother` |
| **Scroll reveal** | `src/shared/effects/FadeAnimEffect.tsx` | Anima elementos con clase `at_fade_anim` al entrar en viewport |
| **Tema oscuro permanente** | `public/scripts/theme-init.js` + `index.html` + `ThemeRouteSync.tsx` | El sitio es **exclusivamente modo oscuro**. No existe alternancia de tema ni toggle visible. `theme-init.js` fuerza `data-bs-theme="dark"` antes de que React monte. `ThemeRouteSync` lo refuerza en cada cambio de ruta. La preferencia del sistema operativo (`prefers-color-scheme`) es ignorada intencionalmente. El hook `useTheme.ts` fue eliminado. |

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
- **Section2.tsx (4 tarjetas Diseño web / Cotizador / SEO / Tienda)**: eliminada de Home4Page. El archivo existe pero no se monta.
- **Sección "Proyecto a Medida" independiente**: fusionada como tarjeta dentro de Section4.
- **Bloque "Lo que te llevas" en Section4**: movido a Section6 (Quién está detrás).
- **Bloque editorial "¿Tu operación necesita más...?"**: reemplazado por tarjeta en grid.
- **FOOTER_NAV en Section1**: eliminado (era la franja de 4 atajos al fondo del hero).
- **Section3.tsx (cuadrícula de precios clara)**: eliminada de Home4Page. El archivo existe como stub pero no se monta.
- **Section9.tsx (chat embebido en página)**: eliminada de Home4Page. El archivo existe pero no se monta. El chat vive en footer (col derecha) y en `FloatingButtons.tsx` como overlay via createPortal.
- **PWA banner en Section4**: eliminado del JSX. `manifest.json` y `sw.js` siguen activos.
- **Botón "Ver todos los artículos"** (Section8): eliminado — no existe página `/blog` todavía.
- **Links `/creaciones`** (Section4): reemplazados por links a `/producto/la-carta` (demo más completo). Tags de producto ahora enlazan a `/producto/:slug`.
