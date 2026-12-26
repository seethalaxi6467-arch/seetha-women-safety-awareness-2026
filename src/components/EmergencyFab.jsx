import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PhoneCall, X, ShieldAlert, ArrowRight } from 'lucide-react';
import './EmergencyFab.css';

export default function EmergencyFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sos-fab-wrap">
      {open && (
        <div className="sos-popover" role="dialog" aria-label="Quick Emergency Actions">
          <div className="sos-popover__head">
            <span className="sos-popover__title">
              <ShieldAlert size={17} />
              Quick SOS Panel
            </span>
            <button
              type="button"
              className="sos-popover__close"
              onClick={() => setOpen(false)}
              aria-label="Close SOS Panel"
            >
              <X size={16} />
            </button>
          </div>

          <div className="sos-popover__links">
            <a href="tel:112" className="sos-quick-item sos-quick-item--red">
              <span>National Emergency</span>
              <strong>112</strong>
            </a>
            <a href="tel:181" className="sos-quick-item">
              <span>Women Helpline</span>
              <strong>181</strong>
            </a>
            <a href="tel:1091" className="sos-quick-item">
              <span>Women Police</span>
              <strong>1091</strong>
            </a>
            <a href="tel:1930" className="sos-quick-item">
              <span>Cyber Crime</span>
              <strong>1930</strong>
            </a>
          </div>

          <Link
            to="/emergency"
            className="btn btn--primary btn--sm sos-popover__cta"
            onClick={() => setOpen(false)}
          >
            Open Live GPS &amp; Alarm Toolkit
            <ArrowRight size={15} />
          </Link>
        </div>
      )}

      <button
        type="button"
        className="sos-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle Quick Emergency SOS Panel"
        aria-expanded={open}
      >
        <PhoneCall size={20} />
        <span>SOS Help</span>
      </button>
    </div>
  );
}
