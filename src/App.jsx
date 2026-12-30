import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Volunteer from './pages/Volunteer';

const ROUTE_NAMES = new Set(['about', 'projects', 'volunteer']);

function getRouterBase() {
  if (typeof window === 'undefined') return '/';
  const [firstSegment] = window.location.pathname.split('/').filter(Boolean);
  return firstSegment && !ROUTE_NAMES.has(firstSegment) ? `/${firstSegment}` : '/';
}

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);
  return null;
}

function PortfolioLayout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main className="container page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={getRouterBase()}>
        <PortfolioLayout />
      </BrowserRouter>
    </ThemeProvider>
  );
}
