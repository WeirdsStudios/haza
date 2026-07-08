import { useEffect, useState } from "react";

const WA_LINK = "https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio.";

const WA_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.122 1.528 5.855L.057 23.882l6.174-1.617A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.882a9.877 9.877 0 0 1-5.032-1.374l-.36-.214-3.742.98 1.003-3.638-.235-.374A9.848 9.848 0 0 1 2.118 12C2.118 6.535 6.535 2.118 12 2.118c5.465 0 9.882 4.417 9.882 9.882 0 5.465-4.417 9.882-9.882 9.882z" />
  </svg>
);

const COT_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="22" height="22" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M9 9h6M9 12h6M9 15h4" />
  </svg>
);

function scrollToSection(hash: string) {
  const target = document.querySelector(hash);
  if (!target) return;
  const smoother = (window as unknown as { __gsapSmoother?: { scrollTo: (el: Element, smooth: boolean) => void } }).__gsapSmoother;
  if (smoother?.scrollTo) {
    smoother.scrollTo(target, true);
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
  history.pushState(null, "", hash);
}

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  const btnBase: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    height: 48,
    padding: "0 16px",
    borderRadius: 24,
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: 13,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
    boxShadow: "0 4px 16px rgba(0,0,0,0.35)",
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: 10,
        zIndex: 9990,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
      aria-label="Acciones rápidas"
    >
      <button
        onClick={() => scrollToSection("#cotizador")}
        style={{ ...btnBase, background: "#1a1a1a", color: "#fff", border: "1.5px solid rgba(255,255,255,0.15)" }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.5)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)"; }}
        aria-label="Ir al cotizador"
      >
        {COT_ICON}
        <span>Cotizar</span>
      </button>

      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...btnBase, background: "#25D366", color: "#fff" }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(37,211,102,0.4)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)"; }}
        aria-label="Chatear por WhatsApp"
      >
        {WA_ICON}
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
