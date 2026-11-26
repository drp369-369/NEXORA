import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Solutions } from './pages/Solutions';
import { Insights } from './pages/Insights';
import { Contact } from './pages/Contact';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'NEXORA AI — Intelligence That Moves Business Forward',
    description:
      'Empowering businesses with intelligent AI solutions, advanced analytics, and automation.',
  },
  '/about': {
    title: 'About Us | NEXORA AI',
    description:
      'Learn about NEXORA AI’s mission, vision, core values, and leadership team.',
  },
  '/services': {
    title: 'Services | NEXORA AI',
    description:
      'Explore AI & Machine Learning, Business Automation, Data Analytics, Custom Software, Chatbots, and Cloud Solutions.',
  },
  '/solutions': {
    title: 'Solutions | NEXORA AI',
    description:
      'Discover Nexora Flow, Nexora Insights, and Nexora Assist conceptual AI platforms.',
  },
  '/insights': {
    title: 'Insights | NEXORA AI',
    description:
      'Read educational articles on AI, automation, machine learning, and scalable software.',
  },
  '/contact': {
    title: 'Contact | NEXORA AI',
    description:
      'Get in touch with NEXORA AI to discuss AI, automation, and software solutions.',
  },
};

const ScrollAndMetaManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollAndMetaManager />
      <div className="flex min-h-screen flex-col bg-[#080B18] text-white">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}

export default App;
