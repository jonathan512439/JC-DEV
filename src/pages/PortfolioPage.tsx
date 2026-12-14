import { Hero } from "../components/sections/Hero";
import { ProfileStack } from "../components/sections/ProfileStack";
import { ProfileProjects } from "../components/sections/ProfileProjects";
import { WorkMethod } from "../components/sections/WorkMethod";
import { Contact } from "../components/sections/Contact";
import { Problems } from "../components/sections/Problems";
import { Services } from "../components/sections/Services";
import { Process } from "../components/sections/Process";
import { ContactCTA } from "../components/sections/ContactCTA";
import { usePageMeta } from "../hooks/usePageMeta";

export function PortfolioPage() {
  usePageMeta({
    title: "Jhonatan Charca · JC-DEV",
    description:
      "Portafolio profesional de Jhonatan Charca, desarrollador full stack desde Oruro, Bolivia.",
  });
  return (
    <>
      <Hero />
      <Problems />
      <ProfileStack />
      <ProfileProjects />
      <WorkMethod />
      <Process />
      <Services />
      <ContactCTA />
      <Contact />
    </>
  );
}
