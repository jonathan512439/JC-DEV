import { BrowserRouter, Route, Routes } from "react-router";
import { PageShell } from "../components/layout/PageShell";
import { PortfolioPage } from "../pages/PortfolioPage";
import { ProfessionalProfilePage } from "../pages/ProfessionalProfilePage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { SolutionsPage } from "../pages/SolutionsPage";
import { ProjectCaseStudyPage } from "../pages/ProjectCaseStudyPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/perfil" element={<ProfessionalProfilePage />} />
          <Route path="/soluciones" element={<SolutionsPage />} />
          <Route path="/proyectos/:slug" element={<ProjectCaseStudyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
