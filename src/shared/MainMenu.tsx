import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

// Menú de navegación principal — haza.help
// Cada item hace scroll suave a su sección correspondiente en la landing.
// Para agregar o renombrar una sección: edita NAV_ITEMS y agrega el id
// correspondiente al elemento raíz de esa sección.
const NAV_ITEMS = [
  { label: "Inicio",       href: "#inicio" },
  { label: "Servicios",    href: "#servicios" },
  { label: "Precios",      href: "#precios" },
  { label: "Cotizador",    href: "#cotizador" },
  { label: "Ejemplos",     href: "#demos" },
  { label: "Quién soy",    href: "#quien" },
  { label: "Testimonios",  href: "#testimonios" },
  { label: "Blog",         href: "#blog" },
  { label: "Chat",         href: "#chat" },
] as const;

function AnchorSwap({ href, label }: { href: string; label: string }) {
  return (
    <a href={href}>
      <span className="at-link-swap">
        <span className="text-1">{label}</span>
        <span className="text-2">{label}</span>
      </span>
    </a>
  );
}

export default function MainMenu() {
  return (
    <MainMenuRootList>
      {NAV_ITEMS.map((item) => (
        <li key={item.href}>
          <AnchorSwap href={item.href} label={item.label} />
        </li>
      ))}
    </MainMenuRootList>
  );
}
