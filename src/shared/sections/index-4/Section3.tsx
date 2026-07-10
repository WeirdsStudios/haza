// Home 4 Section 3 - Precios (5 productos + mantenimiento)
import RevealText from "@/shared/effects/RevealText";
import { CLIENTES_NEGOCIO, CLIENTES_TIENDA } from "@/hm/clientes-config";

const WA_NUMBER = "5215612934010";

function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

const DEMO_MEDIDA_URL = "#"; // TODO: reemplazar cuando exista el sitio real

const CHECK = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
    <path d="M2 7L5.5 10.5L12 3.5" stroke="#FF6530" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WA_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.122 1.528 5.855L.057 23.882l6.174-1.617A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.877 9.877 0 0 1-5.032-1.374l-.36-.214-3.742.98 1.003-3.638-.235-.374A9.848 9.848 0 0 1 2.118 12C2.118 6.535 6.535 2.118 12 2.118c5.465 0 9.882 4.417 9.882 9.882 0 5.465-4.417 9.882-9.882 9.882z" />
  </svg>
);

const PLAN_NEGOCIO_FEATURES = [
  "Sitio completo: inicio, nosotros, servicios, galería, testimonios, contacto",
  "Catálogo de productos o servicios con botón directo a WhatsApp por ítem",
  "SEO básico + guía de configuración de Google Business Profile",
  "Diseño mobile-first optimizado para celular",
  "Entrega en 3 semanas",
];

const PLAN_TIENDA_EN_LINEA_FEATURES = [
  "Todo lo de Negocio",
  "Carrito de compra real",
  "Pasarela de pago en línea (Mercado Pago)",
  "Control de inventario y stock básico",
  "Confirmación de pedido automática",
  "Entrega en 3-4 semanas",
];

const PLAN_COTIZADOR_FEATURES = [
  "Sitio completo (como Negocio)",
  "Cotizador con reglas de precio condicionales (variables múltiples, lógica configurable)",
  "Panel de leads: cada cotización llega a un panel simple",
  "Resumen en PDF + envío directo a WhatsApp",
  "Pensado para negocios con precios variables o servicios a medida",
  "Entrega en 3-4 semanas",
];

const PLAN_RESERVAS_FEATURES = [
  "Todo lo de Negocio",
  "Calendario de disponibilidad y reservas en línea",
  "Confirmaciones y recordatorios automáticos",
  "Entrega en 4-5 semanas",
];

const PLAN_MEDIDA_FEATURES = [
  "Levantamiento de requerimientos personalizado",
  "Arquitectura diseñada para tu operación específica",
  "Cualquier integración que tu negocio necesite",
  "Capacitación completa del equipo",
  "Soporte prioritario durante 3 meses",
  "Tiempo de entrega: definido en la llamada inicial",
];

function ClientChips({ clientes }: { clientes: typeof CLIENTES_NEGOCIO }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1rem" }}>
      {clientes.map((c) => (
        <a
          key={c.nombre}
          href={c.link}
          target="_blank"
          rel="noopener noreferrer"
          title={c.desc}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            fontSize: 11,
            fontWeight: 600,
            color: "#FF6530",
            background: "rgba(255,101,48,0.08)",
            border: "1px solid rgba(255,101,48,0.2)",
            borderRadius: 20,
            padding: "3px 10px",
            textDecoration: "none",
            transition: "background 0.15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,101,48,0.16)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,101,48,0.08)"; }}
        >
          {c.nombre} ↗
        </a>
      ))}
      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", alignSelf: "center" }}>clientes reales</span>
    </div>
  );
}

function PlanCard({
  badge,
  name,
  price,
  delivery,
  priceUnit,
  features,
  cta,
  waMsg,
  highlighted,
  demoUrl,
  clientChips,
  note,
}: {
  badge?: string;
  name: string;
  price: string;
  delivery: string;
  priceUnit?: string;
  features: string[];
  cta: string;
  waMsg: string;
  highlighted?: boolean;
  demoUrl?: string;
  clientChips?: typeof CLIENTES_NEGOCIO;
  note?: string;
}) {
  return (
    <div
      style={{
        background: highlighted ? "#1a1a1a" : "#f8f8f8",
        border: highlighted ? "1.5px solid rgba(255,255,255,0.12)" : "1.5px solid #e5e5e5",
        borderRadius: 16,
        padding: "clamp(1.5rem, 3vw, 2rem)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        position: "relative",
      }}
    >
      {badge && (
        <div
          style={{
            position: "absolute",
            top: -14,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#FF6530",
            color: "#fff",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            padding: "4px 16px",
            borderRadius: 20,
            whiteSpace: "nowrap",
          }}
        >
          {badge}
        </div>
      )}

      <div style={{ marginBottom: "1rem", marginTop: badge ? "0.5rem" : 0 }}>
        <h5
          style={{
            color: highlighted ? "#fff" : "#111",
            fontWeight: 700,
            fontSize: 18,
            marginBottom: "0.375rem",
          }}
        >
          {name}
        </h5>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, marginBottom: 2 }}>
          <span
            style={{
              color: highlighted ? "#fff" : "#111",
              fontWeight: 800,
              fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
              lineHeight: 1,
            }}
          >
            {price}
          </span>
          <span style={{ color: highlighted ? "rgba(255,255,255,0.45)" : "#999", fontSize: 13, marginBottom: 4 }}>
            {priceUnit ?? "MXN · pago único"}
          </span>
        </div>
        <div style={{ fontSize: 12, color: highlighted ? "rgba(255,255,255,0.4)" : "#888", marginTop: 2 }}>
          Entrega: {delivery}
        </div>
      </div>

      {clientChips && <ClientChips clientes={clientChips} />}

      <ul className="list-unstyled m-0 mb-4 flex-grow-1" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {features.map((f, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
            {CHECK}
            <span style={{ color: highlighted ? "rgba(255,255,255,0.75)" : "#333", fontSize: 14, lineHeight: 1.45 }}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      {note && (
        <p style={{
          color: highlighted ? "rgba(255,255,255,0.45)" : "#777",
          fontSize: 12,
          lineHeight: 1.55,
          fontStyle: "italic",
          marginBottom: "1rem",
          paddingTop: "0.5rem",
          borderTop: highlighted ? "1px solid rgba(255,255,255,0.07)" : "1px solid #e5e5e5",
        }}>
          {note}
        </p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <a
          href={waLink(waMsg)}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            background: "#FF6530",
            color: "#fff",
            borderRadius: 8,
            padding: "13px 20px",
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          {WA_ICON}
          {cta}
        </a>
        {demoUrl && demoUrl !== "#" && (
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              background: "transparent",
              color: highlighted ? "rgba(255,255,255,0.5)" : "#888",
              border: highlighted ? "1px solid rgba(255,255,255,0.12)" : "1px solid #ddd",
              borderRadius: 8,
              padding: "11px 20px",
              fontWeight: 600,
              fontSize: 13,
              textDecoration: "none",
              transition: "opacity 0.2s",
            }}
          >
            Ver demo →
          </a>
        )}
      </div>
    </div>
  );
}

export default function Section3() {
  return (
    <div className="container-2200 bg-neutral-50" id="precios">
      <section className="sec-3-home-4 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
        <div className="container">

          {/* ── Header ── */}
          <div className="row align-items-end g-4 mb-60">
            <div className="col-lg-6 col-md-10">
              <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                <span className="text-uppercase">
                  <span className="text-1">Precios</span>
                  <span className="text-2">Precios</span>
                </span>
                <i>
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
                  </svg>
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
                  </svg>
                </i>
              </span>
              <h3 className="reveal-text mb-0">
                <RevealText>
                  Tu sitio web listo en semanas. Precio claro desde el primer mensaje.
                </RevealText>
              </h3>
            </div>
            <div className="col-lg-4 ms-auto">
              <p style={{ color: "#555", fontSize: 16, lineHeight: 1.6, margin: 0 }}>
                Sin cotizar por 3 semanas, sin sorpresas al final. Ves el precio, dices sí y tu sitio está listo.
              </p>
            </div>
          </div>

          {/* ── Launch offer banner ── */}
          <div
            style={{
              background: "linear-gradient(135deg, #FF6530 0%, #e84e1a 100%)",
              borderRadius: 12,
              padding: "clamp(1rem, 3vw, 1.5rem) clamp(1.25rem, 4vw, 2rem)",
              marginBottom: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
            }}
          >
            <div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6 }}>
                Oferta de lanzamiento · Solo 8 lugares
              </div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.1rem, 3vw, 1.5rem)", lineHeight: 1.2, marginBottom: 4 }}>
                Negocio a $4,499 MXN
                <span style={{ fontWeight: 400, fontSize: "0.7em", marginLeft: 10, opacity: 0.75, textDecoration: "line-through" }}>
                  $5,499 normal
                </span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}>
                + Primer mes de mantenimiento gratis ($399 de valor)
              </div>
            </div>
            <a
              href={waLink("Hola, vi la oferta de lanzamiento del plan Negocio a $4,499 MXN. ¿Quedan lugares disponibles?")}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#fff",
                color: "#FF6530",
                borderRadius: 8,
                padding: "11px 22px",
                fontWeight: 800,
                fontSize: 14,
                textDecoration: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.92")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Quiero este precio →
            </a>
          </div>

          {/* ── Negocio + Tienda en Línea ── */}
          <div className="row g-4 mb-4">
            <div className="col-lg-6 at_fade_anim" data-fade-from="bottom" data-delay="0.1">
              <PlanCard
                badge="IDEAL PARA LA MAYORÍA"
                name="Negocio"
                price="$5,499"
                delivery="3 semanas"
                features={PLAN_NEGOCIO_FEATURES}
                cta="Empezar por WhatsApp"
                waMsg="Hola, me interesa el plan Negocio ($5,499 MXN). ¿Cuándo podemos hablar?"
                highlighted
                clientChips={CLIENTES_NEGOCIO}
              />
            </div>
            <div className="col-lg-6 at_fade_anim" data-fade-from="bottom" data-delay="0.2">
              <PlanCard
                name="Tienda en Línea"
                price="$14,900"
                delivery="3-4 semanas"
                features={PLAN_TIENDA_EN_LINEA_FEATURES}
                cta="Empezar por WhatsApp"
                waMsg="Hola, me interesa el plan Tienda en Línea ($14,900 MXN). ¿Cuándo podemos hablar?"
                clientChips={CLIENTES_TIENDA}
              />
            </div>
          </div>

          {/* ── Cotizador Inteligente + Reservas y Citas + A la Medida ── */}
          <div className="row g-4">
            <div className="col-lg-4 at_fade_anim" data-fade-from="bottom" data-delay="0.1">
              <PlanCard
                name="Cotizador Inteligente"
                price="$13,900"
                delivery="3-4 semanas"
                features={PLAN_COTIZADOR_FEATURES}
                cta="Empezar por WhatsApp"
                waMsg="Hola, me interesa el Cotizador Inteligente ($13,900 MXN). ¿Cuándo podemos hablar?"
              />
            </div>
            <div className="col-lg-4 at_fade_anim" data-fade-from="bottom" data-delay="0.2">
              <PlanCard
                name="Reservas y Citas"
                price="$12,900"
                delivery="4-5 semanas"
                features={PLAN_RESERVAS_FEATURES}
                cta="Empezar por WhatsApp"
                waMsg="Hola, me interesa el plan Reservas y Citas ($12,900 MXN). ¿Cuándo podemos hablar?"
                note="A diferencia de una app de citas genérica, esto vive en TU sitio con TU marca — sin mensualidades que escalan ni depender de la marca de alguien más."
              />
            </div>
            <div className="col-lg-4 at_fade_anim" data-fade-from="bottom" data-delay="0.3">
              <PlanCard
                name="100% a la Medida"
                price="desde $60,000"
                priceUnit="MXN · cotización personalizada"
                delivery="Definido en llamada"
                features={PLAN_MEDIDA_FEATURES}
                cta="Agendar llamada"
                waMsg="Hola, me interesa un proyecto 100% a la medida (desde $60,000 MXN). ¿Podemos hablar?"
                demoUrl={DEMO_MEDIDA_URL}
              />
            </div>
          </div>

          {/* ── Mantenimiento ── */}
          <div
            style={{
              marginTop: "2rem",
              background: "rgba(0,0,0,0.04)",
              border: "1px solid rgba(0,0,0,0.08)",
              borderRadius: 10,
              padding: "1.25rem 1.75rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem", marginBottom: "0.75rem" }}>
              <span style={{ fontWeight: 700, fontSize: 15, color: "#111" }}>Mantenimiento mensual</span>
              <span
                style={{
                  background: "rgba(0,0,0,0.06)",
                  color: "#555",
                  fontSize: 12,
                  fontWeight: 600,
                  padding: "4px 12px",
                  borderRadius: 20,
                  whiteSpace: "nowrap",
                }}
              >
                Opcional
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <div
                style={{
                  flex: "1 1 200px",
                  background: "#fff",
                  border: "1px solid #e5e5e5",
                  borderRadius: 8,
                  padding: "0.875rem 1rem",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 4 }}>
                  Esencial — $399/mes
                </div>
                <div style={{ color: "#555", fontSize: 13, lineHeight: 1.5 }}>
                  Hosting, dominio, cambios menores de contenido y soporte por WhatsApp. Para planes Negocio y Tienda en Línea.
                </div>
              </div>
              <div
                style={{
                  flex: "1 1 200px",
                  background: "#fff",
                  border: "1px solid #e5e5e5",
                  borderRadius: 8,
                  padding: "0.875rem 1rem",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 14, color: "#111", marginBottom: 4 }}>
                  Prioritario — $799/mes
                </div>
                <div style={{ color: "#555", fontSize: 13, lineHeight: 1.5 }}>
                  Todo el Esencial + cambios de diseño, prioridad de atención y respuesta en 24h. Para Cotizador Inteligente, Reservas y Citas, y A la Medida.
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
