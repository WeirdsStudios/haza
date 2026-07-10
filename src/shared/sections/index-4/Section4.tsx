// Home 4 — Sección 4: Productos + Precios + Mantenimiento (sección unificada)
// Reemplaza la antigua sección de Ejemplos genéricos + la cuadrícula de precios clara
import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";
import RevealText from "@/shared/effects/RevealText";
import PwaInstallBanner from "@/shared/elements/PwaInstallBanner";
import {
    BASICS, LA_CARTA, VIDA_CLINICA, COTIZA_PRO, SELECTO, RESERVA_PLUS,
    MANT_ESENCIAL, MANT_PRIORITARIO, waLink,
} from "@/hm/precios-config";
import { CLIENTES_LA_CARTA, CLIENTES_VIDA_CLINICA } from "@/hm/clientes-config";

type ClienteRef = { nombre: string; link: string; desc: string };

type ProductTileData = {
    id: string;
    name: string;
    badge: string;
    desc: string;
    price: string;
    delivery: string;
    img: string;
    waMsg: string;
    example: ClienteRef | null;
};

const PRODUCT_TILES: ProductTileData[] = [
    {
        id: "basics",
        name: BASICS.nombre,
        badge: "PRESENCIA DIGITAL",
        desc: "Sitio completo, catálogo con WhatsApp por ítem y SEO básico. Para cualquier tipo de negocio.",
        price: `${BASICS.precio} MXN`,
        delivery: BASICS.entrega,
        img: "/assets/imgs/pages/img-82.webp",
        waMsg: BASICS.waMsg,
        example: null,
    },
    {
        id: "laCarta",
        name: LA_CARTA.nombre,
        badge: "RESTAURANTES Y ALIMENTOS",
        desc: "Menú digital, galería de platillos y pedidos directos por WhatsApp.",
        price: `${LA_CARTA.precio} MXN`,
        delivery: LA_CARTA.entrega,
        img: "/assets/imgs/pages/img-81.webp",
        waMsg: LA_CARTA.waMsg,
        example: CLIENTES_LA_CARTA[0],
    },
    {
        id: "vidaClinica",
        name: VIDA_CLINICA.nombre,
        badge: "SALUD · BELLEZA · WELLNESS",
        desc: "Agenda de citas en tu sitio. Sin mensualidades crecientes ni depender de apps de terceros.",
        price: `${VIDA_CLINICA.precio} MXN`,
        delivery: VIDA_CLINICA.entrega,
        img: "/assets/imgs/pages/img-80.webp",
        waMsg: VIDA_CLINICA.waMsg,
        example: CLIENTES_VIDA_CLINICA[0],
    },
    {
        id: "cotizaPro",
        name: COTIZA_PRO.nombre,
        badge: "SERVICIOS PROFESIONALES",
        desc: "Cotizador con reglas condicionales, panel de leads y PDF. Tus clientes cotizan solos.",
        price: `${COTIZA_PRO.precio} MXN`,
        delivery: COTIZA_PRO.entrega,
        img: "/assets/imgs/pages/img-83.webp",
        waMsg: COTIZA_PRO.waMsg,
        example: null,
    },
    {
        id: "selecto",
        name: SELECTO.nombre,
        badge: "RETAIL Y E-COMMERCE",
        desc: "Carrito de compra real, Mercado Pago e inventario básico. Tu tienda en línea funcionando.",
        price: `${SELECTO.precio} MXN`,
        delivery: SELECTO.entrega,
        img: "/assets/imgs/pages/img-84.webp",
        waMsg: SELECTO.waMsg,
        example: null,
    },
    {
        id: "reservaPlus",
        name: RESERVA_PLUS.nombre,
        badge: "HOSPITALIDAD Y TURISMO",
        desc: "Reservas por fecha con cobro de anticipo. Para hoteles, hostales, tours y experiencias.",
        price: `${RESERVA_PLUS.precio} MXN`,
        delivery: RESERVA_PLUS.entrega,
        img: "/assets/imgs/pages/img-85.webp",
        waMsg: RESERVA_PLUS.waMsg,
        example: null,
    },
];

const REAL_EXAMPLES = PRODUCT_TILES.filter((t) => t.example !== null);
const PRODUCT_TAGS = PRODUCT_TILES.map((t) => t.name.toUpperCase());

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

const MINI_CHECK = (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="#FF6530" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

function ProductTile({ name, badge, desc, price, delivery, img, waMsg, example }: ProductTileData) {
    return (
        <div style={{
            borderRadius: 12,
            overflow: 'hidden',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
        }}>
            <img
                src={img}
                alt={name}
                style={{ width: '100%', height: 130, objectFit: 'cover', display: 'block', flexShrink: 0 }}
                loading="lazy"
            />
            <div style={{ padding: '0.875rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--at-theme-primary)', display: 'block', marginBottom: 4 }}>
                    {badge}
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 4, marginBottom: 2 }}>
                    <h6 style={{ color: '#fff', fontSize: 13, fontWeight: 700, marginBottom: 0, lineHeight: 1.2 }}>{name}</h6>
                    <span style={{ color: '#FF6530', fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}>{price}</span>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 9, display: 'block', marginBottom: 6 }}>
                    Entrega: {delivery}
                </span>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, lineHeight: 1.45, margin: '0 0 8px', flex: 1 }}>
                    {desc}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: example ? 'space-between' : 'flex-end', gap: 6, flexWrap: 'wrap' }}>
                    {example && (
                        <a
                            href={example.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card_case__studies-tag"
                            title={example.desc}
                        >
                            ↗ {example.nombre}
                        </a>
                    )}
                    <a
                        href={waLink(waMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: 10, fontWeight: 700, color: '#FF6530', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 3 }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    >
                        CONSULTAR {PLUS_ICON}
                    </a>
                </div>
            </div>
        </div>
    );
}

function MaintCard({
    name, price, priceUnit, forProduct, features, waMsg,
}: {
    name: string;
    price: string;
    priceUnit: string;
    forProduct: string;
    features: string[];
    waMsg: string;
}) {
    return (
        <div style={{
            borderRadius: 10,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            padding: '1rem 1.125rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            height: '100%',
        }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 6 }}>
                <h6 style={{ color: '#fff', fontWeight: 700, fontSize: 12, margin: 0, lineHeight: 1.3 }}>{name}</h6>
                <span style={{ color: '#FF6530', fontWeight: 700, fontSize: 12, whiteSpace: 'nowrap', flexShrink: 0 }}>
                    {price}<span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{priceUnit}</span>
                </span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, display: 'block' }}>Para: {forProduct}</span>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
                {features.map((f) => (
                    <li key={f} style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, display: 'flex', alignItems: 'flex-start', gap: 6, lineHeight: 1.4 }}>
                        {MINI_CHECK}
                        {f}
                    </li>
                ))}
            </ul>
            <a
                href={waLink(waMsg)}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 10, fontWeight: 700, color: '#FF6530', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 3, paddingTop: 4 }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
                PREGUNTAR {PLUS_ICON}
            </a>
        </div>
    );
}

export default function Section4() {
    return (
        <>
        {/* Anchor separado para que "Ver precios" en Section2 siga funcionando */}
        <span id="precios" style={{ display: 'block', position: 'relative', top: 0 }} />

        <div className="container-2200 bg-neutral-50 pt-30" id="demos">
            <section className="sec-4-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative border-100" style={{ background: '#101010' }}>
                <div className="container">

                    {/* ── Encabezado de sección ── */}
                    <div className="row align-items-end g-4 at_fade_anim" data-fade-from="bottom" data-delay="0.1">
                        <div className="col-xxl-6 col-lg-6">
                            <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">Sistemas que construimos</span>
                                    <span className="text-2">Sistemas que construimos</span>
                                </span>
                                <i>{ARROW_SVG}{ARROW_SVG}</i>
                            </span>
                            <h3 className="reveal-text mb-0">
                                <RevealText>{PRODUCT_TILES.length} productos para tu tipo de negocio. Precio claro desde el primer mensaje.</RevealText>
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

                {/* ── Bloque editorial + grid de productos ── */}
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
                                                {PRODUCT_TILES.length} productos listos para tu negocio
                                            </Link>
                                        </h4>
                                        <p className="card_case__studies-desc">
                                            Basics para arrancar rápido. La Carta, VidaClínica, CotizaPro, Selecto y Reserva+ para tu industria específica. Precio fijo desde el primer mensaje.
                                        </p>
                                        <div className="card_case__studies-metrics">
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={PRODUCT_TILES.length} prefix="" suffix="" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">Productos disponibles</span>
                                            </div>
                                            <div className="card_case__studies-metric-divider" />
                                            <div className="card_case__studies-metric">
                                                <h4 className="card_case__studies-metric-value mb-0">
                                                    <OdometerCounter count={REAL_EXAMPLES.length} prefix="" suffix="" />
                                                </h4>
                                                <span className="card_case__studies-metric-label">Con ejemplo real de como se vera tu sitio web</span>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-end justify-content-between mt-auto pt-50">
                                            <div className="card_case__studies-tags">
                                                {PRODUCT_TAGS.map((tag) => (
                                                    <Link key={tag} to="#" className="card_case__studies-tag">{tag}</Link>
                                                ))}
                                            </div>
                                            <Link to="/creaciones" className="card_case__studies-link text-white">
                                                <span className="text-white text-nowrap">EXPLORAR DEMOS</span>
                                                {PLUS_ICON}
                                            </Link>
                                        </div>
                                    </div>

                                    {/* Columna derecha: grid 3×2 de los 6 productos */}
                                    <div className="card_case__studies-right">
                                        <div className="row g-3">
                                            {PRODUCT_TILES.map((tile) => (
                                                <div key={tile.id} className="col-6">
                                                    <ProductTile {...tile} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Mantenimiento mensual ── */}
                    <div style={{ marginTop: '3rem' }}>
                        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', display: 'block', marginBottom: '1rem' }}>
                            Mantenimiento mensual · opcional
                        </span>
                        <div className="row g-3">
                            <div className="col-lg-6">
                                <MaintCard
                                    name={MANT_ESENCIAL.nombre}
                                    price={MANT_ESENCIAL.precio}
                                    priceUnit={MANT_ESENCIAL.priceUnit}
                                    forProduct={MANT_ESENCIAL.para}
                                    features={[
                                        "Hosting y dominio incluidos",
                                        "Cambios menores de contenido",
                                        "Soporte por WhatsApp",
                                    ]}
                                    waMsg={MANT_ESENCIAL.waMsg}
                                />
                            </div>
                            <div className="col-lg-6">
                                <MaintCard
                                    name={MANT_PRIORITARIO.nombre}
                                    price={MANT_PRIORITARIO.precio}
                                    priceUnit={MANT_PRIORITARIO.priceUnit}
                                    forProduct={MANT_PRIORITARIO.para}
                                    features={[
                                        "Todo lo del Esencial",
                                        "Cambios de diseño y funcionalidad",
                                        "Respuesta en 24 h",
                                    ]}
                                    waMsg={MANT_PRIORITARIO.waMsg}
                                />
                            </div>
                        </div>

                        {/* ── 100% a la Medida — franja angosta ── */}
                        <div style={{
                            marginTop: '1rem',
                            padding: '1rem 1.25rem',
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: 10,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '0.75rem',
                        }}>
                            <div>
                                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>
                                    Proyecto especial
                                </span>
                                <span style={{ color: '#fff', fontWeight: 700, fontSize: 13 }}>100% a la Medida</span>
                                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginLeft: 8 }}>
                                    — Arquitectura diseñada para tu operación. Cualquier integración.
                                </span>
                            </div>
                            <a
                                href={waLink("Hola, me interesa un proyecto 100% a la medida. ¿Podemos agendar una llamada?")}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ fontSize: 10, fontWeight: 700, color: '#FF6530', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 3, flexShrink: 0 }}
                                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                            >
                                AGENDA UNA LLAMADA {PLUS_ICON}
                            </a>
                        </div>
                    </div>

                </div>

            </section>
        </div>

        {/* PWA install banner — full width, below demos grid */}
        <div
            className="container-2200 mx-lg-3 mx-2 at_fade_anim"
            data-fade-from="bottom"
            data-delay="0.1"
            style={{
                marginTop: '2rem',
                marginBottom: '2rem',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 16,
                padding: 'clamp(1.5rem, 4vw, 2.5rem)',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'clamp(1rem, 3vw, 2rem)',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}
        >
            <div style={{ flex: 1, minWidth: 220 }}>
                <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', display: 'block', marginBottom: 8 }}>
                    PWA · Progresive Web App
                </span>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: 'clamp(1rem, 2vw, 1.25rem)', margin: '0 0 6px', lineHeight: 1.3 }}>
                    Haza también funciona como app — sin App Store.
                </p>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0, lineHeight: 1.55 }}>
                    Android/Chrome: toca los 3 puntos → "Instalar app". iPhone/Safari: toca Compartir → "Agregar a inicio".
                    Para desinstalar: mantén el ícono → Eliminar / Desinstalar.
                </p>
            </div>
            <div style={{ flexShrink: 0 }}>
                <PwaInstallBanner />
            </div>
        </div>
        </>
    );
}
