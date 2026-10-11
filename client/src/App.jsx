import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import HomePage from './Pages/Home/HomePage';
import Navbar from './components/Shared/Navbar';
import AboutUsPage from './Pages/AboutUs/AboutUsPage';
import ServicesPage from './Pages/Services/ServicesPage';
import ContactUsPage from './Pages/contact/ContactUsPage';
import Footer from './components/Shared/Footer';
import ProjectsPage from './Pages/Projectes/ProjectsPage';
import NotFound from "./components/Shared/NotFound";
import ConsultationForm from "./components/Contact/ConsultationForm";
import { LanguageProvider } from "./components/context/LanguageContext";
import { useLang } from "./components/context/useLang";
import ScrollTop from "./components/Shared/ScrollTop";
import SmoothScroll, { scrollToTop } from "./components/ui/smoothScroll";
import Preloader from "./components/ui/Preloader";
import Cursor from "./components/ui/Cursor";
import { IntroProvider } from "./components/ui/Intro";
import { prefetchApi } from "./components/ui/useApi";
import { EASE, EASE_QUART } from "./components/ui/motion";

// Admin screens are split into their own chunks so public visitors never download them.
const AdminPage = lazy(() => import('./Pages/Admin/AdminPage'));
const TechStackPage = lazy(() => import("./components/Admin/TechStackPage"));
const ContactUsMessages = lazy(() => import("./components/Admin/ContactUsMessages"));
const Projects = lazy(() => import("./components/Admin/Projects"));
const AdditionalServicesPage = lazy(() => import("./components/Admin/AdditionalServicesPage"));
const ServicePage = lazy(() => import("./components/Admin/ServicePage"));
const NewsletterPage = lazy(() => import("./components/Admin/NewsletterPage"));
const FinancialRecords = lazy(() => import("./components/Admin/FinancialRecords"));
const ConsultationMessages = lazy(() => import("./components/Admin/ConsultationMessages"));

const AdminFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-950 text-white">Loading...</div>
);

const admin = (Component) => (
  <Suspense fallback={<AdminFallback />}>
    <Component />
  </Suspense>
);

const usePageLabel = () => {
  const { pathname } = useLocation();
  const { t } = useLang();
  const labels = {
    '/': t.navbar.home,
    '/about-us': t.navbar.aboutUs,
    '/services': t.navbar.services,
    '/projects': t.navbar.projects,
    '/contact-us': t.navbar.contactUs,
    '/consultation': t.common.eyebrows.consultation,
  };
  return labels[pathname.replace(/\/+$/, '') || '/'] ?? t.common.notFoundLabel;
};

const CurtainLabel = ({ label, motionProps }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-paper">
    <motion.span {...motionProps} className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-paper/50">
      SoftWebElevation
    </motion.span>
    <motion.span
      {...motionProps}
      className="font-serif text-[clamp(3rem,10vw,9rem)] italic leading-none tracking-[-0.03em] text-lime"
    >
      {label}
    </motion.span>
  </div>
);

// One ink panel wipes up over the old page; another lifts off the new one. Both show the destination's name.
function Curtain() {
  const label = usePageLabel();
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] bg-ink"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        exit={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 0.7, ease: EASE_QUART }}
      >
        <CurtainLabel
          label={label}
          motionProps={{
            initial: { opacity: 0, y: 40 },
            animate: { opacity: 0, y: 40 },
            exit: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2, ease: EASE },
          }}
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80] bg-ink"
        initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        transition={{ duration: 0.8, delay: 0.3, ease: EASE_QUART }}
      >
        <CurtainLabel
          label={label}
          motionProps={{
            initial: { opacity: 1, y: 0 },
            animate: { opacity: 0, y: -40 },
            transition: { duration: 0.5, delay: 0.2, ease: EASE },
          }}
        />
      </motion.div>
    </>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" style={{ scaleX }} />;
}

// Layout for public routes: navbar, animated page transitions and footer.
function MainLayout() {
  const location = useLocation();
  const outlet = useOutlet();

  // Start waking the API immediately; its free-tier host can take ~30s to respond.
  useEffect(() => {
    prefetchApi(['projects', 'services', 'additionalservices', 'techstack']);
  }, []);

  return (
    <IntroProvider>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => scrollToTop(true)}>
        <motion.div key={location.pathname}>
          <Curtain />
          <main>{outlet}</main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </IntroProvider>
  );
}

function App() {
  return (
    <Router>
      <LanguageProvider>
        <MotionConfig reducedMotion="user">
          <ScrollTop />
          <Routes>
            {/* Public routes with Navbar and Footer */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="about-us" element={<AboutUsPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="contact-us" element={<ContactUsPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="consultation" element={<ConsultationForm />} />
              <Route path="*" element={<NotFound />} />
            </Route>
            {/* Admin Routes without Navbar and Footer */}
            <Route path="/dashboard" element={admin(AdminPage)}>
              <Route path="techstack" element={admin(TechStackPage)} />
              <Route path="contact-messages" element={admin(ContactUsMessages)} />
              <Route path="projects" element={admin(Projects)} />
              <Route path="services" element={admin(ServicePage)} />
              <Route path="additional-services" element={admin(AdditionalServicesPage)} />
              <Route path="newsletter" element={admin(NewsletterPage)} />
              <Route path="financial-records" element={admin(FinancialRecords)} />
              <Route path="consultation" element={admin(ConsultationMessages)} />
            </Route>
          </Routes>
        </MotionConfig>
      </LanguageProvider>
    </Router>
  );
}

export default App;
