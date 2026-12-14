import { ProfileHero } from "../components/sections/ProfileHero";
import { ProfileStack } from "../components/sections/ProfileStack";
import { WorkMethod } from "../components/sections/WorkMethod";
import { ProfileProjects } from "../components/sections/ProfileProjects";
import { Contact } from "../components/sections/Contact";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProfessionalProfilePage() {
  usePageMeta({
    title: "Jhonatan Charca · JC-DEV",
    description:
      "Portafolio profesional de Jhonatan Charca, desarrollador full stack desde Oruro, Bolivia.",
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
