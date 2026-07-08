export const WA_NUMBER = "5215612934010";
export function waLink(msg: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const DEMO_APP_URL = "#"; // TODO: reemplazar cuando exista el sitio real
export const DEMO_MEDIDA_URL = "#"; // TODO: reemplazar cuando exista el sitio real

export const PLANES = {
  negocio: { nombre: "Plan Negocio", precio: "$5,499", entrega: "3 semanas" },
  tienda: { nombre: "Plan Tienda", precio: "$8,999", entrega: "3-4 semanas" },
  app: { nombre: "Plan App", precio: "desde $28,000", entrega: "4-6 semanas" },
  medida: { nombre: "100% a la Medida", precio: "desde $60,000", entrega: "Definido en llamada" },
  mantenimientoEsencial: { nombre: "Mantenimiento Esencial", precio: "$399/mes" },
  mantenimientoPrioritario: { nombre: "Mantenimiento Prioritario", precio: "$799/mes" },
} as const;
