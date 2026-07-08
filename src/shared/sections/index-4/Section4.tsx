import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import RevealText from "@/shared/effects/RevealText";
import PwaInstallBanner from "@/shared/elements/PwaInstallBanner";

// Home 4 — Sección 4: Ejemplos reales
// Incluye: 5 demos por industria + tarjeta "100% a la Medida" + tarjeta PWA demo

const WA_MEDIDA = "https://wa.me/5215612934010?text=Hola%2C+me+interesa+un+proyecto+100%25+a+la+medida.+%C2%BFPodemos+agendar+una+llamada%3F";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const ARROW_CIRCLE = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z" fill="currentColor" />
    </svg>
);

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

// Las 5 tarjetas de demos por industria — cada una enlaza a /creaciones
const DEMO_CARDS = [
    {
        title: "Consultorio + Cotizador",
        badge: "SALUD Y BIENESTAR",
        desc: "Sitio para consultorio o spa con galería, servicios, cotizador de tratamientos y WhatsApp.",
        img: "/assets/imgs/pages/img-80.webp",
        link: "/creaciones",
    },
    {
        title: "Restaurante + Menú digital",
        badge: "RESTAURANTES Y ALIMENTOS",
        desc: "Menú en línea, galería de platillos y botón de pedido por WhatsApp o llamada.",
        img: "/assets/imgs/pages/img-81.webp",
        link: "/creaciones",
    },
    {
        title: "Clínica + Citas en línea",
        badge: "CLÍNICAS Y DENTISTAS",
        desc: "Sitio con calendario de citas, galería de casos y mapa de ubicación. Listo para Google.",
        img: "/assets/imgs/pages/img-82.webp",
        link: "/creaciones",
    },
    {
        title: "Taller + Catálogo de servicios",
        badge: "SERVICIOS TÉCNICOS",
        desc: "Servicios listados con precios referenciales, cotizador de reparaciones y fotos de trabajos.",
        img: "/assets/imgs/pages/img-83.webp",
        link: "/creaciones",
    },
    {
        title: "Tienda en línea completa",
        badge: "RETAIL Y BOUTIQUE",
        desc: "Catálogo con fotos, carrito de compra y pago con Mercado Pago. Plan Tienda $8,999 MXN.",
        img: "/assets/imgs/pages/img-84.webp",
        link: "/creaciones",
    },
];

// Tarjeta estilo demo reutilizable
function DemoCard({ title, badge, desc, img, link }: typeof DEMO_CARDS[0]) {
    return (
        <Link
            to={link}
            className="text-decoration-none d-block"
            style={{ borderRadius: 12, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', transition: 'transform 0.2s', height: '100%' }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
            <img src={img} alt={title} style={{ width: '100%', height: 130, objectFit: 'cover', display: 'block' }} loading="lazy" />
            <div style={{ padding: '0.875rem' }}>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--at-theme-primary)', display: 'block', marginBottom: 4 }}>{badge}</span>
                <h6 style={{ color: '#fff', fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.2 }}>{title}</h6>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, lineHeight: 1.45, margin: 0 }}>{desc}</p>
            </div>
        </Link>
    );
}

export default function Section4() {
    return (
        <div className="container-2200 bg-neutral-50 pt-30" id="demos">
            <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative border-100" style={{ background: '#101010' }}>
                <div className="container">

                    {/* ── Encabezado de sección ── */}
                    <div className="row align-items-end g-4 at_fade_anim" data-fade-from="bottom" data-delay="0.1">
                        <div className="col-xxl-6 col-lg-6">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">Sitios que construimos</span>
                                    <span className="text-2">Sitios que construimos</span>
                                </span>
                                <i>{ARROW_SVG}{ARROW_SVG}</i>
                            </span>
                            {/* Título actualizado: total de tarjetas = 5 demos + 1 a la medida + 1 PWA = 7 */}
                            <h3 className="reveal-text mb-0">
                                <RevealText>7 ejemplos reales de sitios y herramientas para diferentes tipos de negocio.</RevealText>
                            </h3>
                        </div>
                        <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                            <div className="at-btn-group at-btn-group-transparent at_fade_anim" data-delay=".5" data-fade-from="bottom" data-ease="bounce">
                                <Link className="at-btn-circle" to="/creaciones">{ARROW_CIRCLE}</Link>
                                <Link className="at-btn z-index-1" to="/creaciones">Ver todos los demos</Link>
                                <Link className="at-btn-circle" to="/creaciones">{ARROW_CIRCLE}</Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Bloque grande (featured) + grid de tarjetas ── */}
                <div className="container pt-70">
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="card_case__studies-list">
                                <div className="card_case__studies-card">

                                    {/* Columna izquierda: copy editorial */}
                                    <div className="card_case__studies-left">
                                        <span className="card_case__studies-featured-tag">DISPONIBLE AHORA</span>
                                        <h4 className="card_case__studies-title">
                                            <Link to="/creaciones">
                                                7 ejemplos reales de sitios para negocios
                                            </Link>
                                        </h4>
                                        <p className="card_case__studies-desc">
                                            Consultorio, restaurante, tienda, servicios profesionales, spa — todos con cotizador o tienda integrada. Más una opción 100% a la medida y demo para instalar como app en tu celular.
                                        </p>
                                        {/* Contador de ejemplos actualizado */}
                                        <div className="card_case__studies-metrics">
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={7} prefix="" suffix="" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">Ejemplos disponibles</span>
                                            </div>
                                            <div className="card_case__studies-metric-divider" />
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={4} prefix="" suffix="" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">Planes claros de precio</span>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-end justify-content-between mt-auto pt-50">
                                            <div className="card_case__studies-tags">
                                                {["RESERVAS", "E-COMMERCE", "COTIZADOR", "RESTAURANTE", "CLÍNICA"].map((tag) => (
                                                    <Link key={tag} to="#" className="card_case__studies-tag">{tag}</Link>
                                                ))}
                                            </div>
                                            <Link to="/creaciones" className="card_case__studies-link text-white">
                                                <span className="text-white text-nowrap">EXPLORAR DEMOS</span>
                                                {PLUS_ICON}
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Columna derecha: grid 2×3 de tarjetas
                                        Fila 1: demos 1 y 2
                                        Fila 2: demos 3 y 4
                                        Fila 3: demo 5 y tarjeta "100% a la Medida"
                                        Fila 4: tarjeta PWA centrada */}
                                    <div className="card_case__studies-right">
                                        <div className="row g-3">

                                            {/* Demos 1–4 en 2×2 */}
                                            {DEMO_CARDS.slice(0, 4).map((demo) => (
                                                <div key={demo.title} className="col-6">
                                                    <DemoCard {...demo} />
                                                </div>
                                            ))}

                                            {/* Demo 5 y tarjeta "100% a la Medida" en la misma fila */}
                                            <div className="col-6">
                                                <DemoCard {...DEMO_CARDS[4]} />
                                            </div>

                                            {/* Tarjeta "100% a la Medida" — misma estética que los demos
                                                pero con botón de llamada en vez de link a demo */}
                                            <div className="col-6">
                                                <div style={{ borderRadius: 12, overflow: 'hidden', background: 'rgba(255,101,48,0.08)', border: '1px solid rgba(255,101,48,0.25)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                                                    {/* Patrón de fondo decorativo en vez de foto */}
                                                    <div style={{ height: 130, background: 'linear-gradient(135deg, #1a0d08 0%, #2d1208 50%, #1a0808 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.35 }}>
                                                            <path d="M24 4L44 14V34L24 44L4 34V14L24 4Z" stroke="#FF6530" strokeWidth="2" strokeLinejoin="round" />
                                                            <path d="M24 4V44M4 14L44 34M44 14L4 34" stroke="#FF6530" strokeWidth="1" strokeOpacity="0.5" />
                                                        </svg>
                                                    </div>
                                                    <div style={{ padding: '0.875rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                                        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#FF6530', display: 'block', marginBottom: 4 }}>
                                                            100% A LA MEDIDA
                                                        </span>
                                                        <h6 style={{ color: '#fff', fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.2 }}>
                                                            Proyecto personalizado
                                                        </h6>
                                                        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, lineHeight: 1.45, margin: '0 0 0.75rem', flex: 1 }}>
                                                            Reservas, inventario, multi-usuario, app nativa. Se estima según tu operación — desde $60,000 MXN.
                                                        </p>
                                                        {/* Botón de llamada — no hay demo que mostrar */}
                                                        <a
                                                            href={WA_MEDIDA}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            style={{ fontSize: 11, fontWeight: 700, color: '#FF6530', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                                                            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                                                            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                                                        >
                                                            Agenda una llamada →
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Tarjeta PWA — cómo instalar/desinstalar haza.help como app
                                                Centrada sola en su fila usando offset */}
                                            <div className="col-6 offset-3">
                                                <PwaCard />
                                            </div>

                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    );
}

// Tarjeta de demo PWA — invite a instalar haza.help como app y explica cómo desinstalar
function PwaCard() {
    return (
        <div style={{ borderRadius: 12, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Encabezado visual */}
            <div style={{ height: 130, background: 'linear-gradient(135deg, #0a0f1a 0%, #0d1a2e 50%, #0a0f1a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, gap: 16 }}>
                {/* Ícono de pantalla de inicio con app encima */}
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.7 }}>
                    <rect x="2" y="2" width="32" height="32" rx="8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                    <rect x="8" y="8" width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.15)" />
                    <rect x="19" y="8" width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.15)" />
                    <rect x="8" y="19" width="9" height="9" rx="2.5" fill="#FF6530" fillOpacity="0.8" />
                    <rect x="19" y="19" width="9" height="9" rx="2.5" fill="rgba(255,255,255,0.15)" />
                </svg>
            </div>

            <div style={{ padding: '0.875rem', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--at-theme-primary)', display: 'block' }}>
                    DEMO: PWA
                </span>
                <h6 style={{ color: '#fff', fontSize: 13, fontWeight: 700, marginBottom: 0, lineHeight: 1.2 }}>
                    Instala este sitio como app
                </h6>

                {/* Instrucciones de instalación */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Instalar</span>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10.5, lineHeight: 1.45, margin: 0 }}>
                        <strong style={{ color: 'rgba(255,255,255,0.75)' }}>Android/Chrome:</strong> toca los 3 puntos → "Instalar app" o usa el botón de abajo.
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10.5, lineHeight: 1.45, margin: 0 }}>
                        <strong style={{ color: 'rgba(255,255,255,0.75)' }}>iPhone/Safari:</strong> toca <strong>Compartir</strong> (cuadro con flecha) → <strong>"Agregar a inicio"</strong>.
                    </p>
                </div>

                {/* Instrucciones de desinstalación */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Desinstalar</span>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10.5, lineHeight: 1.45, margin: 0 }}>
                        <strong style={{ color: 'rgba(255,255,255,0.75)' }}>Android:</strong> mantén presionado el ícono → <strong>"Desinstalar"</strong> o arrástralo a la papelera.
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 10.5, lineHeight: 1.45, margin: 0 }}>
                        <strong style={{ color: 'rgba(255,255,255,0.75)' }}>iPhone:</strong> mantén presionado el ícono → <strong>"Eliminar marcador web"</strong>.
                    </p>
                </div>

                {/* Botón de instalación automática — solo aparece si el navegador lo permite */}
                <div style={{ marginTop: 'auto' }}>
                    <PwaInstallBanner />
                </div>
            </div>
        </div>
    );
}
