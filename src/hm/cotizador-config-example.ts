// ─── Cotizador Config — Ejemplo: Servicios del Hogar ─────────────────────────
// Equivalente a: js/cotizador-config.example.js en proyectos plain-JS.
//
// Para reutilizar en otro proyecto:
//   1. Duplica este archivo (ej. cotizador-config-mi-negocio.ts).
//   2. Cambia businessName, whatsappNumber y los steps.
//   3. El motor (cotizador-engine.ts) permanece intacto.
//
// Demostración en vivo en haza.help como parte del Plan Negocio.

import type { CotizadorConfig, CotizadorSummaryLine } from "./cotizador-engine";
import { fmtPrice } from "./cotizador-engine";

export const cotizadorServiciosHogar: CotizadorConfig = {
  businessName: "Servicios Rápidos MX",
  currency: "MXN",
  whatsappNumber: "5215500000000", // reemplaza con el número real del cliente
  basePrice: 0,

  steps: [
    {
      id: "servicio",
      question: "¿Qué servicio necesitas?",
      subtext: "Elige el tipo de trabajo",
      options: [
        {
          id: "pintura",
          label: "Pintura de interiores",
          sublabel: "Paredes y plafones",
          priceAdder: 3500,
          badge: "MÁS PEDIDO",
        },
        {
          id: "impermeabilizacion",
          label: "Impermeabilización",
          sublabel: "Azotea o terraza",
          priceAdder: 4500,
        },
        {
          id: "plomeria",
          label: "Plomería",
          sublabel: "Fugas, tuberías, boilers",
          priceAdder: 1200,
        },
        {
          id: "electricidad",
          label: "Instalación eléctrica",
          sublabel: "Contactos, tableros, luz",
          priceAdder: 1800,
        },
        {
          id: "canceleria",
          label: "Cancelería y herrería",
          sublabel: "Puertas, rejas, ventanas",
          priceAdder: 2800,
        },
      ],
    },
    {
      id: "area",
      question: "¿Cuánto espacio aprox.?",
      options: [
        { id: "pequeno", label: "Área pequeña",  sublabel: "Hasta 30 m²",   priceAdder: 0    },
        { id: "mediano", label: "Área mediana",  sublabel: "31 – 80 m²",    priceAdder: 2000 },
        { id: "grande",  label: "Área grande",   sublabel: "Más de 80 m²",  priceAdder: 4500 },
      ],
    },
    {
      id: "urgencia",
      question: "¿Cuándo lo necesitas?",
      options: [
        { id: "normal",  label: "Sin prisa",   sublabel: "Listo en ~1 semana",  priceAdder: 0    },
        { id: "rapido",  label: "Esta semana",  sublabel: "En 3-4 días",          priceAdder: 500  },
        { id: "urgente", label: "URGENTE",      sublabel: "En 24-48 hrs",         priceAdder: 1200, badge: "+$1,200" },
      ],
    },
  ],

  buildWhatsAppMessage(
    summary: CotizadorSummaryLine[],
    total: number,
    config: CotizadorConfig
  ): string {
    const lines = summary.map((s) => `• ${s.optionLabel}`).join("\n");
    return (
      `Hola, quiero solicitar un servicio:\n\n${lines}\n\n` +
      `Cotización estimada: ${fmtPrice(total, config.currency)}\n\n` +
      `¿Cuándo podemos agendar una visita?`
    );
  },
};
