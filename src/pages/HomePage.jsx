import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  PhoneCall,
  Compass,
  Lock,
  BookOpen,
  Users,
  Sparkles,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Siren,
  Eye,
  HeartHandshake,
} from 'lucide-react';
import { HELPLINES } from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HomePage.css';

const DAILY_TIPS = [
  {
    tag: 'Transit Readiness',
    title: 'Verify Before You Board',
    tip: 'Match the vehicle license plate and driver face before stepping in, share your live trip link, and sit behind the driver.',
  },
  {
    tag: 'Digital Defense 2026',
    title: 'Lock Down Location Metadata',
    tip: 'Turn off automatic location tagging in your camera app and audit Bluetooth/tracker sharing alerts in phone settings.',
  },
  {
    tag: 'Situational Power',
    title: 'Use Direct, Loud Boundaries',
    tip: 'If someone crowds your space, step back firmly and speak loudly: "Keep your distance!" Bystanders respond to clear verbal cues.',
  },
  {
    tag: 'Legal Empowerment',
    title: 'Zero FIR Is Your Right',
    tip: 'You can file a Zero FIR at any police station regardless of jurisdiction, and request a female officer during statement recording.',
  },
];

const ECOSYSTEM_CARDS = [
  {
    to: '/about',
    icon: BookOpen,
    tone: 'primary',
    title: 'About Women Safety',
    desc: 'Understand our 2026 mission, statutory protections, and truth-backed awareness against common safety myths.',
  },
  {
    to: '/awareness',
    icon: Eye,
    tone: 'teal',
    title: 'Safety Awareness',
    desc: 'Commute habits, AI & digital privacy defenses, solo travel checklists, and interactive readiness scoring.',
  },
  {
    to: '/emergency',
    icon: Siren,
    tone: 'emergency',
    title: 'Emergency Help',
    desc: 'Instant 112 response guide, live GPS coordinate copier, audible safety siren, and step-by-step crisis protocols.',
  },
  {
    to: '/helplines',
    icon: PhoneCall,
    tone: 'accent',
    title: 'Important Helplines',
    desc: 'Searchable 24/7 directory of Women Support, Cyber Crime (1930), Legal Aid (15100), Transit, and Trauma lines.',
  },
  {
    to: '/self-protection',
    icon: ShieldCheck,
    tone: 'primary',
    title: 'Self Protection',
    desc: 'Situational Color Codes, assertive verbal boundaries, breakaway escape principles, and everyday safety tools.',
  },
  {
    to: '/contact',
    icon: HeartHandshake,
    tone: 'teal',
    title: 'Community & Contact',
    desc: 'Request campus or workplace safety workshops, partner with advocates, or connect with local support hubs.',
  },
];

export default function HomePage() {
  useScrollReveal('home');
  const [tipIndex, setTipIndex] = useState(0);
  const priorityHelplines = HELPLINES.filter((h) => h.priority);
  const activeTip = DAILY_TIPS[tipIndex];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
        <div className="container hero__grid">
          <div className="hero__content animate-in">
            <span className="eyebrow eyebrow--glass">
              <Sparkles size={14} />
              Women Safety Awareness 2026
            </span>
            <h1>
              Knowledge, Readiness &amp; <span>Fearless Independence</span>
            </h1>
            <p className="hero__lead">
              A modern safety companion uniting 24/7 emergency helplines, digital &amp; physical awareness,
              legal rights, and practical self-protection strategies for every woman, every day.
            </p>

            <div className="hero__cta-row">
              <Link to="/emergency" className="btn btn--emergency">
                <PhoneCall size={18} />
                Emergency Help &amp; SOS
              </Link>
              <Link to="/awareness" className="btn btn--ghost-light">
                Explore Safety Guide
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="hero__trust-row">
              <span><CheckCircle2 size={15} /> 24/7 Verified Helplines</span>
              <span><CheckCircle2 size={15} /> Digital &amp; AI Safety 2026</span>
              <span><CheckCircle2 size={15} /> Free Legal Literacy</span>
            </div>
          </div>

          <div className="hero__visual animate-in">
            <div className="hero-shield-card">
              <div className="hero-shield-card__top">
                <div className="hero-shield-badge">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <span className="hero-shield-card__kicker">Rapid Safety Hub</span>
                  <h3>One-Tap Crisis Readiness</h3>
                </div>
              </div>

              <div className="hero-shield-card__numbers">
                <a href="tel:112" className="hero-dial-tile hero-dial-tile--red">
                  <span>National Emergency</span>
                  <strong>112</strong>
                </a>
                <a href="tel:181" className="hero-dial-tile">
                  <span>Women Helpline</span>
                  <strong>181</strong>
                </a>
                <a href="tel:1091" className="hero-dial-tile">
                  <span>Women Police</span>
                  <strong>1091</strong>
                </a>
                <a href="tel:1930" className="hero-dial-tile">
                  <span>Cyber Crime</span>
                  <strong>1930</strong>
                </a>
              </div>

              <div className="hero-tip-box">
                <div className="hero-tip-box__head">
                  <span className="badge badge--accent">{activeTip.tag}</span>
                  <button
                    type="button"
                    className="hero-tip-next"
                    onClick={() => setTipIndex((i) => (i + 1) % DAILY_TIPS.length)}
                  >
                    Next Tip →
                  </button>
                </div>
                <h4>{activeTip.title}</h4>
                <p>{activeTip.tip}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="metrics-strip">
        <div className="container metrics-strip__grid">
          <div className="metric-item reveal">
            <strong>24 / 7</strong>
            <span>Toll-Free National &amp; Women Support Lines</span>
          </div>
          <div className="metric-item reveal">
            <strong>112</strong>
            <span>Unified Police, Medical &amp; Fire Dispatch</span>
          </div>
          <div className="metric-item reveal">
            <strong>Zero FIR</strong>
            <span>Right to Report at Any Police Station</span>
          </div>
          <div className="metric-item reveal">
            <strong>100%</strong>
            <span>Free Legal Aid via NALSA Helpline 15100</span>
          </div>
        </div>
      </section>

      {/* Safety Ecosystem Overview */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow">Complete Safety Platform</span>
            <h2>Everything You Need in One Accessible Hub</h2>
            <p>
              Navigate verified helplines, practical daily safety frameworks, legal protections, and
              actionable emergency tools built for real-world clarity.
            </p>
          </div>

          <div className="grid grid-3">
            {ECOSYSTEM_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.to} to={item.to} className="card card--interactive ecosystem-card reveal">
                  <div className={`icon-box icon-box--${item.tone}`}>
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="ecosystem-card__link">
                    Open Section <ArrowRight size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Helplines */}
      <section className="section section--tinted">
        <div className="container">
          <div className="home-split-head reveal">
            <div>
              <span className="eyebrow eyebrow--emergency">Immediate Contacts</span>
              <h2>Priority Helplines to Save Today</h2>
              <p>
                Store these numbers in your speed dial. All four services operate round the clock and connect
                you directly to trained responders.
              </p>
            </div>
            <Link to="/helplines" className="btn btn--secondary">
              View All 12 Helplines
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-4">
            {priorityHelplines.map((line) => (
              <div key={line.id} className="card card--interactive helpline-mini-card reveal">
                <span className="badge badge--emergency">{line.availability}</span>
                <div className="helpline-mini-card__num">{line.number}</div>
                <h3>{line.title}</h3>
                <p>{line.description}</p>
                <a href={`tel:${line.number}`} className="btn btn--primary btn--sm helpline-mini-card__btn">
                  <PhoneCall size={14} />
                  Call {line.number}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Core 2026 Priorities */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow eyebrow--glass">2026 Focus Areas</span>
            <h2>Safety Evolves—So Should Awareness</h2>
            <p>
              Beyond physical vigilance, safety in 2026 spans digital privacy, AI deepfake resilience, and
              collective community accountability.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="card--glass-dark reveal">
              <div className="icon-box icon-box--teal">
                <Lock size={24} />
              </div>
              <h3>Digital &amp; AI Privacy</h3>
              <p>
                Prevent cyberstalking, tracker misuse, and non-consensual AI manipulation with proactive device
                hardening and swift 1930 reporting.
              </p>
            </div>

            <div className="card--glass-dark reveal">
              <div className="icon-box icon-box--accent">
                <Compass size={24} />
              </div>
              <h3>Preparedness Over Fear</h3>
              <p>
                Situational awareness (Condition Yellow) and pre-planned safe havens empower confident mobility
                for work, education, and solo travel.
              </p>
            </div>

            <div className="card--glass-dark reveal">
              <div className="icon-box icon-box--amber">
                <Users size={24} />
              </div>
              <h3>Active Bystander Culture</h3>
              <p>
                Using the 5Ds—Direct, Distract, Delegate, Document, Delay—communities turn witnesses into safe,
                effective allies.
              </p>
            </div>
          </div>

          <div className="home-cta-strip reveal">
            <div className="home-cta-strip__copy">
              <AlertCircle size={22} />
              <div>
                <h4>Take the 2-Minute Daily Safety Readiness Check</h4>
                <p>Review your phone SOS shortcuts, ICE contacts, and commute habits right now.</p>
              </div>
            </div>
            <div className="home-cta-strip__btns">
              <Link to="/awareness" className="btn btn--teal">
                Open Safety Checklist
              </Link>
              <Link to="/self-protection" className="btn btn--ghost-light">
                Self Protection Guide
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
