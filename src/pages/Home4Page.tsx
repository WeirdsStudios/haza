import { useEffect } from "react";
import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-4/Section1";
import Section4 from "@/shared/sections/index-4/Section4";
import Section6 from "@/shared/sections/index-4/Section6";
import Section7 from "@/shared/sections/index-4/Section7";
import Section8 from "@/shared/sections/index-4/Section8";
import FloatingButtons from "@/shared/elements/FloatingButtons";

type Smoother = { scrollTo: (el: Element, smooth: boolean) => void };

export default function Home4Page() {
  // Cuando se llega desde una página de producto via nav link, leer sessionStorage
  // y hacer scroll a la sección correspondiente una vez que GSAP esté listo
  useEffect(() => {
    const target = sessionStorage.getItem("scrollTo");
    if (!target) {
      // Structural guarantee: force top-of-page after all children have mounted
      // and run their own effects (e.g. ChatWidget's scrollIntoView on footer).
      // setTimeout(0) queues this after the current synchronous effect batch.
      const t = setTimeout(() => window.scrollTo(0, 0), 0);
      return () => clearTimeout(t);
    }
    sessionStorage.removeItem("scrollTo");
    const timer = setTimeout(() => {
      const el = document.querySelector(`#${target}`);
      if (!el) return;
      const s = (window as unknown as { __gsapSmoother?: Smoother }).__gsapSmoother;
      if (s?.scrollTo) s.scrollTo(el, true);
      else el.scrollIntoView({ behavior: "smooth" });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <PageMeta
        title="Haza - Sistemas digitales para tu negocio"
        description="Basics, La Carta, VidaClínica, CotizaPro, Selecto o Reserva+ — precio fijo, entrega en semanas. Sin sorpresas. CDMX, México."
      />
      <Section1 />
      <Section4 />
      <Section6 />
      <Section7 />
      <Section8 />
      <FloatingButtons />
    </>
  );
}
