import { Link } from "react-router-dom";
import MainMenu from "@/shared/MainMenu";

// Navbar principal del sitio haza.help
// Altura compacta: sin Topbar, padding mínimo, logo + nav + CTA
export default function Header4() {
    return (
        <header className="z-index-5 bg-neutral-50">
            {/* Contenedor general con margen lateral y borde inferior sutil */}
            <div className="container-2200">
                <div className="at-header-area bg-neutral-0 rounded-4 mx-lg-3 mx-2 mt-1 border-100"
                    style={{ padding: '8px 0' }}>
                    {/* Fila principal: logo | nav central | CTA */}
                    <div className="container">
                        <div className="row align-items-center">

                            {/* Logo */}
                            <div className="col-xxl-3 col-lg-2 col-6">
                                <div className="at-header-logo">
                                    <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                                        <img
                                            src="/assets/imgs/hm/logohm_isotipo.svg"
                                            alt="Haza Munguia"
                                            style={{ height: 28, width: 'auto' }}
                                            loading="lazy"
                                        />
                                        <span style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.02em' }}>
                                            haza.help
                                        </span>
                                    </Link>
                                </div>
                            </div>

                            {/* Nav central — visible solo en desktop (xl+) */}
                            <div className="col-xxl-6 col-lg-7 mx-auto d-none d-xl-flex justify-content-center">
                                <div className="at-main-menu d-inline-flex justify-content-center">
                                    <nav className="at-mobile-menu-active">
                                        <MainMenu />
                                    </nav>
                                </div>
                            </div>

                            {/* CTA derecha: WhatsApp + botón hamburguesa (mobile) */}
                            <div className="col-xxl-3 col-lg-3 col-6">
                                <div className="at-header-right gap-3 d-flex justify-content-end align-items-center">
                                    {/* CTA desktop: WhatsApp directo */}
                                    <a
                                        className="at-btn d-none d-md-block text-white"
                                        href="https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ fontSize: 12, padding: '10px 20px' }}
                                    >
                                        <span>
                                            <span className="text-1">WhatsApp</span>
                                            <span className="text-2">WhatsApp</span>
                                        </span>
                                    </a>
                                    {/* Botón hamburguesa — solo mobile/tablet */}
                                    <button
                                        type="button"
                                        className="at-menu-bar at-header-sidebar-btn d-xl-none"
                                        aria-label="Abrir menú"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="14" viewBox="0 0 20 14" fill="none">
                                            <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Sticky hamburger que aparece al hacer scroll (comportamiento heredado del template) */}
                <button
                    id="header-sticky"
                    type="button"
                    className="hamburger-open-btn hamburger-sticky-menu"
                    aria-label="Menú"
                >
                    <span>MENU</span>
                    <span className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M4 5h5v5H4zM14 5h5v5h-5zM4 14h5v5H4zM14 14h5v5h-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </span>
                </button>
            </div>
        </header>
    );
}
