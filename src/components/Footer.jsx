import { Link } from 'react-router-dom';
import { ShieldCheck, PhoneCall, HeartHandshake, ArrowUpRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__sos-banner">
          <div>
            <span className="eyebrow eyebrow--glass">24/7 Rapid Response</span>
            <h3>Need immediate help or safe crisis intervention?</h3>
            <p>
              Don’t hesitate—dial emergency services right away or access our live GPS &amp; alert toolkit.
            </p>
          </div>
          <div className="footer__sos-actions">
            <a href="tel:112" className="btn btn--emergency">
              <PhoneCall size={17} />
              Dial 112 (Emergency)
            </a>
            <a href="tel:181" className="btn btn--ghost-light">
              <HeartHandshake size={17} />
              Dial 181 (Women Helpline)
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand">
              <span className="footer__logo">
                <ShieldCheck size={22} />
              </span>
              <span>
                <strong>Women Safety Awareness 2026</strong>
                <small>Empower • Protect • Thrive</small>
              </span>
            </Link>
            <p className="footer__desc">
              A public awareness initiative dedicated to equipping women and communities with verified helplines,
              digital &amp; physical safety strategies, legal literacy, and practical self-protection readiness.
            </p>
          </div>

          <div>
            <h4>Explore Pages</h4>
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Women Safety</Link></li>
              <li><Link to="/awareness">Safety Awareness</Link></li>
              <li><Link to="/self-protection">Self Protection Awareness</Link></li>
            </ul>
          </div>

          <div>
            <h4>Urgent Resources</h4>
            <ul className="footer__list">
              <li><Link to="/emergency">Emergency Help Center</Link></li>
              <li><Link to="/helplines">Important Helpline Numbers</Link></li>
              <li><Link to="/contact">Contact &amp; Workshops</Link></li>
              <li>
                <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">
                  Cyber Crime Portal <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Key Helplines (India)</h4>
            <ul className="footer__helplines">
              <li><span>National Emergency</span><a href="tel:112">112</a></li>
              <li><span>Women Helpline</span><a href="tel:181">181</a></li>
              <li><span>Women Police</span><a href="tel:1091">1091</a></li>
              <li><span>Cyber Crime</span><a href="tel:1930">1930</a></li>
              <li><span>Free Legal Aid</span><a href="tel:15100">15100</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © 2026 Women Safety Awareness Initiative. Educational &amp; informational resource—always call local
            emergency authorities (112 / 911 / 999) in an active crisis.
          </p>
        </div>
      </div>
    </footer>
  );
}
