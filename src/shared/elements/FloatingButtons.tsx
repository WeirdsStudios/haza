import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MessageCircle, ClipboardList } from "lucide-react";
import { ChatWidget } from "@/shared/elements/ChatWidget";

function scrollToSection(hash: string) {
  const target = document.querySelector(hash);
  if (!target) return;
  const smoother = (window as unknown as { __gsapSmoother?: { scrollTo: (el: Element, smooth: boolean) => void } }).__gsapSmoother;
  if (smoother?.scrollTo) {
    smoother.scrollTo(target, true);
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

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

  // createPortal saca el componente del #smooth-content para que position:fixed
  // funcione correctamente — GSAP ScrollSmoother aplica transform al wrapper
  // y eso rompe position:fixed en descendientes.
  return createPortal(
    <>
      {/* Chat overlay */}
      {chatOpen && (
        <div
          style={{
            position: "fixed",
            bottom: 140,
            right: 24,
            width: "min(360px, calc(100vw - 48px))",
            zIndex: 9991,
            animation: "hm-chat-in 0.22s ease",
          }}
        >
          <style>{`
            @keyframes hm-chat-in {
              from { opacity: 0; transform: translateY(12px) scale(0.97); }
              to   { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
          <ChatWidget onClose={() => setChatOpen(false)} height={440} />
        </div>
      )}

      {/* Floating buttons */}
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
        {/* Chat button */}
        <button
          onClick={() => setChatOpen((prev) => !prev)}
          style={{
            ...btnBase,
            background: chatOpen ? "var(--color-terracota)" : "#1a1a1a",
            color: chatOpen ? "var(--color-terracota-text)" : "#fff",
            border: "1.5px solid rgba(255,255,255,0.15)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.5)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)"; }}
          aria-label={chatOpen ? "Cerrar chat" : "Abrir chat"}
          aria-expanded={chatOpen}
        >
          <MessageCircle size={20} />
          <span>Chat</span>
        </button>

        {/* Cotizador button */}
        <button
          onClick={() => scrollToSection("#cotizador")}
          style={{ ...btnBase, background: "var(--color-terracota)", color: "var(--color-terracota-text)" }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(255,101,48,0.4)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.35)"; }}
          aria-label="Ir al cotizador"
        >
          <ClipboardList size={20} />
          <span>Cotizar</span>
        </button>
      </div>
    </>,
    document.body
  );
}
