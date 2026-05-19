import { ProfileHero } from "../components/sections/ProfileHero";
import { ProfileStack } from "../components/sections/ProfileStack";
import { WorkMethod } from "../components/sections/WorkMethod";
import { ProfileProjects } from "../components/sections/ProfileProjects";
import { Contact } from "../components/sections/Contact";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProfessionalProfilePage() {
  usePageMeta({
    title: "Perfil profesional",
    description:
      "Desarrollador web enfocado en crear soluciones digitales útiles para negocios reales. React, TypeScript, Node.js, automatización y más.",
  });

  return (
    <>
      <ProfileHero />
      <ProfileStack />
      <ProfileProjects />
      <WorkMethod />
      <Contact />
    </>
  );
}
