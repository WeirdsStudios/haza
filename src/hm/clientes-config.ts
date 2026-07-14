export interface ClienteEjemplo {
  nombre: string;
  link: string;
  desc: string;
}

// Las Frescas → La Carta (restaurantes y alimentos)
export const CLIENTES_LA_CARTA: ClienteEjemplo[] = [
  {
    nombre: "Las Frescas",
    link: "https://lasfrescas.vercel.app",
    desc: "Paletas artesanales en EDOMEX — menú digital y pedidos por WhatsApp",
  },
];

// Greek Gym → Reserva+ (gimnasios y fitness)
export const CLIENTES_RESERVA_PLUS: ClienteEjemplo[] = [
  {
    nombre: "Greek Gym",
    link: "https://greek-gym.vercel.app",
    desc: "Gimnasio en CDMX — reserva de clases y servicios en línea",
  },
];

// VidaClínica (salud, belleza y wellness) — sin ejemplo real por ahora
export const CLIENTES_VIDA_CLINICA: ClienteEjemplo[] = [];
