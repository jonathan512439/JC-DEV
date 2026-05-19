import { Hero } from "../components/sections/Hero";
import { Problems } from "../components/sections/Problems";
import { Services } from "../components/sections/Services";
import { Process } from "../components/sections/Process";
import { ContactCTA } from "../components/sections/ContactCTA";
import { Contact } from "../components/sections/Contact";
import { usePageMeta } from "../hooks/usePageMeta";

export function PortfolioPage() {
  usePageMeta({
    title: "Soluciones web para negocios que quieren avanzar",
    description:
      "Desarrollo soluciones web, SaaS y automatizaciones para ayudar a negocios cotidianos a vender mejor, ordenar procesos y ahorrar tiempo.",
  });

  return (
    <>
      <Hero />
      <Problems />
      <Services />
      <Process />
      <ContactCTA />
      <Contact />
    </>
  );
}
