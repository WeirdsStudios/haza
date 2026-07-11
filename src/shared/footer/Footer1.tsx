import { Link } from "react-router-dom";
import { ChatWidget } from "@/shared/elements/ChatWidget";

const ARROW_SVG = (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

const SOCIAL_ARROW = (
  <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none" aria-hidden="true">
    <path
      d="M5.62494 9.99994L0.562517 10L0.5625 8.75003L4.49994 8.74996L4.5 2.39273L2.27828 4.86124L1.48278 3.97739L5.0625 0L8.64225 3.97739L7.84676 4.86124L5.625 2.3927L5.62494 9.99994Z"
      fill="currentColor"
    />
  </svg>
);

const FOOTER_SERVICES = ["Basics $5,900", "La Carta $12,900", "VidaClínica $12,900", "CotizaPro $12,900", "Selecto $12,900", "Reserva+ $12,900"];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/hazamunguia" },
  { label: "TikTok", href: "https://tiktok.com/@hazamunguia" },
  { label: "LinkedIn", href: "https://linkedin.com/in/hazamunguia" },
] as const;

const NAV_LINKS = [
  { label: "Precios", href: "#precios" },
  { label: "Cotizador", href: "#cotizador" },
  { label: "WhatsApp", href: "https://wa.me/5215612934010?text=Hola%2C+quiero+un+sitio+web+para+mi+negocio." },
] as const;

function FooterServiceTag({ label }: { label: string }) {
  return (
    <div className="at-btn border-0 ps-2 pe-2 py-0 common-white opacity-50 bg-transparent rounded-0">
      <span>
        <span className="text-1">{label}</span>
        <span className="text-2">{label}</span>
      </span>
      <i>
        {ARROW_SVG}
        {ARROW_SVG}
      </i>
    </div>
  );
}

export default function Footer1() {
  return (
    <footer className="container-2200">
      <div className="at-footer-area mp-footer-style pt-60 bg-neutral-950 rounded-5 mx-lg-3 mx-2 changeless">
        <div className="container">

          {/* ── Cuerpo principal: columna izquierda (contenido) + derecha (chat) ── */}
          <div className="row g-5 pb-60">

            {/* IZQUIERDA: logo, email, social, nav, wordmark */}
            <div className="col-lg-6">
              {/* Logo */}
              <div className="mb-4">
                <img
                  src="/assets/imgs/hm/logohm_bco_logo.svg"
                  alt="Haza"
                  style={{ height: 30, width: "auto" }}
                />
              </div>

              {/* Email */}
              <h5 style={{ fontSize: 'clamp(1.1rem, 2vw, 1.6rem)', marginBottom: '1rem' }}>
                <a href="mailto:hola@haza.help" className="text-white text-decoration-underline">
                  hola@haza.help
                </a>
              </h5>

              {/* Social links */}
              <div className="at-hero-social mb-4">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                    {SOCIAL_ARROW}
                  </a>
                ))}
              </div>

              {/* Nav */}
              <div className="at-footer-widget mb-4">
                <span className="d-block fz-font-label neutral-0 opacity-50 text-uppercase mb-3">Navegación</span>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {NAV_LINKS.map(({ label, href }) => (
                    <li key={label} className="mb-15">
                      {href.startsWith("http") || href.startsWith("#")
                        ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{label}</a>
                        : <Link to={href}>{label}</Link>
                      }
                    </li>
                  ))}
                </ul>
              </div>

              {/* Wordmark */}
              <h1 className="fz-160 common-white mb-0 text-scale-anim">
                Haza
              </h1>
            </div>

            {/* DERECHA: chat embebido — sin id para evitar auto-scroll por hash */}
            <div className="col-lg-6">
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', display: 'block', marginBottom: 10 }}>
                Chat directo
              </span>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, lineHeight: 1.6, marginBottom: '1rem' }}>
                Cuéntame qué tipo de negocio tienes y qué quieres lograr.<br />
                Te respondo con una propuesta clara — sin formularios, sin esperar días.
              </p>
              <ChatWidget height={420} />
            </div>

          </div>

          {/* ── Copyright ── */}
          <div className="at-footer-copyright-area at-about-border pt-40 pb-40">
            <div className="row align-items-center g-3">
              <div className="col-lg-2">
                <span className="at-footer-copyright">© 2025 Haza. Todos los derechos reservados.</span>
              </div>
              <div className="col-lg-8">
                <ul className="d-flex flex-wrap gap-lg-4 gap-3 ps-3">
                  {FOOTER_SERVICES.map((label) => (
                    <li key={label}>
                      <FooterServiceTag label={label} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-2">
                <div className="at-footer-copyright-wrap text-lg-end">
                  <span className="at-footer-copyright">[ CDMX, México ]</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="bg-neutral-0 pt-10" />
    </footer>
  );
}
