export const WA_NUMBER = "5215612934010";
export function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const DEMO_APP_URL = "#"; // TODO: reemplazar cuando exista el sitio real
export const DEMO_MEDIDA_URL = "#"; // TODO: reemplazar cuando exista el sitio real

export const PLANES = {
  negocio:              { nombre: "Negocio",              precio: "$5,499",       entrega: "3 semanas" },
  tiendaEnLinea:        { nombre: "Tienda en Línea",       precio: "$14,900",      entrega: "3-4 semanas" },
  cotizadorInteligente: { nombre: "Cotizador Inteligente", precio: "$13,900",      entrega: "3-4 semanas" },
  reservasYCitas:       { nombre: "Reservas y Citas",      precio: "$12,900",      entrega: "4-5 semanas" },
  medida:               { nombre: "100% a la Medida",      precio: "desde $60,000", entrega: "Definido en llamada" },
  mantenimientoEsencial:    { nombre: "Mantenimiento Esencial",    precio: "$399/mes" },
  mantenimientoPrioritario: { nombre: "Mantenimiento Prioritario", precio: "$799/mes" },
} as const;
