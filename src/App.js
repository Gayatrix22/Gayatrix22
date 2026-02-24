import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/ScrollToTop.jsx";  

import HomePage from "./services/homepage.jsx";
import AboutPage from "./services/aboutpage.jsx";
import ServicePage from "./services/servicepage.jsx";
import PricingPage from "./services/pricingpage.jsx";
import BlogDashboard from "./services/Blogpage.jsx";
import ContactPage from "./services/contactpage.jsx";


function App() {
  return (
    <Router>
      <ScrollToTop />

      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/blog" element={<BlogDashboard />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
