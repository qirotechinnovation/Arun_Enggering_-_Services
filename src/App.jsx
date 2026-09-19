import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useSmoothScroll, getLenis } from './utils/smoothScroll';

// Global Header & Footer
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActionButtons from './components/shared/FloatingActionButtons';

// Pages Lazy Loaded
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Services = React.lazy(() => import('./pages/Services'));
const ServiceDetail = React.lazy(() => import('./pages/ServiceDetail'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Contact = React.lazy(() => import('./pages/Contact'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

// Meta definitions for SEO
const META_TAGS = {
  "/": {
    title: "Arun Engineers & Services — Eicher DG Dealer Hubli | Silent Gensets Karnataka",
    description: "Authorized Eicher engine service dealer in Hubli since 2008. DG sales, rental, AMC, servicing in 14 Karnataka districts. ISO 9001:2008. Call 24x7."
  },
  "/about": {
    title: "About Us — Arun Engineers & Services",
    description: "Learn about Arun Engineers & Services (AES), founded in 2008 by Captain Arun Chimmalagi (Retd., Ex-Indian Army). Authorized Service Dealer of EICHER ENGINES."
  },
  "/products": {
    title: "Silent Gensets 5-125 kVA & Industrial Engines | Pinnacle, Eicher, TMTL",
    description: "Buy silent gensets powered by Eicher & TMTL engines. Agro engines 22-46 HP. Genuine spare parts. Best DG prices in Karnataka."
  },
  "/services": {
    title: "DG Rental, AMC, Servicing & Alternator Repair in Karnataka",
    description: "24x7 DG rental, annual maintenance contract, genset servicing, alternator repairs across 14 districts of Karnataka. Call now."
  },
  "/contact": {
    title: "Contact Arun Engineers Hubli — DG Sales & Service 24x7",
    description: "Call +91-99015 73323 for DG sales, rental, AMC & emergency service in Hubli and 14 districts of Karnataka."
  }
};

// Scroll to top and Update SEO Metadata on route change
const RouteChangeManager = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    const lenis = getLenis();
    if (hash) {
      const id = hash.substring(1);
      // Wait longer for page transition + GSAP animations to settle
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const navbarHeight = 88; // fixed header height
          const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
          if (lenis) {
            lenis.scrollTo(top);
          } else {
            window.scrollTo({ top, behavior: 'smooth' });
          }
        }
      }, 700);
      return () => clearTimeout(timer);
    } else {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    // Dynamic title computation: e.g., "/about" -> "About | Arun Engineers & Services"
    let pageName = "";
    if (pathname !== "/") {
      const parts = pathname.split("/").filter(Boolean);
      if (parts[0]) {
        pageName = parts.map(part => {
          return part.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
        }).join(" - ");
      }
    }

    const docTitle = pageName ? `${pageName} | Arun Engineers & Services` : "Arun Engineers & Services";
    document.title = docTitle;

    // Update meta description
    const tags = META_TAGS[pathname] || {
      description: "Authorized Service Dealer of EICHER ENGINES across 14 districts of Karnataka."
    };
    
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', tags.description || "Authorized Service Dealer of EICHER ENGINES across 14 districts of Karnataka.");
  }, [pathname, hash]);

  return null;
};

const ProductsPage = React.lazy(() => import('./pages/Products'));
const ProductDetail = React.lazy(() => import('./pages/ProductDetail'));

// Layout component to support page-by-page AnimatePresence
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <React.Suspense fallback={
        <div className="flex items-center justify-center min-h-[70vh] w-full bg-white">
          <div className="w-10 h-10 border-4 border-slate-100 border-t-[#E31E24] rounded-full animate-spin" />
        </div>
      }>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </React.Suspense>
    </AnimatePresence>
  );
};

function App() {
  // Activate global smooth scroll via the shared Lenis singleton
  useSmoothScroll();

  return (
    <BrowserRouter>
      <RouteChangeManager />
      <div className="flex flex-col min-h-screen bg-[#F8FAFC] relative">
        <Header />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />

        {/* Global Floating Actions (WhatsApp + Auto-hiding Scroll-to-Top Arrow) */}
        <FloatingActionButtons />
      </div>
    </BrowserRouter>
  );
}

export default App;
