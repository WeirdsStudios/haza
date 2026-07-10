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

// Greek Gym → VidaClínica (salud, belleza y wellness)
export const CLIENTES_VIDA_CLINICA: ClienteEjemplo[] = [
  {
    nombre: "Greek Gym",
    link: "https://greek-gym.vercel.app",
    desc: "Gimnasio en CDMX — agenda de clases y servicios en línea",
  },
];
