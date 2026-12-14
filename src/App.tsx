import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { VisionPage } from "./pages/VisionPage";
import { LeadershipPage } from "./pages/LeadershipPage";
import { JourneyPage } from "./pages/JourneyPage";
import { AwardsPage } from "./pages/AwardsPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { SpotlightPage } from "./pages/SpotlightPage";
import { HumansPage } from "./pages/HumansPage";
import { CsrPage } from "./pages/CsrPage";
import { CareersPage } from "./pages/CareersPage";
import { ContactPage } from "./pages/ContactPage";
import { ThankYouPage } from "./pages/ThankYouPage";
import { MeraquiPage } from "./pages/MeraquiPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout isHomePage>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />
        <Route
          path="/vision"
          element={
            <Layout>
              <VisionPage />
            </Layout>
          }
        />
        <Route
          path="/leadership"
          element={
            <Layout>
              <LeadershipPage />
            </Layout>
          }
        />
        <Route
          path="/journey"
          element={
            <Layout>
              <JourneyPage />
            </Layout>
          }
        />
        <Route
          path="/awards"
          element={
            <Layout>
              <AwardsPage />
            </Layout>
          }
        />
        <Route
          path="/projects"
          element={
            <Layout>
              <ProjectsPage initialFilter="all" />
            </Layout>
          }
        />
        <Route
          path="/projects/featured"
          element={
            <Layout>
              <ProjectsPage initialFilter="featured" />
            </Layout>
          }
        />
        <Route
          path="/projects/residential"
          element={
            <Layout>
              <ProjectsPage initialFilter="residential" />
            </Layout>
          }
        />
        <Route
          path="/projects/industrial"
          element={
            <Layout>
              <ProjectsPage initialFilter="industrial" />
            </Layout>
          }
        />
        <Route
          path="/projects/:projectId"
          element={
            <Layout>
              <ProjectDetailPage />
            </Layout>
          }
        />
        <Route
          path="/spotlight"
          element={
            <Layout>
              <SpotlightPage />
            </Layout>
          }
        />
        <Route
          path="/culture/humans"
          element={
            <Layout>
              <HumansPage />
            </Layout>
          }
        />
        <Route
          path="/culture/csr"
          element={
            <Layout>
              <CsrPage />
            </Layout>
          }
        />
        <Route
          path="/careers"
          element={
            <Layout>
              <CareersPage />
            </Layout>
          }
        />
        <Route
          path="/contact"
          element={
            <Layout>
              <ContactPage />
            </Layout>
          }
        />
        <Route
          path="/thankyou"
          element={
            <Layout>
              <ThankYouPage />
            </Layout>
          }
        />
        <Route path="/meraqui" element={<MeraquiPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
