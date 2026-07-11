// Full 5-step cotizador wizard
// REGLA: NUNCA usar emojis en este sitio. Usar Lucide React para todos los íconos.
// import { NombreIcono } from "lucide-react"  — ver https://lucide.dev/icons

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Utensils, ShoppingBag, Briefcase, Dumbbell, Scissors, Building2, Compass,
  Search, MessageSquare, Globe, ShoppingCart, Star,
  CheckCircle2, Palette, Rocket,
  Store, Calendar, Sliders, HelpCircle, Check,
} from "lucide-react";

// Colors — referencia tokens en haza-tokens.css
const ACCENT = "var(--color-terracota)";          // ACCION
const ACCENT_BG = "var(--color-terracota-bg)";    // fondo activo/seleccionado
const CARD_BG = "#1a1a1a";
const BORDER = "1px solid rgba(255,255,255,0.08)";
const BORDER_ACTIVE = "1.5px solid var(--color-terracota)";

const WA_NUMBER = "5215612934010";

// ─── Step data ────────────────────────────────────────────────────────────────

const BUSINESS_TYPES: { id: string; icon: LucideIcon; label: string; sub: string }[] = [
  { id: "restaurante",  icon: Utensils,    label: "Restaurante / Comida",    sub: "Taquería, café, delivery, catering..." },
  { id: "tienda",       icon: ShoppingBag, label: "Tienda / Retail",         sub: "Ropa, accesorios, productos físicos..." },
  { id: "servicios",    icon: Briefcase,   label: "Servicios profesionales", sub: "Despacho, consultoría, coaching..." },
  { id: "gimnasio",     icon: Dumbbell,    label: "Gimnasio / Fitness",      sub: "Gym, crossfit, yoga, pilates..." },
  { id: "belleza",      icon: Scissors,    label: "Belleza / Spa",           sub: "Salón, spa, barber, uñas, bronceado..." },
  { id: "hospitalidad", icon: Compass,     label: "Hospitalidad / Turismo",  sub: "Hotel, hostal, tours, experiencias..." },
  { id: "otro",         icon: Building2,   label: "Otro tipo de negocio",    sub: "Cuéntanos, te orientamos" },
];

const URGENT_NEEDS: { id: string; icon: LucideIcon; label: string; sub: string; planHint: string }[] = [
  { id: "google",      icon: Search,        label: "No aparezco en Google",                               sub: "Mis clientes no me encuentran cuando buscan",  planHint: "basics"    },
  { id: "precios",     icon: MessageSquare, label: "Contesto las mismas preguntas de precio todo el día", sub: "Quiero automatizar mis cotizaciones",           planHint: "cotizaPro" },
  { id: "viejo",       icon: Globe,         label: "Mi sitio se ve viejo o no tengo uno",                 sub: "Necesito presencia profesional",                planHint: "basics"    },
  { id: "vender",      icon: ShoppingCart,  label: "Quiero vender en línea, no solo mostrar",             sub: "Catálogo + carrito + pagos reales",             planHint: "selecto"   },
  { id: "profesional", icon: Star,          label: "Quiero verme más profesional que mi competencia",     sub: "Imagen, credibilidad y confianza",              planHint: "basics"    },
];

const BRAND_STATUS: { id: string; icon: LucideIcon; label: string; sub: string }[] = [
  { id: "completo", icon: CheckCircle2, label: "Ya tengo logo y colores",            sub: "Puedo enviar mis archivos de marca" },
  { id: "parcial",  icon: Palette,      label: "Tengo algo, pero se puede mejorar", sub: "Logo básico o referencias visuales" },
  { id: "cero",     icon: Rocket,       label: "Estoy empezando de cero",           sub: "Necesito ayuda con la identidad de marca" },
];

const PLAN_CARDS: { id: string; icon: LucideIcon; label: string; price: string; delivery: string; desc: string }[] = [
  { id: "basics",      icon: Store,       label: "Basics",                            price: "$5,900 MXN",  delivery: "5-7 días",   desc: "Presencia profesional completa: catálogo, WhatsApp, SEO básico." },
  { id: "laCarta",     icon: Utensils,    label: "La Carta",                          price: "$12,900 MXN", delivery: "2 semanas",  desc: "Menú digital y pedidos por WhatsApp. Para restaurantes y alimentos." },
  { id: "vidaClinica", icon: Scissors,    label: "VidaClínica",                       price: "$12,900 MXN", delivery: "2 semanas",  desc: "Agenda de citas en tu sitio. Para salud, belleza y wellness." },
  { id: "cotizaPro",   icon: Sliders,     label: "CotizaPro",                         price: "$12,900 MXN", delivery: "2 semanas",  desc: "Cotizador con reglas condicionales, panel de leads y PDF." },
  { id: "selecto",     icon: ShoppingBag, label: "Selecto",                           price: "$12,900 MXN", delivery: "2-3 semanas", desc: "Carrito real + Mercado Pago + inventario. Para retail y e-commerce." },
  { id: "reservaPlus", icon: Calendar,    label: "Reserva+",                          price: "$12,900 MXN", delivery: "2-3 semanas", desc: "Reservas por fecha con cobro de anticipo. Para hospitalidad y turismo." },
  { id: "ayuda",       icon: HelpCircle,  label: "No estoy seguro, ayúdame a decidir", price: "",           delivery: "",            desc: "Te recomendaremos la opción ideal según tus respuestas anteriores." },
];

function getRecommendation(urgentNeedId: string, businessTypeId: string): string {
  const byType: Record<string, string> = {
    restaurante:  "laCarta",
    tienda:       "selecto",
    servicios:    "cotizaPro",
    gimnasio:     "vidaClinica",
    belleza:      "vidaClinica",
    hospitalidad: "reservaPlus",
  };
  if (businessTypeId !== "otro" && byType[businessTypeId]) {
    return byType[businessTypeId];
  }
  const byNeed: Record<string, string> = {
    precios: "cotizaPro",
    vender:  "selecto",
  };
  return byNeed[urgentNeedId] ?? "basics";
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
    `Hola Haza, hice la cotización en Haza\n\n` +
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
  win.document.write(`<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Cotización Haza</title>
  <style>
    body{font-family:system-ui,sans-serif;padding:40px;max-width:580px;margin:0 auto;color:#111}
    .brand{font-size:20px;font-weight:800;color:#C1633C;margin-bottom:24px}
    h1{font-size:22px;margin-bottom:24px;font-weight:700}
    .lbl{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#999;margin-bottom:4px}
    .val{font-size:16px;font-weight:600;margin-bottom:18px}
    .price{font-size:34px;font-weight:800;color:#111;margin:8px 0 0}
    .delivery{font-size:13px;color:#888;margin-bottom:24px}
    hr{border:none;border-top:1px solid #eee;margin:24px 0}
    .ft{font-size:12px;color:#aaa}
    @media print{.noprint{display:none}}
  </style></head><body>
  <div class="brand">Haza</div>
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
  <div class="ft">Haza · hola@haza.help · WA: +52 1 56 1293 4010 · CDMX, México</div>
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
        borderRadius: 8,
        padding: center ? "0.6rem 0.5rem" : "0.45rem 0.6rem",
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
        width: 20,
        height: 20,
        borderRadius: "50%",
        background: done || active ? ACCENT : "rgba(255,255,255,0.1)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 10,
        fontWeight: 700,
        flexShrink: 0,
        transition: "background 0.2s",
      }}
    >
      {done ? <Check size={9} /> : n}
    </div>
  );
}

// ─── Wizard (reusable — used in hero and standalone section) ──────────────────

export function CotizadorWizard() {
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
      setResolvedPlan(getRecommendation(urgentNeed, businessType));
    } else {
      setResolvedPlan(id);
    }
  };

  const waState = { businessType, urgentNeed, brandStatus, resolvedPlan, name, phone };

  const cardStyle: React.CSSProperties = {
    background: "#111",
    borderRadius: 12,
    padding: "clamp(0.75rem, 1.5vw, 1rem)",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.4)",
  };

  const titleStyle: React.CSSProperties = {
    color: "#fff",
    fontWeight: 700,
    fontSize: "clamp(0.8rem, 1.8vw, 0.95rem)",
    margin: "0.2rem 0 0.6rem",
    lineHeight: 1.3,
  };

  const nextBtn: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    background: ACCENT,
    color: "var(--color-terracota-text)", // texto oscuro sobre fondo terracota
    border: "none",
    borderRadius: 6,
    padding: "7px 14px",
    fontWeight: 700,
    fontSize: 12,
    cursor: "pointer",
    transition: "opacity 0.2s",
    marginTop: "0.6rem",
  };

  return (
    <div style={cardStyle}>
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: "0.75rem", flexWrap: "wrap" }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <StepDot n={n} current={step} done={n < step} />
            {n < 5 && (
              <div style={{ width: 14, height: 1, background: n < step ? ACCENT : "rgba(255,255,255,0.1)" }} />
            )}
          </div>
        ))}
        <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, marginLeft: 5 }}>
          Paso {step} de 5
        </span>
      </div>

        {/* ── Step 1 ── */}
        {step === 1 && (
          <>
            <h3 style={titleStyle}>¿Qué tipo de negocio tienes?</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(85px, 1fr))", gap: 6 }}>
              {BUSINESS_TYPES.map((bt) => (
                <SelectCard key={bt.id} selected={businessType === bt.id} onClick={() => setBusinessType(bt.id)} center>
                  <bt.icon size={18} color={businessType === bt.id ? ACCENT : "rgba(255,255,255,0.7)"} style={{ marginBottom: 4 }} />
                  <span style={{ color: "#fff", fontWeight: 700, fontSize: 11, display: "block", marginBottom: 2, lineHeight: 1.25 }}>{bt.label}</span>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, display: "block", lineHeight: 1.3 }}>{bt.sub}</span>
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
            <h3 style={titleStyle}>¿Qué te urge resolver más ahorita?</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {URGENT_NEEDS.map((n) => (
                <SelectCard key={n.id} selected={urgentNeed === n.id} onClick={() => setUrgentNeed(n.id)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <n.icon size={15} color={urgentNeed === n.id ? ACCENT : "rgba(255,255,255,0.55)"} style={{ flexShrink: 0, width: 18 }} />
                    <div>
                      <span style={{ color: "#fff", fontWeight: 600, fontSize: 12, display: "block", marginBottom: 1 }}>{n.label}</span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>{n.sub}</span>
                    </div>
                  </div>
                </SelectCard>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: "0.6rem" }}>
              <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)" }} onClick={() => setStep(1)}>← Atrás</button>
              <button style={{ ...nextBtn, opacity: canNext(2) ? 1 : 0.4 }} disabled={!canNext(2)} onClick={() => setStep(3)}>Siguiente →</button>
            </div>
          </>
        )}

        {/* ── Step 3 ── */}
        {step === 3 && (
          <>
            <h3 style={titleStyle}>¿Qué tan lista está tu marca?</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {BRAND_STATUS.map((b) => (
                <SelectCard key={b.id} selected={brandStatus === b.id} onClick={() => setBrandStatus(b.id)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <b.icon size={15} color={brandStatus === b.id ? ACCENT : "rgba(255,255,255,0.55)"} style={{ flexShrink: 0, width: 18 }} />
                    <div>
                      <span style={{ color: "#fff", fontWeight: 600, fontSize: 12, display: "block", marginBottom: 1 }}>{b.label}</span>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>{b.sub}</span>
                    </div>
                  </div>
                </SelectCard>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: "0.6rem" }}>
              <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)" }} onClick={() => setStep(2)}>← Atrás</button>
              <button style={{ ...nextBtn, opacity: canNext(3) ? 1 : 0.4 }} disabled={!canNext(3)} onClick={() => setStep(4)}>Siguiente →</button>
            </div>
          </>
        )}

        {/* ── Step 4 ── */}
        {step === 4 && (
          <>
            <h3 style={titleStyle}>Elige lo que tu negocio necesita</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {PLAN_CARDS.map((pc) => (
                <SelectCard key={pc.id} selected={plan === pc.id} onClick={() => handleSelectPlan(pc.id)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
                    <pc.icon size={15} color={plan === pc.id ? ACCENT : "rgba(255,255,255,0.55)"} style={{ flexShrink: 0, width: 18 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                        <span style={{ color: "#fff", fontWeight: 700, fontSize: 12 }}>{pc.label}</span>
                        {pc.price && (
                          <span style={{ color: "var(--color-indigo-text)", fontWeight: 700, fontSize: 11, whiteSpace: "nowrap", flexShrink: 0 }}>{pc.price}</span>
                        )}
                      </div>
                      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, display: "block", marginTop: 1 }}>{pc.desc}</span>
                      {pc.delivery && (
                        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", display: "block", marginTop: 1 }}>Entrega: {pc.delivery}</span>
                      )}
                    </div>
                  </div>
                </SelectCard>
              ))}
            </div>
            {plan === "ayuda" && resolvedPlan && (
              <div style={{ marginTop: "0.5rem", padding: "0.4rem 0.6rem", background: ACCENT_BG, borderRadius: 6, border: BORDER_ACTIVE }}>
                <span style={{ color: ACCENT, fontWeight: 700, fontSize: 11 }}>
                  Te recomendamos: {PLAN_CARDS.find((p) => p.id === resolvedPlan)?.label}
                </span>
                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, display: "block", marginTop: 1 }}>
                  Basado en tu necesidad principal
                </span>
              </div>
            )}
            <div style={{ display: "flex", gap: 6, marginTop: "0.6rem" }}>
              <button style={{ ...nextBtn, background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)" }} onClick={() => setStep(3)}>← Atrás</button>
              <button style={{ ...nextBtn, opacity: canNext(4) ? 1 : 0.4 }} disabled={!canNext(4)} onClick={() => setStep(5)}>Ver mi cotización →</button>
            </div>
          </>
        )}

        {/* ── Step 5 ── */}
        {step === 5 && (
          <>
            <h3 style={titleStyle}>Tu cotización está lista</h3>

            {/* Summary */}
            <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 8, padding: "0.5rem 0.75rem", marginBottom: "0.75rem" }}>
              {[
                { lbl: "Negocio", val: BUSINESS_TYPES.find((b) => b.id === businessType)?.label },
                { lbl: "Necesidad principal", val: URGENT_NEEDS.find((n) => n.id === urgentNeed)?.label },
                { lbl: "Marca", val: BRAND_STATUS.find((b) => b.id === brandStatus)?.label },
                { lbl: "Plan", val: PLAN_CARDS.find((p) => p.id === resolvedPlan)?.label },
                { lbl: "Inversión", val: PLAN_CARDS.find((p) => p.id === resolvedPlan)?.price },
              ].map(({ lbl, val }) => val ? (
                <div key={lbl} style={{ display: "flex", justifyContent: "space-between", gap: 8, padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{lbl}</span>
                  <span style={{ color: "#fff", fontWeight: 600, fontSize: 11, textAlign: "right" }}>{val}</span>
                </div>
              ) : null)}
            </div>

            {/* Name + Phone inputs */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "0.75rem" }}>
              <div>
                <label style={{ ...labelStyle, display: "block", marginBottom: 4 }}>Tu nombre</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nombre completo"
                  style={{
                    width: "100%",
                    background: CARD_BG,
                    border: BORDER,
                    borderRadius: 6,
                    padding: "7px 10px",
                    color: "#fff",
                    fontSize: 12,
                    outline: "none",
                  }}
                />
              </div>
              <div>
                <label style={{ ...labelStyle, display: "block", marginBottom: 4 }}>Tu WhatsApp</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 1 55 1234 5678"
                  style={{
                    width: "100%",
                    background: CARD_BG,
                    border: BORDER,
                    borderRadius: 6,
                    padding: "7px 10px",
                    color: "#fff",
                    fontSize: 12,
                    outline: "none",
                  }}
                />
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button
                style={{ ...nextBtn, background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.75)" }}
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
              style={{ ...labelStyle, marginTop: "0.5rem", background: "none", border: "none", cursor: "pointer", display: "block" }}
              onClick={() => { setStep(1); setBusinessType(""); setUrgentNeed(""); setBrandStatus(""); setPlan(""); setResolvedPlan(""); setName(""); setPhone(""); }}
            >
              Empezar de nuevo
            </button>
          </>
        )}

    </div>
  );
}

// ─── Full standalone section (kept for backwards compat if needed) ─────────────

export default function CotizadorSection() {
  return (
    <div className="container-2200 bg-neutral-50 pt-30" id="cotizador">
      <section className="pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
        <div className="container">
          <div className="row mb-60">
            <div className="col-lg-8">
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}>
                Cotizador
              </span>
              <h2 style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", marginTop: 8 }}>
                ¿Qué necesita tu negocio?
              </h2>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, marginBottom: 0 }}>
                Responde 4 preguntas y recibe tu cotización al instante.
              </p>
            </div>
          </div>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <CotizadorWizard />
          </div>
        </div>
      </section>
    </div>
  );
}
