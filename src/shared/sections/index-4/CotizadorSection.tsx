// Full 5-step cotizador wizard
// REGLA: NUNCA usar emojis en este sitio. Siempre usar Font Awesome Pro 6 Light
// (fa-light fa-<nombre>) — la librería ya está cargada en index.html via font-awesome-pro.css

import { useState } from "react";

// Colors (matching existing CotizadorSection palette)
const ACCENT = "#FF6530";
const ACCENT_BG = "rgba(255, 101, 48, 0.10)";
const CARD_BG = "#1a1a1a";
const BORDER = "1px solid rgba(255,255,255,0.08)";
const BORDER_ACTIVE = `1.5px solid ${ACCENT}`;

const WA_NUMBER = "5215612934010";

// ─── Step data ────────────────────────────────────────────────────────────────

// íconos = clase FA Pro 6 sin prefijo de peso (se renderiza con fa-light)
const BUSINESS_TYPES = [
  { id: "restaurante", icon: "fa-utensils",   label: "Restaurante / Comida",       sub: "Taquería, café, delivery, catering..." },
  { id: "tienda",      icon: "fa-bag-shopping", label: "Tienda / Retail",           sub: "Ropa, accesorios, productos físicos..." },
  { id: "servicios",   icon: "fa-briefcase",   label: "Servicios profesionales",    sub: "Despacho, consultoría, coaching..." },
  { id: "gimnasio",    icon: "fa-dumbbell",    label: "Gimnasio / Fitness",         sub: "Gym, crossfit, yoga, pilates..." },
  { id: "belleza",     icon: "fa-scissors",    label: "Belleza / Spa",              sub: "Salón, spa, barber, uñas, bronceado..." },
  { id: "otro",        icon: "fa-building",    label: "Otro tipo de negocio",       sub: "Cuéntanos, te orientamos" },
];

const URGENT_NEEDS = [
  { id: "google",      icon: "fa-magnifying-glass", label: "No aparezco en Google",                              sub: "Mis clientes no me encuentran cuando buscan",  planHint: "negocio" },
  { id: "precios",     icon: "fa-message",          label: "Contesto las mismas preguntas de precio todo el día", sub: "Quiero automatizar mis cotizaciones",           planHint: "negocio" },
  { id: "viejo",       icon: "fa-globe",            label: "Mi sitio se ve viejo o no tengo uno",                sub: "Necesito presencia profesional",                planHint: "negocio" },
  { id: "vender",      icon: "fa-cart-shopping",    label: "Quiero vender en línea, no solo mostrar",            sub: "Catálogo + carrito + pagos reales",             planHint: "tienda"  },
  { id: "profesional", icon: "fa-star",             label: "Quiero verme más profesional que mi competencia",    sub: "Imagen, credibilidad y confianza",              planHint: "negocio" },
];

const BRAND_STATUS = [
  { id: "completo", icon: "fa-circle-check", label: "Ya tengo logo y colores",            sub: "Puedo enviar mis archivos de marca" },
  { id: "parcial",  icon: "fa-palette",      label: "Tengo algo, pero se puede mejorar", sub: "Logo básico o referencias visuales" },
  { id: "cero",     icon: "fa-rocket",       label: "Estoy empezando de cero",           sub: "Necesito ayuda con la identidad de marca" },
];

const PLAN_CARDS = [
  {
    id: "negocio",
    icon: "fa-store",
    label: "Plan Negocio",
    price: "$5,499 MXN",
    delivery: "3 semanas",
    desc: "Sitio web completo + cotizador interactivo + SEO básico.",
  },
  {
    id: "tienda",
    icon: "fa-bag-shopping",
    label: "Plan Tienda",
    price: "$8,999 MXN",
    delivery: "3-4 semanas",
    desc: "Todo el Plan Negocio más carrito de compra real y Mercado Pago.",
  },
  {
    id: "app",
    icon: "fa-mobile-screen",
    label: "Plan App",
    price: "desde $28,000 MXN",
    delivery: "4-6 semanas",
    desc: "Sistema a medida: reservas automáticas, inventario, múltiples usuarios.",
  },
  {
    id: "medida",
    icon: "fa-sliders",
    label: "100% a la Medida",
    price: "desde $60,000 MXN",
    delivery: "Definido en llamada",
    desc: "Proyecto completamente personalizado según tu operación.",
  },
  {
    id: "ayuda",
    icon: "fa-circle-question",
    label: "No estoy seguro, ayúdame a decidir",
    price: "",
    delivery: "",
    desc: "Te recomendaremos el plan ideal según tus respuestas anteriores.",
  },
];

function getRecommendation(urgentNeedId: string): string {
  const map: Record<string, string> = {
    google: "negocio",
    precios: "negocio",
    viejo: "negocio",
    vender: "tienda",
    profesional: "negocio",
  };
  return map[urgentNeedId] ?? "negocio";
}

function buildWAMessage(state: {
  businessType: string;
  urgentNeed: string;
  brandStatus: string;
  resolvedPlan: string;
  name: string;
  phone: string;
}) {
  const biz = BUSINESS_TYPES.find((b) => b.id === state.businessType)?.label ?? state.businessType;
  const need = URGENT_NEEDS.find((n) => n.id === state.urgentNeed)?.label ?? state.urgentNeed;
  const brand = BRAND_STATUS.find((b) => b.id === state.brandStatus)?.label ?? state.brandStatus;
  const plan = PLAN_CARDS.find((p) => p.id === state.resolvedPlan);
  return encodeURIComponent(
    `Hola Haza, hice la cotización en haza.help\n\n` +
    `*Tipo de negocio:* ${biz}\n` +
    `*Lo que más necesito:* ${need}\n` +
    `*Estado de mi marca:* ${brand}\n` +
    `*Plan elegido:* ${plan?.label ?? state.resolvedPlan}${plan?.price ? ` — ${plan.price}` : ""}\n\n` +
    `*Nombre:* ${state.name}\n` +
    `*WhatsApp:* ${state.phone}`
  );
}

function printQuote(state: {
  businessType: string;
  urgentNeed: string;
  brandStatus: string;
  resolvedPlan: string;
  name: string;
  phone: string;
}) {
  const biz = BUSINESS_TYPES.find((b) => b.id === state.businessType)?.label ?? state.businessType;
  const need = URGENT_NEEDS.find((n) => n.id === state.urgentNeed)?.label ?? state.urgentNeed;
  const brand = BRAND_STATUS.find((b) => b.id === state.brandStatus)?.label ?? state.brandStatus;
  const plan = PLAN_CARDS.find((p) => p.id === state.resolvedPlan);
  const win = window.open("", "_blank");
  if (!win) return;
  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Cotización haza.help</title>
  <style>
    body{font-family:system-ui,sans-serif;padding:40px;max-width:580px;margin:0 auto;color:#111}
    .brand{font-size:20px;font-weight:800;color:#FF6530;margin-bottom:24px}
    h1{font-size:22px;margin-bottom:24px;font-weight:700}
    .lbl{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#999;margin-bottom:4px}
    .val{font-size:16px;font-weight:600;margin-bottom:18px}
    .price{font-size:34px;font-weight:800;color:#111;margin:8px 0 0}
    .delivery{font-size:13px;color:#888;margin-bottom:24px}
    hr{border:none;border-top:1px solid #eee;margin:24px 0}
    .ft{font-size:12px;color:#aaa}
    @media print{.noprint{display:none}}
  </style></head><body>
  <div class="brand">haza.help</div>
  <h1>Tu cotización personalizada</h1>
  <div class="lbl">Tipo de negocio</div><div class="val">${biz}</div>
  <div class="lbl">Lo que más necesitas</div><div class="val">${need}</div>
  <div class="lbl">Estado de tu marca</div><div class="val">${brand}</div>
  <hr/>
  <div class="lbl">Plan seleccionado</div><div class="val">${plan?.label ?? ""}</div>
  <div class="price">${plan?.price ?? ""}</div>
  <div class="delivery">Entrega estimada: ${plan?.delivery ?? ""}</div>
  <hr/>
  <div class="lbl">Nombre</div><div class="val">${state.name}</div>
  <div class="lbl">WhatsApp</div><div class="val">${state.phone}</div>
  <hr/>
  <div class="ft">haza.help · hola@hazamunguia.com · WA: +52 1 56 1293 4010 · CDMX, México</div>
  <script>window.print();<\/script>
  </body></html>`);
  win.document.close();
}

// ─── Card components ──────────────────────────────────────────────────────────

function SelectCard({
  selected,
  onClick,
  children,
  center = false,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: center ? "center" : "flex-start",
        textAlign: center ? "center" : "left",
        gap: 6,
        background: selected ? ACCENT_BG : CARD_BG,
        border: selected ? BORDER_ACTIVE : BORDER,
        borderRadius: 12,
        padding: center ? "1.4rem 1rem" : "1rem 1.125rem",
        cursor: "pointer",
        width: "100%",
        transition: "border-color 0.2s, background 0.2s, transform 0.15s",
        transform: selected ? "scale(1.02)" : "scale(1)",
      }}
    >
      {children}
    </button>
  );
}

function StepDot({ n, current, done }: { n: number; current: number; done: boolean }) {
  const active = n === current;
  return (
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        background: done || active ? ACCENT : "rgba(255,255,255,0.1)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 12,
        fontWeight: 700,
        flexShrink: 0,
        transition: "background 0.2s",
      }}
    >
      {done ? <i className="fa-light fa-check" style={{ fontSize: 11 }} /> : n}
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function CotizadorSection() {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState("");
  const [urgentNeed, setUrgentNeed] = useState("");
  const [brandStatus, setBrandStatus] = useState("");
  const [plan, setPlan] = useState("");
  const [resolvedPlan, setResolvedPlan] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const canNext = (s: number) => {
    if (s === 1) return !!businessType;
    if (s === 2) return !!urgentNeed;
    if (s === 3) return !!brandStatus;
    if (s === 4) return !!plan;
    return false;
  };

  const handleSelectPlan = (id: string) => {
    setPlan(id);
    if (id === "ayuda") {
      setResolvedPlan(getRecommendation(urgentNeed));
    } else {
      setResolvedPlan(id);
    }
  };

  const waState = { businessType, urgentNeed, brandStatus, resolvedPlan, name, phone };

  const containerStyle: React.CSSProperties = {
    background: "#111",
    borderRadius: 16,
    padding: "clamp(1.5rem, 4vw, 2.5rem)",
    maxWidth: 680,
    margin: "0 auto",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.4)",
  };

  const titleStyle: React.CSSProperties = {
    color: "#fff",
    fontWeight: 700,
    fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
    margin: "0.375rem 0 1.25rem",
    lineHeight: 1.3,
  };

  const nextBtn: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    background: ACCENT,
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "13px 28px",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    transition: "opacity 0.2s",
    marginTop: "1.25rem",
  };

  return (
    <div className="container-2200 bg-neutral-50 pt-30" id="cotizador">
      <section className="pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
        <div className="container">
          {/* Header */}
          <div className="row mb-60">
            <div className="col-lg-8">
              <span style={{ ...labelStyle }}>Cotizador</span>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", marginTop: 8 }}>
                ¿Qué necesita tu negocio?
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 0 }}>
                Responde 4 preguntas y recibe tu cotización al instante.
              </p>
            </div>
          </div>

          {/* Progress */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "2rem", flexWrap: "wrap" }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <StepDot n={n} current={step} done={n < step} />
                {n < 5 && (
                  <div style={{ width: 24, height: 1, background: n < step ? ACCENT : "rgba(255,255,255,0.1)" }} />
                )}
              </div>
            ))}
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, marginLeft: 8 }}>
              Paso {step} de 5
            </span>
          </div>

          <div style={containerStyle}>

            {/* ── Step 1 ── */}
            {step === 1 && (
              <>
                <span style={labelStyle}>Paso 1 de 5</span>
                <h3 style={titleStyle}>¿Qué tipo de negocio tienes?</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}>
                  {BUSINESS_TYPES.map((bt) => (
                    <SelectCard key={bt.id} selected={businessType === bt.id} onClick={() => setBusinessType(bt.id)} center>
                      <i className={`fa-light ${bt.icon}`} style={{ fontSize: 36, marginBottom: 12, display: "block", color: businessType === bt.id ? ACCENT : "rgba(255,255,255,0.7)" }} />
                      <span style={{ color: "#fff", fontWeight: 700, fontSize: 14, display: "block", marginBottom: 4, lineHeight: 1.25 }}>{bt.label}</span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, display: "block", lineHeight: 1.4 }}>{bt.sub}</span>
                    </SelectCard>
                  ))}
                </div>
                <button
                  style={{ ...nextBtn, opacity: canNext(1) ? 1 : 0.4 }}
                  disabled={!canNext(1)}
                  onClick={() => setStep(2)}
                >
                  Siguiente →
                </button>
              </>
            )}

            {/* ── Step 2 ── */}
            {step === 2 && (
              <>
                <span style={labelStyle}>Paso 2 de 5</span>
                <h3 style={titleStyle}>¿Qué te urge resolver más ahorita?</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {URGENT_NEEDS.map((n) => (
                    <SelectCard key={n.id} selected={urgentNeed === n.id} onClick={() => setUrgentNeed(n.id)}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
                        <i className={`fa-light ${n.icon} fa-fw`} style={{ fontSize: 22, flexShrink: 0, color: urgentNeed === n.id ? ACCENT : "rgba(255,255,255,0.55)", width: 28, textAlign: "center" }} />
                        <div>
                          <span style={{ color: "#fff", fontWeight: 600, fontSize: 14, display: "block", marginBottom: 2 }}>{n.label}</span>
                          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{n.sub}</span>
                        </div>
                      </div>
                    </SelectCard>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: "1.25rem" }}>
                  <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)" }} onClick={() => setStep(1)}>← Atrás</button>
                  <button style={{ ...nextBtn, opacity: canNext(2) ? 1 : 0.4 }} disabled={!canNext(2)} onClick={() => setStep(3)}>Siguiente →</button>
                </div>
              </>
            )}

            {/* ── Step 3 ── */}
            {step === 3 && (
              <>
                <span style={labelStyle}>Paso 3 de 5</span>
                <h3 style={titleStyle}>¿Qué tan lista está tu marca?</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {BRAND_STATUS.map((b) => (
                    <SelectCard key={b.id} selected={brandStatus === b.id} onClick={() => setBrandStatus(b.id)}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
                        <i className={`fa-light ${b.icon} fa-fw`} style={{ fontSize: 22, flexShrink: 0, color: brandStatus === b.id ? ACCENT : "rgba(255,255,255,0.55)", width: 28, textAlign: "center" }} />
                        <div>
                          <span style={{ color: "#fff", fontWeight: 600, fontSize: 14, display: "block", marginBottom: 2 }}>{b.label}</span>
                          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12 }}>{b.sub}</span>
                        </div>
                      </div>
                    </SelectCard>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: "1.25rem" }}>
                  <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)" }} onClick={() => setStep(2)}>← Atrás</button>
                  <button style={{ ...nextBtn, opacity: canNext(3) ? 1 : 0.4 }} disabled={!canNext(3)} onClick={() => setStep(4)}>Siguiente →</button>
                </div>
              </>
            )}

            {/* ── Step 4 ── */}
            {step === 4 && (
              <>
                <span style={labelStyle}>Paso 4 de 5</span>
                <h3 style={titleStyle}>Elige lo que tu negocio necesita</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {PLAN_CARDS.map((pc) => (
                    <SelectCard key={pc.id} selected={plan === pc.id} onClick={() => handleSelectPlan(pc.id)}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}>
                        <i className={`fa-light ${pc.icon} fa-fw`} style={{ fontSize: 22, flexShrink: 0, color: plan === pc.id ? ACCENT : "rgba(255,255,255,0.55)", width: 28, textAlign: "center" }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                            <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{pc.label}</span>
                            {pc.price && (
                              <span style={{ color: ACCENT, fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", flexShrink: 0 }}>{pc.price}</span>
                            )}
                          </div>
                          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, display: "block", marginTop: 2 }}>{pc.desc}</span>
                          {pc.delivery && (
                            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", display: "block", marginTop: 2 }}>Entrega: {pc.delivery}</span>
                          )}
                        </div>
                      </div>
                    </SelectCard>
                  ))}
                </div>
                {plan === "ayuda" && resolvedPlan && (
                  <div style={{ marginTop: "1rem", padding: "0.75rem 1rem", background: ACCENT_BG, borderRadius: 8, border: BORDER_ACTIVE }}>
                    <span style={{ color: ACCENT, fontWeight: 700, fontSize: 13 }}>
                      Te recomendamos: {PLAN_CARDS.find((p) => p.id === resolvedPlan)?.label}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, display: "block", marginTop: 2 }}>
                      Basado en tu necesidad principal
                    </span>
                  </div>
                )}
                <div style={{ display: "flex", gap: 10, marginTop: "1.25rem" }}>
                  <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)" }} onClick={() => setStep(3)}>← Atrás</button>
                  <button style={{ ...nextBtn, opacity: canNext(4) ? 1 : 0.4 }} disabled={!canNext(4)} onClick={() => setStep(5)}>Ver mi cotización →</button>
                </div>
              </>
            )}

            {/* ── Step 5 ── */}
            {step === 5 && (
              <>
                <span style={labelStyle}>Paso 5 de 5 — Tu cotización</span>
                <h3 style={titleStyle}>Tu cotización está lista</h3>

                {/* Summary */}
                <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
                  {[
                    { lbl: "Negocio", val: BUSINESS_TYPES.find((b) => b.id === businessType)?.label },
                    { lbl: "Necesidad principal", val: URGENT_NEEDS.find((n) => n.id === urgentNeed)?.label },
                    { lbl: "Marca", val: BRAND_STATUS.find((b) => b.id === brandStatus)?.label },
                    { lbl: "Plan", val: PLAN_CARDS.find((p) => p.id === resolvedPlan)?.label },
                    { lbl: "Inversión", val: PLAN_CARDS.find((p) => p.id === resolvedPlan)?.price },
                  ].map(({ lbl, val }) => val ? (
                    <div key={lbl} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>{lbl}</span>
                      <span style={{ color: "#fff", fontWeight: 600, fontSize: 13, textAlign: "right" }}>{val}</span>
                    </div>
                  ) : null)}
                </div>

                {/* Name + Phone inputs */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: "1.5rem" }}>
                  <div>
                    <label style={{ ...labelStyle, display: "block", marginBottom: 6 }}>Tu nombre</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nombre completo"
                      style={{
                        width: "100%",
                        background: CARD_BG,
                        border: BORDER,
                        borderRadius: 8,
                        padding: "12px 14px",
                        color: "#fff",
                        fontSize: 14,
                        outline: "none",
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ ...labelStyle, display: "block", marginBottom: 6 }}>Tu WhatsApp</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+52 1 55 1234 5678"
                      style={{
                        width: "100%",
                        background: CARD_BG,
                        border: BORDER,
                        borderRadius: 8,
                        padding: "12px 14px",
                        color: "#fff",
                        fontSize: 14,
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                {/* Action buttons */}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <button
                    style={{ ...nextBtn, background: "rgba(255,255,255,0.08)" }}
                    onClick={() => printQuote(waState)}
                  >
                    Descargar PDF
                  </button>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${buildWAMessage(waState)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ ...nextBtn, textDecoration: "none", opacity: name && phone ? 1 : 0.5, pointerEvents: name && phone ? "auto" : "none" }}
                  >
                    Enviar por WhatsApp →
                  </a>
                </div>
                <button
                  style={{ ...labelStyle, marginTop: "1rem", background: "none", border: "none", cursor: "pointer", display: "block" }}
                  onClick={() => { setStep(1); setBusinessType(""); setUrgentNeed(""); setBrandStatus(""); setPlan(""); setResolvedPlan(""); setName(""); setPhone(""); }}
                >
                  Empezar de nuevo
                </button>
              </>
            )}

          </div>
        </div>
      </section>
    </div>
  );
}
