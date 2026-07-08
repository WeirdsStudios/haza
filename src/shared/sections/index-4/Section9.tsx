import { ChatWidget } from "@/shared/elements/ChatWidget";

const BULLETS = [
    "Dime qué tipo de negocio tienes y dónde estás",
    "Cuéntame qué quieres lograr con tu sitio web",
    "Te respondo con plan y precio en el mismo día",
];

export default function Section9() {
    return (
        <section id="chat" className="pt-120 pb-120 bg-neutral-50">
            <div className="container">
                <div className="row g-5 align-items-center" style={{ minHeight: 500 }}>
                    {/* Left column */}
                    <div className="col-lg-5">
                        <h2 className="fw-700 mb-4">¿Cuánto cuesta el sitio que necesitas?</h2>
                        <p className="fz-font-lg mb-4 opacity-75">
                            Cuéntame qué tipo de negocio tienes y qué quieres lograr con tu sitio.
                            Te respondo con una propuesta clara — sin formularios largos,
                            sin esperar días. Solo una conversación directa sobre lo que necesitas.
                        </p>
                        <ul className="list-unstyled mb-4">
                            {BULLETS.map((b) => (
                                <li key={b} className="mb-2 d-flex gap-2 align-items-start">
                                    <span className="opacity-50 flex-shrink-0 mt-1">·</span>
                                    <span>{b}</span>
                                </li>
                            ))}
                        </ul>
                        <a
                            href="https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fw-600 text-decoration-underline"
                        >
                            Prefiero WhatsApp directo →
                        </a>
                    </div>

                    {/* Right column — Chat widget */}
                    <div className="col-lg-7">
                        <ChatWidget height={480} />
                    </div>
                </div>
            </div>
        </section>
    );
}
