export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  img: string;
  blocks: Array<{ type: "h3"; text: string } | { type: "p"; text: string }>;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "necesitas-sitio-web",
    category: "Estrategia Digital",
    title: "5 señales de que tu negocio necesita un sitio web ya (y no Instagram)",
    excerpt: "Las redes sociales se rentan, los clientes de Google son tuyos para siempre. Si llevas más de 2 años operando sin sitio propio, esto te cuesta más de lo que crees.",
    author: "Haza",
    date: "Junio 2026",
    img: "/assets/imgs/pages/img-97.webp",
    blocks: [
      { type: "p", text: "Instagram no es tuyo. Ni Facebook, ni TikTok. Son terrenos rentados: mañana cambia el algoritmo, te suspenden la cuenta por error, o simplemente dejas de aparecer en el feed de la gente que ya te seguía, y no hay nada que puedas hacer al respecto. Tu sitio web, en cambio, es tuyo — el dominio, el contenido, los clientes que llegan por Google. Nadie te lo puede quitar." },
      { type: "p", text: "Aquí hay 5 señales de que ya es momento de dejar de operar solo con redes." },
      { type: "h3", text: "1. Buscas tu negocio en Google y no aparece nada tuyo." },
      { type: "p", text: `Si alguien escribe el nombre de tu negocio, o "[tu servicio] cerca de mí", y lo único que sale es tu perfil de Instagram (si acaso), estás perdiendo la parte más valiosa de internet: la gente que ya está buscando activamente lo que tú vendes, no la que se topa contigo por casualidad en un scroll.` },
      { type: "h3", text: "2. Tu competencia ya tiene sitio, y tú sigues compitiendo solo con boca a boca." },
      { type: "p", text: "El boca a boca sigue funcionando, pero tiene un techo — solo llega hasta donde llega tu círculo. Un sitio web no reemplaza las recomendaciones, las multiplica: alguien te recomienda, la persona te busca en Google para confirmar que existes y ver qué ofreces, y si no encuentra nada, la recomendación se enfría." },
      { type: "h3", text: "3. Pasas horas contestando las mismas preguntas por WhatsApp." },
      { type: "p", text: `"¿Cuánto cuesta?", "¿Dónde están ubicados?", "¿Qué incluye?" — si respondes estas preguntas todos los días, un sitio con esa información ya resuelta (o incluso un cotizador que responde por ti) te devuelve ese tiempo.` },
      { type: "h3", text: "4. Dependes 100% de que el algoritmo decida mostrarte." },
      { type: "p", text: `Cuando toda tu presencia vive en una red social, tu alcance lo decide una plataforma que no controlas y que cambia sus reglas cuando quiere. Un sitio propio no depende de que nadie "te favorezca" ese día.` },
      { type: "h3", text: `5. Ya llevas más de un año operando "de a poco".` },
      { type: "p", text: "Si tu negocio ya probó que funciona — tiene clientes recurrentes, ventas constantes — y sigues sin una presencia digital propia, no es que te falte validación, es que sigues dejando dinero sobre la mesa cada mes que pasa." },
      { type: "p", text: "Si te identificaste con 2 o más de estas señales, probablemente ya estás listo para el siguiente paso. No hace falta un proyecto gigante para empezar — con Basics ya tienes presencia profesional completa, catálogo y contacto directo por WhatsApp, desde $5,900 MXN." },
    ],
  },
  {
    slug: "whatsapp-no-es-suficiente",
    category: "Ventas",
    title: "¿Por qué WhatsApp ya no es suficiente para conseguir clientes nuevos?",
    excerpt: "WhatsApp cierra ventas pero no las genera. Te explicamos la diferencia entre atender clientes y conseguir clientes nuevos — y cómo tu sitio web hace el segundo trabajo.",
    author: "Haza",
    date: "Mayo 2026",
    img: "/assets/imgs/pages/img-98.webp",
    blocks: [
      { type: "p", text: "WhatsApp es, sin duda, la herramienta que más usan los negocios mexicanos para cerrar ventas — rápido, directo, sin fricción. El problema no es WhatsApp. El problema es pedirle que haga un trabajo para el que no fue diseñado: conseguir clientes que todavía no te conocen." },
      { type: "h3", text: "Atender clientes y conseguir clientes son dos trabajos distintos." },
      { type: "p", text: `WhatsApp es excelente para atender: alguien ya decidió escribirte, ya sabe (más o menos) qué quiere, y tú solo tienes que cerrar. Pero antes de que alguien te escriba, tiene que encontrarte — y ahí es donde WhatsApp no puede ayudarte. No aparece en resultados de Google. No se puede compartir como link cuando alguien pregunta "¿conoces algún lugar que haga X?". No tiene forma de mostrar tu catálogo completo, tus precios, o ejemplos de tu trabajo antes de que la conversación siquiera empiece.` },
      { type: "h3", text: "Un sitio web hace el trabajo que WhatsApp no puede." },
      { type: "p", text: `Cuando tienes un sitio, la persona que te busca en Google llega, ve exactamente lo que ofreces, ve el precio (sin tener que preguntar), y decide escribirte ya convencida — no para "ver qué onda", sino para cerrar. Eso cambia por completo la calidad de las conversaciones que recibes por WhatsApp: menos curiosos, más gente lista para comprar.` },
      { type: "h3", text: "El combo que sí funciona: sitio para que te encuentren, WhatsApp para cerrar." },
      { type: "p", text: "No se trata de dejar WhatsApp — se trata de dejar de pedirle que haga todo el trabajo solo. Un catálogo con precios claros, un cotizador que responde preguntas antes de que las hagan, o una agenda donde alguien puede reservar sin escribirte primero: todo eso resuelve la parte que WhatsApp no puede, y termina el proceso mandando la conversación directo a tu WhatsApp, ya lista para cerrar." },
      { type: "p", text: "Si tu negocio vive completo dentro del chat hoy, probablemente estás cerrando menos de lo que podrías — no porque falles en la conversación, sino porque mucha gente nunca llega a iniciarla." },
    ],
  },
  {
    slug: "plan-negocio-vs-tienda",
    category: "Guía de Compra",
    title: "¿Cuál producto de Haza necesita tu negocio?",
    excerpt: "Basics, La Carta, VidaClínica, CotizaPro, Selecto o Reserva+ — aquí la guía rápida para saber cuál es el tuyo sin tener que adivinar.",
    author: "Haza",
    date: "Abril 2026",
    img: "/assets/imgs/pages/img-99.webp",
    blocks: [
      { type: "p", text: "No todos los negocios necesitan lo mismo, y por eso Haza no tiene un solo producto — tiene 6. Aquí va la guía rápida para saber cuál es el tuyo, sin tener que adivinar." },
      { type: "h3", text: "¿Solo necesitas presencia profesional y un catálogo? → Basics" },
      { type: "p", text: "Si lo que buscas es que tu negocio se vea serio en internet, con tus servicios o productos listados y un botón directo a WhatsApp, Basics es tu punto de entrada — sitio completo, sin necesidad de una herramienta especializada. Desde $5,900 MXN." },
      { type: "h3", text: "¿Tienes un restaurante, taquería, cafetería o servicio de comida? → La Carta" },
      { type: "p", text: "Menú digital organizado, galería de tus platillos, y pedidos que llegan directo a tu WhatsApp — sin necesidad de que el cliente descargue nada. Desde $12,900 MXN." },
      { type: "h3", text: "¿Tienes un consultorio, spa, gimnasio o cualquier negocio que vive de la agenda? → VidaClínica" },
      { type: "p", text: "Tus clientes reservan su cita directo en tu sitio, reciben confirmación y recordatorio automático — y todo vive en tu marca, no en la app de un tercero que te cobra cada mes y cada empleado nuevo. Desde $12,900 MXN." },
      { type: "h3", text: "¿Vendes servicios con precio variable y te cansaste de cotizar uno por uno? → CotizaPro" },
      { type: "p", text: "Un cotizador de verdad, con lógica configurable según lo que necesite cada cliente, que genera un PDF y te manda cada solicitud directo a WhatsApp — ya lista para cerrar. Desde $12,900 MXN." },
      { type: "h3", text: "¿Vendes productos físicos y quieres cobrar en línea? → Selecto" },
      { type: "p", text: "Catálogo con carrito de compra real, pasarela de pago integrada y control de inventario básico — para negocios que quieren vender de verdad en línea, no solo mostrar fotos. Desde $12,900 MXN." },
      { type: "h3", text: "¿Tienes un gimnasio, estudio fitness o espacio con clases de cupo limitado? → Reserva+" },
      { type: "p", text: "Reserva de clases con cupo limitado, calendario de horarios y confirmaciones automáticas — para que tu gimnasio nunca se sature. Desde $12,900 MXN." },
      { type: "p", text: "¿Sigues sin estar seguro? Usa el cotizador de la página principal — contesta unas preguntas sobre tu negocio y te decimos exactamente cuál te conviene, sin presión y sin tener que escribirle a nadie todavía." },
    ],
  },
  {
    slug: "costo-sin-sitio-web",
    category: "ROI",
    title: "¿Cuánto te cuesta no tener sitio web? Los números que nadie hace",
    excerpt: "Cada mes sin sitio es un cliente que buscó en Google y eligió a tu competencia. Estimamos cuántos clientes pierdes y cuánto dinero representa al año.",
    author: "Haza",
    date: "Marzo 2026",
    img: "/assets/imgs/pages/img-100.webp",
    blocks: [
      { type: "p", text: "Nadie se pregunta cuánto le cuesta NO tener sitio web, porque no es un gasto que veas salir de tu cuenta — es dinero que simplemente nunca llega. Aquí va una forma sencilla de estimarlo con tus propios números, no con estadísticas genéricas que no aplican a tu negocio." },
      { type: "h3", text: "El cálculo que sí puedes hacer tú mismo" },
      { type: "p", text: "Piensa en cuántas veces al mes alguien te pregunta lo mismo por WhatsApp — precio, ubicación, qué incluye. Cada una de esas preguntas es una persona que, si hubiera encontrado la respuesta sola en un sitio, habría avanzado más rápido hacia la compra. Ahora piensa en cuántas de esas conversaciones se enfrían porque tardaste en contestar, o porque la persona ya le había escrito a alguien más mientras esperaba tu respuesta." },
      { type: "p", text: `Si tu negocio cierra, digamos, 3 de cada 10 conversaciones de WhatsApp, y un sitio con la información ya resuelta subiera ese cierre a 5 de cada 10 (porque la persona llega más decidida), la pregunta ya no es "¿cuánto cuesta el sitio?" — es cuánto vale cada cliente adicional que cierras al mes, multiplicado por 12.` },
      { type: "h3", text: "Lo que no puedes medir tan fácil: al que nunca te encontró" },
      { type: "p", text: `Ese cálculo de arriba solo cuenta a la gente que sí llegó a escribirte. No cuenta a quien buscó "[tu servicio] en [tu ciudad]" en Google, no te encontró, y le escribió directo a tu competencia — ese cliente nunca aparece en tus números porque nunca llegó a tu radar. Es el costo más grande de los dos, y el más invisible.` },
      { type: "h3", text: "Un negocio que ya funciona, con una fuga que no ve" },
      { type: "p", text: "Si tu negocio ya tiene clientes, ya vende, ya funciona — no tener sitio no significa que estés fallando, significa que estás operando con una fuga que no puedes ver directamente, mes tras mes. Entre más tiempo pase, más se acumula." },
      { type: "p", text: "La buena noticia es que cerrar esa fuga no requiere una inversión enorme ni meses de espera — desde $5,900 MXN ya tienes presencia profesional resolviendo la parte que hoy se te está yendo." },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
