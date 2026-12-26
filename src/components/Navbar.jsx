import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  ShieldCheck,
  PhoneCall,
  Menu,
  X,
  LogOut,
  AlertTriangle,
} from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/awareness', label: 'Safety Awareness' },
  { to: '/emergency', label: 'Emergency Help' },
  { to: '/helplines', label: 'Helplines' },
  { to: '/self-protection', label: 'Self Protection' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleQuickExit = () => {
    window.location.replace('https://www.wikipedia.org/');
  };

  return (
    <>
      <div className="top-alert-strip">
        <div className="container top-alert-strip__inner">
          <span className="top-alert-strip__text">
            <AlertTriangle size={14} />
            <strong>Immediate Danger?</strong> Call National Emergency{' '}
            <a href="tel:112">112</a> or Women Helpline <a href="tel:181">181</a> (24/7 Free)
          </span>
          <button
            type="button"
            className="quick-exit-btn"
            onClick={handleQuickExit}
            title="Leaves this site immediately for privacy"
          >
            <LogOut size={13} />
            Quick Exit
          </button>
        </div>
      </div>

      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label="Women Safety Awareness 2026 Home">
            <span className="navbar__logo">
              <ShieldCheck size={22} strokeWidth={2.2} />
            </span>
            <span className="navbar__brand-text">
              <span className="navbar__title">Women Safety</span>
              <span className="navbar__subtitle">Awareness 2026</span>
            </span>
          </Link>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar__actions">
            <Link to="/emergency" className="btn btn--emergency btn--sm navbar__sos-btn">
              <PhoneCall size={15} />
              <span>SOS 112</span>
            </Link>

            <button
              type="button"
              className="navbar__toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="navbar__drawer">
            <nav className="container navbar__drawer-links" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `navbar__drawer-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="navbar__drawer-actions">
                <a href="tel:112" className="btn btn--emergency">
                  <PhoneCall size={16} />
                  Call 112 Now
                </a>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleQuickExit}
                >
                  <LogOut size={16} />
                  Quick Exit Site
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
