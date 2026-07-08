// ─── Cotizador Engine — Motor genérico reutilizable ───────────────────────────
// Equivalente a: js/cotizador.js en proyectos HTML/CSS/JS plano.
// Para proyectos React/TypeScript: importa tipos y funciones desde aquí.
// Para proyectos plain-JS de clientes: adapta las funciones (elimina los tipos).
//
// Uso:
//   1. Copia este archivo y cotizador-config-example.ts al proyecto del cliente.
//   2. Ajusta únicamente el archivo de configuración.
//   3. El motor no necesita modificarse entre proyectos.

export interface CotizadorOption {
  id: string;
  label: string;
  sublabel?: string;
  priceAdder: number; // MXN que se suma al total cuando se selecciona esta opción
  badge?: string;     // etiqueta visible: "MÁS PEDIDO", "URGENTE", etc.
}

export interface CotizadorStep {
  id: string;
  question: string;
  subtext?: string;
  options: CotizadorOption[];
}

export interface CotizadorSummaryLine {
  stepQuestion: string;
  optionLabel: string;
  priceAdder: number;
}

export interface CotizadorConfig {
  businessName: string;
  currency: string;            // "MXN", "USD", etc.
  whatsappNumber: string;      // solo dígitos, con código de país: "5215500000000"
  basePrice: number;           // precio base antes de opciones
  steps: CotizadorStep[];
  buildWhatsAppMessage: (
    summary: CotizadorSummaryLine[],
    total: number,
    config: CotizadorConfig
  ) => string;
}

// ── Funciones del motor ───────────────────────────────────────────────────────

export function calcTotal(
  config: CotizadorConfig,
  selections: Record<string, string>
): number {
  let total = config.basePrice;
  for (const step of config.steps) {
    const selectedId = selections[step.id];
    if (!selectedId) continue;
    const option = step.options.find((o) => o.id === selectedId);
    if (option) total += option.priceAdder;
  }
  return total;
}

export function buildSummary(
  config: CotizadorConfig,
  selections: Record<string, string>
): CotizadorSummaryLine[] {
  return config.steps
    .filter((step) => !!selections[step.id])
    .map((step) => {
      const option = step.options.find((o) => o.id === selections[step.id])!;
      return {
        stepQuestion: step.question,
        optionLabel: option.label,
        priceAdder: option.priceAdder,
      };
    });
}

export function fmtPrice(n: number, currency: string = "MXN"): string {
  return `$${n.toLocaleString("es-MX")} ${currency}`;
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
