import { useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { CotizadorWizard } from "@/shared/sections/index-4/CotizadorSection";
// Home 4 — Sección 1: Hero
// Desktop (≥lg): cotizador inline más ancho
// Mobile/Tablet (<lg): botón → modal full-screen (via createPortal para salir del smooth-wrapper GSAP)

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section1() {
    const [wizardOpen, setWizardOpen] = useState(false);

    return (
        <div id="inicio" className="bg-neutral-50">
            <div
                className="container-2200 sec-1-home-4-wrap p-relative z-0"
                style={{ paddingTop: 0 }}
            >
                <div
                    className="sec-1-home-4 bg-linear-opacity p-relative bg-cover mt-2 rounded-5 mx-lg-3 mx-2"
                    data-background="/assets/imgs/pages/bg-img-4.webp"
                    style={{
                        minHeight: 'calc(100vh - 52px)',
                        display: 'flex',
                        flexDirection: 'column',
                        paddingTop: 'clamp(48px, 6vh, 80px)',
                        paddingBottom: 'clamp(40px, 5vh, 60px)',
                    }}
                >
                    <div className="container p-relative z-index-1">

                        {/* Titular */}
                        <div className="row">
                            <div
                                className="col-12 col-lg-8 col-xxl-7 at_fade_anim"
                                data-fade-from="bottom"
                                data-delay="0.1"
                            >
                                <h4 className="sec-1-home-4__headline fw-600 text-white mb-3 lh-1">
                                    Cada negocio es distinto.<br /> Lo que necesitas también.
                                </h4>
                            </div>
                        </div>

                        {/* Subtítulo: col-lg-5 = mismo ancho que el cotizador → borde derecho alineado */}
                        <div className="row">
                            <div
                                className="col-12 col-lg-5 at_fade_anim"
                                data-fade-from="bottom"
                                data-delay="0.15"
                            >
                                <p className="text-white opacity-75 mb-3" style={{ fontSize: 15, lineHeight: 1.5 }}>
                                    Cuéntanos qué vendes y qué te urge resolver. En unos minutos sabrás qué plan encaja contigo, sin adivinar, ni sentirte presionado.
                                </p>
                            </div>
                        </div>

                        {/* Cotizador — desktop: inline más ancho; mobile/tablet: botón → modal */}
                        <div id="cotizador" className="row mt-3">

                            {/* Desktop (≥lg): wizard inline en col más ancho */}
                            <div className="col-lg-5 d-none d-lg-block">
                                <CotizadorWizard />
                            </div>

                            {/* Mobile/Tablet (<lg): botón que abre modal full-screen */}
                            <div className="col-12 d-lg-none">
                                <button
                                    type="button"
                                    className="at-btn rounded-3"
                                    style={{
                                        background: 'var(--color-terracota)',
                                        color: 'var(--color-terracota-text)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(193,99,60,0.4)'; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                                    onClick={() => setWizardOpen(true)}
                                >
                                    <span>
                                        <span className="text-1">Cotizar ahora</span>
                                        <span className="text-2">Cotizar ahora</span>
                                    </span>
                                    <i>{ARROW_SVG}{ARROW_SVG}</i>
                                </button>
                            </div>

                        </div>

                    </div>
                </div>
            </div>

            {/* Modal full-screen para cotizador en mobile/tablet
                Usa createPortal para salir del #smooth-content de GSAP y que position:fixed funcione */}
            {wizardOpen && createPortal(
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9995,
                        background: '#0a0a0a',
                        overflowY: 'auto',
                        padding: 'clamp(1rem, 5vw, 1.5rem)',
                        display: 'flex',
                        flexDirection: 'column',
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem', flexShrink: 0 }}>
                        <button
                            type="button"
                            onClick={() => setWizardOpen(false)}
                            aria-label="Cerrar cotizador"
                            style={{
                                background: 'rgba(255,255,255,0.08)',
                                border: 'none',
                                borderRadius: '50%',
                                width: 40,
                                height: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: '#fff',
                                flexShrink: 0,
                            }}
                        >
                            <X size={18} />
                        </button>
                    </div>
                    <CotizadorWizard />
                </div>,
                document.body
            )}
        </div>
    );
}
