import { useLocation, useNavigate } from "react-router-dom";
import { MainMenuRootList } from "@/shared/mobile-menu/MobileMenuCloneContext";

// Menú de navegación principal — Haza
// En home: scroll suave a la sección. En páginas de producto: guarda el
// target en sessionStorage, navega a "/" y Home4Page hace el scroll en mount.
const NAV_ITEMS = [
  { label: "Inicio",    section: "inicio" },
  { label: "Cotizador", section: "cotizador" },
  { label: "Soluciones", section: "demos" },
  { label: "Quién soy", section: "quien" },
  { label: "Blog",      section: "blog" },
] as const;

function AnchorSwap({ section, label }: { section: string; label: string }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) return; // let normal href="#section" handle it
    e.preventDefault();
    sessionStorage.setItem("scrollTo", section);
    navigate("/");
  };

  return (
    <a href={`#${section}`} onClick={handleClick}>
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
        <li key={item.section}>
          <AnchorSwap section={item.section} label={item.label} />
        </li>
      ))}
    </MainMenuRootList>
  );
}
