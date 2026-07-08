import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-4/Section1";
import CotizadorSection from "@/shared/sections/index-4/CotizadorSection";
import Section2 from "@/shared/sections/index-4/Section2";
import Section3 from "@/shared/sections/index-4/Section3";
import Section4 from "@/shared/sections/index-4/Section4";
import Section6 from "@/shared/sections/index-4/Section6";
import Section7 from "@/shared/sections/index-4/Section7";
import Section8 from "@/shared/sections/index-4/Section8";
import Section9 from "@/shared/sections/index-4/Section9";
import FloatingButtons from "@/shared/elements/FloatingButtons";

export default function Home4Page() {
  return (
    <>
      <PageMeta
        title="Haza Munguia — Sitio web para tu negocio desde $5,499 MXN"
        description="Diseño mobile-first, cotizador en línea y SEO básico incluidos. Entrega en 3 semanas. Sin sorpresas de precio. CDMX, México."
      />
      <Section1 />
      <CotizadorSection />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <FloatingButtons />
    </>
  );
}
