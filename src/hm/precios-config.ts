export const WA_NUMBER = "5215612934010";
export function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ─── 6 Productos ──────────────────────────────────────────────────────────────

export const BASICS = {
  nombre: "Basics",
  slug: "basics",
  precio: "$5,900",
  entrega: "5-7 días",
  industria: "Cualquier tipo de negocio",
  desc: "Presencia profesional en internet en menos de una semana. Catálogo, WhatsApp por ítem y SEO básico configurado desde el primer día.",
  features: [
    "Sitio de hasta 5 páginas",
    "Catálogo de productos o servicios con enlace de WhatsApp por ítem",
    "SEO básico y Google Business configurado",
    "Diseño mobile-first",
    "Dominio y hosting por 1 año incluidos",
  ],
  waMsg: "Hola, me interesa Basics ($5,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const LA_CARTA = {
  nombre: "La Carta",
  slug: "la-carta",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Restaurantes y alimentos",
  desc: "Menú digital, galería de platillos y pedidos directos por WhatsApp. Tu restaurante en internet sin complicaciones.",
  features: [
    "Todo lo de Basics",
    "Menú digital por categorías y platillos",
    "Galería de fotos de platillos",
    "Pedidos directos por WhatsApp",
    "Horarios y ubicación con mapa integrado",
  ],
  waMsg: "Hola, me interesa La Carta ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const VIDA_CLINICA = {
  nombre: "VidaClínica",
  slug: "vidaclinica",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Salud, belleza y wellness",
  desc: "Agenda de citas integrada en tu sitio. Sin comisiones de apps de terceros ni mensualidades que crecen con tu negocio.",
  features: [
    "Todo lo de Basics",
    "Agenda de citas integrada en tu sitio",
    "Perfil del equipo y especialidades",
    "Servicios con descripción y precios",
    "Sin comisiones de apps externas",
  ],
  waMsg: "Hola, me interesa VidaClínica ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const COTIZA_PRO = {
  nombre: "CotizaPro",
  slug: "cotizapro",
  precio: "$12,900",
  entrega: "2 semanas",
  industria: "Servicios profesionales",
  desc: "Cotizador con reglas condicionales, panel de leads y PDF automático. Tus clientes cotizan solos, tú recibes el prospecto listo.",
  features: [
    "Todo lo de Basics",
    "Cotizador con reglas condicionales",
    "PDF de cotización generado automáticamente",
    "Panel de leads organizado",
    "Tus clientes cotizan sin llamarte primero",
  ],
  waMsg: "Hola, me interesa CotizaPro ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const SELECTO = {
  nombre: "Selecto",
  slug: "selecto",
  precio: "$12,900",
  entrega: "2-3 semanas",
  industria: "Retail y e-commerce",
  desc: "Carrito de compra real, Mercado Pago e inventario básico. Tu tienda en línea funcionando sin depender de marketplaces.",
  features: [
    "Todo lo de Basics",
    "Carrito de compra real",
    "Pago en línea con Mercado Pago",
    "Gestión básica de inventario",
    "Panel de pedidos integrado",
  ],
  waMsg: "Hola, me interesa Selecto ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

export const RESERVA_PLUS = {
  nombre: "Reserva+",
  slug: "reserva-mas",
  precio: "$12,900",
  entrega: "2-3 semanas",
  industria: "Hospitalidad, turismo y experiencias",
  desc: "Reservas por fecha con cobro de anticipo. Para hoteles, hostales, tours y experiencias que necesitan llenar su agenda en línea.",
  features: [
    "Todo lo de Basics",
    "Sistema de reservas por fecha",
    "Cobro de anticipo en línea",
    "Panel de gestión de reservas",
    "Confirmaciones automáticas por WhatsApp",
  ],
  waMsg: "Hola, me interesa Reserva+ ($12,900 MXN). ¿Cuándo podemos hablar?",
} as const;

// ─── Catálogo indexado por slug (para rutas /producto/:slug) ─────────────────

export const PRODUCT_CATALOG = [BASICS, LA_CARTA, VIDA_CLINICA, COTIZA_PRO, SELECTO, RESERVA_PLUS] as const;

export type ProductConfig = typeof BASICS;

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
