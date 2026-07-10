import { CotizadorWizard } from "@/shared/sections/index-4/CotizadorSection";
// Home 4 — Sección 1: Hero
// Layout: columna única — título, subtítulo y cotizador de arriba a abajo

export default function Section1() {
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

                        {/* Titular y subtítulo */}
                        <div className="row">
                            <div
                                className="col-12 col-lg-8 col-xxl-7 at_fade_anim"
                                data-fade-from="bottom"
                                data-delay="0.1"
                            >
                                <h4 className="sec-1-home-4__headline fw-600 text-white mb-3 lh-1">
                                    Cada negocio es distinto.<br /> Lo que necesitas también.
                                </h4>
                                <p className="text-white opacity-75 mb-3" style={{ fontSize: 15, lineHeight: 1.5 }}>
                                    Cuéntanos qué vendes y qué te urge resolver. <br></br>En unos minutos sabrás qué plan encaja contigo,<br></br> sin adivinar, ni sentirte presionado.<br></br>
                                </p>
                            </div>
                        </div>

                        {/* Cotizador justo debajo del subtítulo */}
                        <div id="cotizador" className="row">
                            <div className="col-12 col-lg-4">
                                <CotizadorWizard />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
