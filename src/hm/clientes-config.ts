export interface ClienteEjemplo {
  nombre: string;
  link: string;
  desc: string;
  isPlaceholder?: boolean;
}

export const CLIENTES_NEGOCIO: ClienteEjemplo[] = [
  {
    nombre: "Greek Gym",
    link: "https://greek-gym.vercel.app",
    desc: "Gimnasio en CDMX — sitio completo con servicios y cotizador",
  },
  {
    nombre: "Las Frescas",
    link: "https://lasfrescas.vercel.app",
    desc: "Paletas artesanales en EDOMEX — landing de eventos y pedidos",
  },
];

export const CLIENTES_TIENDA: ClienteEjemplo[] = [
  {
    nombre: "Greek Gym",
    link: "https://greek-gym.vercel.app",
    desc: "Catálogo de membresías con carrito y pago en línea",
    isPlaceholder: true,
  },
  {
    nombre: "Las Frescas",
    link: "https://lasfrescas.vercel.app",
    desc: "Pedidos de paletas para eventos con pago integrado",
    isPlaceholder: true,
  },
];
