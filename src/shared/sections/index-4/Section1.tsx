import { CotizadorWizard } from "@/shared/sections/index-4/CotizadorSection";
// Home 4 — Sección 1: Hero
// Layout: texto (izq, 5 cols) + cotizador (der, 6 cols)
// En mobile: texto arriba, cotizador abajo a ancho completo

export default function Section1() {
    return (
        // Fondo exterior neutro, sin padding-top extra — el hero ya se posiciona
        // debajo del navbar en flujo normal (el navbar no es transparent/absolute)
        <div id="inicio" className="bg-neutral-50">
            <div
                className="container-2200 sec-1-home-4-wrap p-relative z-0"
                // Sobreescribe el padding-top:140px del CSS del template;
                // no necesitamos ese espacio porque el header no es flotante
                style={{ paddingTop: 0 }}
            >
                <div
                    className="sec-1-home-4 bg-linear-opacity p-relative bg-cover mt-2 rounded-5 mx-lg-3 mx-2"
                    data-background="/assets/imgs/pages/bg-img-4.webp"
                    style={{
                        // min-height para que el hero llene el viewport menos la altura del navbar (~52px)
                        minHeight: 'calc(100vh - 52px)',
                        // Flex column para centrar el contenedor verticalmente
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        // Sobreescribe el padding-top:200px del CSS del template
                        paddingTop: 'clamp(48px, 6vh, 80px)',
                        paddingBottom: 'clamp(40px, 5vh, 60px)',
                    }}
                >
                    <div className="container p-relative z-index-1">

                        {/* Tagline encima de todo */}
                        <div className="row mb-2">
                            <div className="col-12">
                                <span className="sec-1-home-4__tagline d-inline-block">
                                    [ Sitios web para negocios ]
                                </span>
                            </div>
                        </div>

                        {/* Fila principal: texto izq + cotizador der */}
                        {/* align-items-center centra verticalmente ambas columnas entre sí */}
                        <div className="row align-items-center g-4 g-lg-5">

                            {/* Columna izquierda: headline, subtítulo, botones */}
                            <div
                                className="col-xxl-5 col-lg-5 at_fade_anim"
                                data-fade-from="bottom"
                                data-delay="0.1"
                            >
                                <h4 className="sec-1-home-4__headline fw-600 text-white mb-3 lh-1">
                                    Tu negocio en internet, funcionando en 3 semanas.
                                </h4>
                                <p className="text-white opacity-75 mb-4" style={{ fontSize: 16, lineHeight: 1.65 }}>
                                    Diseño mobile-first, cotizador interactivo y SEO básico incluidos.
                                    Sin contratos largos, sin letra chica — precio fijo desde el primer mensaje.
                                </p>
                                {/* Botones CTA principales */}
                                <div className="d-flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        className="at-btn text-white rounded-3"
                                        style={{ padding: '14px 28px', fontSize: 13, fontWeight: 700, border: 'none', cursor: 'pointer' }}
                                        onClick={() => {
                                            const t = document.querySelector("#precios");
                                            if (!t) return;
                                            const s = (window as unknown as { __gsapSmoother?: { scrollTo: (el: Element, smooth: boolean) => void } }).__gsapSmoother;
                                            if (s?.scrollTo) s.scrollTo(t, true);
                                            else t.scrollIntoView({ behavior: "smooth" });
                                        }}
                                    >
                                        <span>
                                            <span className="text-1">VER PRECIOS</span>
                                            <span className="text-2">VER PRECIOS</span>
                                        </span>
                                    </button>
                                    <a
                                        href="https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio."
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="at-btn text-white rounded-3"
                                        style={{ padding: '14px 28px', fontSize: 13, fontWeight: 700, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)' }}
                                    >
                                        <span>
                                            <span className="text-1">WHATSAPP</span>
                                            <span className="text-2">WHATSAPP</span>
                                        </span>
                                    </a>
                                </div>
                            </div>

                            {/* Columna derecha: cotizador embebido
                                En mobile (< lg) ocupa ancho completo debajo del texto */}
                            <div
                                id="cotizador"
                                className="col-xxl-6 col-lg-7 ms-lg-auto"
                                style={{ marginTop: 0 }}
                            >
                                <CotizadorWizard />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
