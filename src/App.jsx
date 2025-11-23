import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import SEO from "./components/SEO/SEO";
import { useLanguage } from "./context/LanguageContext";
import { getSEOData, BASE_URL } from "./utils/seoData";
import { useLocation } from "react-router-dom";

function AppContent() {
  const location = useLocation();
  const { language } = useLanguage();
  const seoData = getSEOData(location.pathname, language);

  return (
    <>
      <SEO
        title={seoData.title}
        description={seoData.description}
        keywords={seoData.keywords}
        ogTitle={seoData.ogTitle}
        ogDescription={seoData.ogDescription}
        ogImage={`${BASE_URL}/hero_banner.webp`}
        canonicalUrl={`${BASE_URL}${location.pathname}`}
        structuredData={seoData.structuredData}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <AppContent />
      </Layout>
    </Router>
  );
}

export default App;
