import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import HomePage from './Pages/Home/HomePage';
import Navbar from './components/Shared/Navbar';
import AboutUsPage from './Pages/AboutUs/AboutUsPage';
import ServicesPage from './Pages/Services/ServicesPage';
import ContactUsPage from './Pages/contact/ContactUsPage';
import Footer from './components/Shared/Footer';
import ProjectsPage from './Pages/Projectes/ProjectsPage';
import AdminPage from './Pages/Admin/AdminPage';
import TechStackPage from "./components/Admin/TechStackPage";
import ContactUsMessages from "./components/Admin/ContactUsMessages";
import Projects from "./components/Admin/Projects";
import AdditionalServicesPage from "./components/Admin/AdditionalServicesPage";
import ServicePage from "./components/Admin/ServicePage";
import NewsletterPage from "./components/Admin/NewsletterPage";
import FinancialRecords from "./components/Admin/FinancialRecords";
import NotFound from "./components/Shared/NotFound";
import Chatbot from "./components/ChatBot/ChatBot";
import ConsultationForm from "./components/Contact/ConsultationForm";
import ConsultationMessages from "./components/Admin/ConsultationMessages";
import { LanguageProvider } from "./components/context/LanguageContext";
import ScrollTop from "./components/Shared/ScrollTop";
// Layout for normal routes with Navbar and Footer
function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />

    </>
  );
}

function App() {
  return (
    <Router>
      <LanguageProvider>
        <ScrollTop />
      <Routes>
        {/* Normal Routes with Navbar and Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="about-us" element={<AboutUsPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="contact-us" element={<ContactUsPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="consultation" element={<ConsultationForm />} />
        </Route>
        {/* Admin Routes without Navbar and Footer */}
        <Route path="/dashboard" element={<AdminPage />}>
          <Route path="techstack" element={<TechStackPage />} />
          <Route path="contact-messages" element={<ContactUsMessages />} />
          <Route path="projects" element={<Projects />} />
          <Route path="services" element={<ServicePage />} />
          <Route path="additional-services" element={<AdditionalServicesPage />} />
          <Route path="newsletter" element={<NewsletterPage />} />
          <Route path="financial-records" element={<FinancialRecords /> } />
          <Route path="consultation" element={<ConsultationMessages />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      </LanguageProvider>
    </Router>
  );
}

export default App;