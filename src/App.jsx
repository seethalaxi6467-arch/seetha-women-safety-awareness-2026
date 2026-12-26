import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EmergencyFab from './components/EmergencyFab';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AwarenessPage from './pages/AwarenessPage';
import EmergencyPage from './pages/EmergencyPage';
import HelplinesPage from './pages/HelplinesPage';
import SelfProtectionPage from './pages/SelfProtectionPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/awareness" element={<AwarenessPage />} />
          <Route path="/emergency" element={<EmergencyPage />} />
          <Route path="/helplines" element={<HelplinesPage />} />
          <Route path="/self-protection" element={<SelfProtectionPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <EmergencyFab />
    </div>
  );
}
