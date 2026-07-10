export const WA_NUMBER = "5215612934010";
export function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ─── 6 Productos ──────────────────────────────────────────────────────────────

export const BASICS = {
  nombre: "Basics",
  precio: "$5,900",
  entrega: "5-7 días",
  industria: "Cualquier tipo de negocio",
  waMsg: "Hola, me interesa Basics ($5,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const LA_CARTA = {
  nombre: "La Carta",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Restaurantes y alimentos",
  waMsg: "Hola, me interesa La Carta ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const VIDA_CLINICA = {
  nombre: "VidaClínica",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Salud, belleza y wellness",
  waMsg: "Hola, me interesa VidaClínica ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const COTIZA_PRO = {
  nombre: "CotizaPro",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Servicios profesionales",
  waMsg: "Hola, me interesa CotizaPro ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const SELECTO = {
  nombre: "Selecto",
  precio: "$12,900",
  entrega: "2-3 semanas",
  industria: "Retail y e-commerce",
  waMsg: "Hola, me interesa Selecto ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const RESERVA_PLUS = {
  nombre: "Reserva+",
  precio: "$12,900",
  entrega: "2-3 semanas",
  industria: "Hospitalidad, turismo y experiencias",
  waMsg: "Hola, me interesa Reserva+ ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

// ─── Mantenimiento ────────────────────────────────────────────────────────────

export const MANT_ESENCIAL = {
  nombre: "Mantenimiento Esencial",
  precio: "$199",
  priceUnit: "/mes",
  para: "Basics y La Carta",
  waMsg: "Hola, me interesa el Mantenimiento Esencial ($199/mes). ¿Cuándo podemos hablar?",
} as const;

export const MANT_PRIORITARIO = {
  nombre: "Mantenimiento Prioritario",
  precio: "$399",
  priceUnit: "/mes",
  para: "VidaClínica, CotizaPro, Selecto y Reserva+",
  waMsg: "Hola, me interesa el Mantenimiento Prioritario ($399/mes). ¿Cuándo podemos hablar?",
} as const;
