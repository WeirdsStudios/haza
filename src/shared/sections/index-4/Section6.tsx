import OdometerCounter from "@/shared/elements/OdometerCounter";
import RevealText from "@/shared/effects/RevealText";

const WA_LINK = "https://wa.me/5215612934010?text=Hola%2C+quiero+platicar+sobre+mi+proyecto.";

export default function Section6() {
    return (
        <section className="sec-6-home-4 pt-100 pb-100" style={{ background: '#111318' }}>
            <div className="container">

                {/* Header */}
                <div className="row pb-60 align-items-end">
                    <div className="col-lg-7">
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", display: "block", marginBottom: 14 }}>
                            Quién está detrás
                        </span>
                        <h3 className="reveal-text mb-0">
                            <RevealText>
                                Trato tu sitio como si fuera el mío. Hablas conmigo directamente.
                            </RevealText>
                        </h3>
                    </div>
                    <div className="col-lg-4 ms-auto mt-4 mt-lg-0 text-lg-end">
                        <h2 className="fw-700 mb-1" style={{ fontSize: "clamp(3rem, 6vw, 5rem)", lineHeight: 1 }}>
                            <OdometerCounter count={10} suffix="+" />
                        </h2>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
                            años en diseño e ingeniería digital
                        </span>
                    </div>
                </div>

                {/* Banner integrado */}
                <div
                    className="at_fade_anim"
                    data-fade-from="bottom"
                    data-delay="0.15"
                    style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 16,
                        padding: "clamp(1.5rem, 4vw, 2.5rem)",
                        display: "flex",
                        gap: "clamp(1.25rem, 4vw, 2.5rem)",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                    }}
                >
                    {/* Avatar pequeño */}
                    <div style={{ flexShrink: 0 }}>
                        <img
                            src="/assets/imgs/hm/haza1.webp"
                            alt="Haza Munguia"
                            width={96}
                            height={96}
                            loading="lazy"
                            style={{
                                width: 96,
                                height: 96,
                                borderRadius: "50%",
                                objectFit: "cover",
                                objectPosition: "top",
                                border: "2px solid rgba(255,255,255,0.12)",
                            }}
                        />
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: 220 }}>
                        <div style={{ marginBottom: "0.75rem" }}>
                            <span style={{ color: "#fff", fontWeight: 700, fontSize: 20, display: "block", marginBottom: 2 }}>
                                Haza Munguia
                            </span>
                            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13 }}>
                                Design Engineer · Fundador · CDMX
                            </span>
                        </div>
                        <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, lineHeight: 1.65, margin: "0 0 1.25rem" }}>
                            Más de 10 años construyendo sitios y productos digitales para negocios en México. Diseño, desarrollo y entrego — sin intermediarios, sin agencias caras. Un solo punto de contacto por WhatsApp y tu sitio listo en 3 semanas.
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: "1.25rem" }}>
                            {["UX Design", "Flutter", "Next.js", "Estrategia", "CDMX"].map((s) => (
                                <span
                                    key={s}
                                    style={{
                                        fontSize: 11,
                                        fontWeight: 600,
                                        letterSpacing: "0.06em",
                                        textTransform: "uppercase",
                                        color: "rgba(255,255,255,0.5)",
                                        background: "rgba(255,255,255,0.06)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: 20,
                                        padding: "4px 12px",
                                    }}
                                >
                                    {s}
                                </span>
                            ))}
                        </div>
                        <a
                            href={WA_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="at-btn text-white rounded-3"
                            style={{ display: "inline-flex", transition: "transform 0.18s ease, box-shadow 0.18s ease" }}
                            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(0,0,0,0.45)"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
                        >
                            <span>Hablemos por WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
