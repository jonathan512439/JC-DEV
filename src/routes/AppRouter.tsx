import { BrowserRouter, Route, Routes } from "react-router";
import { PageShell } from "../components/layout/PageShell";
import { PortfolioPage } from "../pages/PortfolioPage";
import { ProfessionalProfilePage } from "../pages/ProfessionalProfilePage";
import { NotFoundPage } from "../pages/NotFoundPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <PageShell>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/perfil" element={<ProfessionalProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageShell>
    </BrowserRouter>
  );
}
