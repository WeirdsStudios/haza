import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-4/Section1";
import Section2 from "@/shared/sections/index-4/Section2";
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
        title="Haza — Sitio web para tu negocio desde $5,900 MXN"
        description="Basics, La Carta, VidaClínica, CotizaPro, Selecto o Reserva+ — precio fijo, entrega en semanas. Sin sorpresas. CDMX, México."
      />
      <Section1 />
      <Section2 />
      <Section4 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <FloatingButtons />
    </>
  );
}
