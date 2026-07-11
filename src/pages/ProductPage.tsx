import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { PRODUCT_CATALOG, waLink } from "@/hm/precios-config";

// ─── URLs de demo por producto ────────────────────────────────────────────────
// TODO: reemplazar cuando exista el sitio demo real de cada producto
const DEMO_BASICS_URL      = "https://haza.help";
const DEMO_LA_CARTA_URL    = "#";
const DEMO_VIDACLINICA_URL = "#";
const DEMO_COTIZAPRO_URL   = "#";
const DEMO_SELECTO_URL     = "#";
const DEMO_RESERVA_MAS_URL = "#";

// ─── Imágenes de demo por producto ───────────────────────────────────────────
// TODO: reemplazar cuando exista la captura de pantalla real de cada demo
const DEMO_BASICS_IMG      = "/assets/imgs/pages/img-82.webp";
const DEMO_LA_CARTA_IMG    = "/assets/imgs/pages/img-81.webp";
const DEMO_VIDACLINICA_IMG = "/assets/imgs/pages/clinica.webp";
const DEMO_COTIZAPRO_IMG   = "/assets/imgs/pages/img-83.webp";
const DEMO_SELECTO_IMG     = "/assets/imgs/pages/img-84.webp";
const DEMO_RESERVA_MAS_IMG = "/assets/imgs/pages/img-85.webp";

// ─── Tabla de demo por slug ───────────────────────────────────────────────────
type DemoData = { url: string; img: string };
const DEMO_CONFIG: Record<string, DemoData> = {
  basics:        { url: DEMO_BASICS_URL,      img: DEMO_BASICS_IMG },
  "la-carta":    { url: DEMO_LA_CARTA_URL,    img: DEMO_LA_CARTA_IMG },
  vidaclinica:   { url: DEMO_VIDACLINICA_URL, img: DEMO_VIDACLINICA_IMG },
  cotizapro:     { url: DEMO_COTIZAPRO_URL,   img: DEMO_COTIZAPRO_IMG },
  selecto:       { url: DEMO_SELECTO_URL,     img: DEMO_SELECTO_IMG },
  "reserva-mas": { url: DEMO_RESERVA_MAS_URL, img: DEMO_RESERVA_MAS_IMG },
};

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const product = PRODUCT_CATALOG.find((p) => p.slug === slug);
  const demo = slug ? DEMO_CONFIG[slug] ?? null : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 1rem",
          color: "#fff",
        }}
      >
        <h2>Producto no encontrado</h2>
        <Link to="/" style={{ color: "var(--color-terracota)", marginTop: "1rem" }}>
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#0a0a0a", minHeight: "70vh" }}>
      <div className="container py-5">
        {/* Back link */}
        <div className="mb-5">
          <Link
            to="/"
            onClick={() => sessionStorage.setItem("scrollTo", "demos")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: "rgba(255,255,255,0.4)",
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={14} />
            Ver todos los productos
          </Link>
        </div>

        <div className="row g-5 align-items-start">
          {/* Left: details */}
          <div className="col-lg-7">
            {/* Badge + name */}
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--color-indigo-text)",
                display: "block",
                marginBottom: 10,
              }}
            >
              {product.industria}
            </span>
            <h1
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.1,
                marginBottom: "0.75rem",
              }}
            >
              {product.nombre}
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 16,
                lineHeight: 1.65,
                maxWidth: 520,
                marginBottom: "2rem",
              }}
            >
              {product.desc}
            </p>

            {/* Price + delivery */}
            <div
              style={{
                display: "flex",
                gap: "2rem",
                marginBottom: "2.5rem",
                paddingBottom: "2rem",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Precio
                </span>
                <span
                  style={{ color: "var(--color-indigo-text)", fontWeight: 800, fontSize: 22 }}
                >
                  {product.precio} MXN
                </span>
              </div>
              <div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.3)",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Entrega
                </span>
                <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>
                  {product.entrega}
                </span>
              </div>
            </div>

            {/* Features */}
            <div style={{ marginBottom: "2.5rem" }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  display: "block",
                  marginBottom: "1rem",
                }}
              >
                Qué incluye
              </span>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {product.features.map((f) => (
                  <li
                    key={f}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                      color: "rgba(255,255,255,0.75)",
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    <span
                      style={{
                        flexShrink: 0,
                        marginTop: 2,
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: "var(--color-terracota)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check size={10} color="#fff" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <a
              href={waLink(product.waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="at-btn rounded-3"
              style={{
                background: "var(--color-terracota)",
                color: "#fff",
                border: "none",
                display: "inline-flex",
                textDecoration: "none",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px rgba(193,99,60,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              <span>
                <span className="text-1">Empezar por WhatsApp</span>
                <span className="text-2">Empezar por WhatsApp</span>
              </span>
              <i>{ARROW_SVG}{ARROW_SVG}</i>
            </a>
          </div>

          {/* Right: demo card + other products */}
          <div className="col-lg-5">
            {/* Demo card */}
            {demo && (
              <div
                style={{
                  borderRadius: 16,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                  overflow: "hidden",
                  position: "sticky",
                  top: 100,
                  marginBottom: "1.5rem",
                }}
              >
                {/* Screenshot placeholder — reemplazar img cuando exista captura real */}
                <div style={{ aspectRatio: "16/9", overflow: "hidden", background: "rgba(255,255,255,0.04)" }}>
                  <img
                    src={demo.img}
                    alt={`Demo ${product.nombre}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.75 }}
                  />
                </div>

                <div style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.3)",
                      display: "block",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Demo
                  </span>
                  <h5 style={{ color: "#fff", fontWeight: 700, marginBottom: demo.url !== "#" ? "1rem" : 0, fontSize: 15 }}>
                    {product.nombre}
                  </h5>
                  {demo.url !== "#" && (
                    <a
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        color: "var(--color-terracota)",
                        fontWeight: 700,
                        fontSize: 13,
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.75")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                    >
                      Ver sitio <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Other products */}
            <div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  display: "block",
                  marginBottom: "0.75rem",
                }}
              >
                Otros productos
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {PRODUCT_CATALOG.filter((p) => p.slug !== slug).map((p) => (
                  <Link
                    key={p.slug}
                    to={`/producto/${p.slug}`}
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.4)",
                      textDecoration: "none",
                      padding: "4px 10px",
                      borderRadius: 20,
                      border: "1px solid rgba(255,255,255,0.1)",
                      transition: "color 0.15s, border-color 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "#fff";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)";
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                    }}
                  >
                    {p.nombre}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
