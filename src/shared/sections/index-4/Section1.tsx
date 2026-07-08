import { Link } from "react-router-dom";
// Home 4 Section 1 - Hero (AI & Technology Agency)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const TAG_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path
            d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
            fill="currentColor"
        />
    </svg>
);

const CARDS_IMGS = [
    "/assets/imgs/pages/img-43-lg.webp",
    "/assets/imgs/pages/img-74.webp",
    "/assets/imgs/pages/img-75.webp",
];

const TAGS = ["Diseño Web", "Precio desde $5,499", "Entrega en 3 semanas", "Cotizador incluido"];

const FOOTER_NAV = [
    { label: "Plan Negocio ↗", href: "#precios" },
    { label: "Plan Tienda ↗", href: "#precios" },
    { label: "Demo Cotizador ↗", href: "#cotizador" },
    { label: "WhatsApp ↗", href: "https://wa.me/5215612934010?text=Hola%2C+me+interesa+un+sitio+web+para+mi+negocio." },
];

function AtBtn({
    href,
    children,
    className = "",
}: {
    href: string;
    children: React.ReactNode;
    className?: string;
}) {
    const cls = `at-btn text-white rounded-3 ${className}`.trim();
    const hoverIn = (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.45)'; };
    const hoverOut = (e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; };
    const inner = <><span>{children}</span><i>{ARROW_SVG}{ARROW_SVG}</i></>;
    const baseStyle: React.CSSProperties = { transition: 'transform 0.18s ease, box-shadow 0.18s ease' };
    if (href.startsWith("http") || href.startsWith("#")) {
        return (
            <a href={href} className={cls} style={baseStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {inner}
            </a>
        );
    }
    return <Link to={href} className={cls} style={baseStyle} onMouseEnter={hoverIn as never} onMouseLeave={hoverOut as never}>{inner}</Link>;
}

function AtBtnBorder({ href, label }: { href: string; label: string }) {
    const isExternal = href.startsWith("http") || href.startsWith("#");
    const cls = "at-btn at-btn-border-white ps-2 pt-20 pb-20 pe-2 text-white bg-transparent rounded-0 border-bottom-0 border-start-0 border-end-0 w-100";
    const inner = (
        <>
            <span>
                <span className="text-1">{label}</span>
                <span className="text-2">{label}</span>
            </span>
            <i>
                {ARROW_SVG}
                {ARROW_SVG}
            </i>
        </>
    );
    if (isExternal) {
        return (
            <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {inner}
            </a>
        );
    }
    return <Link to={href} className={cls}>{inner}</Link>;
}

export default function Section1() {
    return (
        <div className="bg-neutral-50">
            <div className="container-2200 sec-1-home-4-wrap p-relative z-0" style={{ paddingTop: '70px' }}>
                <div
                    className="sec-1-home-4 bg-linear-opacity p-relative bg-cover mt-20 rounded-5 mx-lg-3 mx-2"
                    data-background="/assets/imgs/pages/bg-img-4.webp"
                >
                    <div className="container p-relative z-index-1">
                        <div className="row align-items-start">
                            <div className="col-12">
                                <span className="sec-1-home-4__tagline d-inline-block mb-30">
                                    [ Sitios web para negocios ]
                                </span>
                            </div>
                            <div className="col-xxl-5 col-lg-5 mb-5 mb-lg-0 pe-xxl-5 at_fade_anim" data-fade-from="bottom" data-delay="0.1">
                                <h4 className="sec-1-home-4__headline fw-600 text-white mb-3 lh-1">
                                    Construimos software a medida para empresas que ya operan y quieren escalar.
                                </h4>
                                <p className="text-white opacity-75 mb-4 mb-md-5" style={{ fontSize: 16, lineHeight: 1.6 }}>
                                    Diseño mobile-first, cotizador en línea y SEO básico incluidos. Sin contratos largos, sin letra chica — solo tu negocio en internet funcionando.
                                </p>
                                <div className="sec-1-home-4__btns d-flex flex-wrap gap-3">
                                    <AtBtn href="#precios">
                                        <span className="text-1">VER PRECIOS</span>
                                        <span className="text-2">VER PRECIOS</span>
                                    </AtBtn>
                                    <AtBtn href="https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio.">
                                        <span className="text-1">WHATSAPP</span>
                                        <span className="text-2">WHATSAPP</span>
                                    </AtBtn>
                                </div>
                            </div>
                            <div className="col-xxl-4 col-lg-6 col-md-10 ms-lg-auto mt-lg-0 mt-4">
                                <div className="sec-1-home-4__cards d-flex gap-3 mb-4">
                                    {CARDS_IMGS.map((src, i) => (
                                        <div key={i} className="sec-1-home-4__card rounded-3 overflow-hidden">
                                            <img
                                                src={src}
                                                alt="Haza Munguia"
                                                width={280}
                                                height={200}
                                                className="img-cover w-100 h-100" loading="lazy" />
                                        </div>
                                    ))}
                                </div>
                                <div className="sec-1-home-4__tags d-flex flex-wrap gap-3 mt-40 at_fade_anim" data-fade-from="bottom" data-delay="0.3">
                                    {TAGS.map((tag, i) => (
                                        <Link key={i} to="#" className="sec-1-home-4__tag">
                                            {tag}
                                            {TAG_ARROW_SVG}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Franja inferior de servicios */}
                        <div className="sec-1-home-4__footer-nav d-flex flex-column flex-sm-row flex-wrap align-items-start align-items-sm-center gap-3 pt-30 mt-40" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                            {FOOTER_NAV.map((item) => (
                                <AtBtnBorder key={item.label} href={item.href} label={item.label} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
