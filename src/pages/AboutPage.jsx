import { Link } from 'react-router-dom';
import {
  Target,
  Scale,
  Shield,
  Sparkles,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Users,
  Globe2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { MYTHS_VS_FACTS } from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './AboutPage.css';

const CORE_VALUES = [
  {
    icon: Shield,
    tone: 'primary',
    title: 'Prevention Through Education',
    text: 'Clear, stigma-free awareness helps recognize early warning signs—on streets, in transit, at workplaces, and online.',
  },
  {
    icon: Scale,
    tone: 'teal',
    title: 'Legal Rights Literacy',
    text: 'Knowing Zero FIR rights, cyber complaint portals, and workplace ICC laws turns hesitation into confident action.',
  },
  {
    icon: Users,
    tone: 'accent',
    title: 'Shared Community Responsibility',
    text: 'Women’s safety is not solely an individual burden—safe public design, responsive institutions, and active bystanders matter equally.',
  },
  {
    icon: Globe2,
    tone: 'amber',
    title: '2026 Digital & Hybrid Readiness',
    text: 'Modern awareness must address AI deepfakes, tracker abuse, doxxing, and location privacy alongside physical safety.',
  },
];

const LEGAL_RIGHTS = [
  {
    title: 'Right to Zero FIR',
    detail:
      'Any police station must register an FIR for a cognizable offence regardless of where the incident happened, then transfer it to the relevant jurisdiction.',
  },
  {
    title: 'Right to Privacy & Female Officer',
    detail:
      'Statements in sensitive cases should be recorded in privacy by or in the presence of a female police officer, without public exposure.',
  },
  {
    title: 'Right to Free Legal Aid (NALSA)',
    detail:
      'Every woman is entitled to free legal representation and counsel regardless of income through Legal Services Authorities (Helpline 15100).',
  },
  {
    title: 'Workplace Protection (POSH Act)',
    detail:
      'Organizations with 10 or more staff must maintain an Internal Complaints Committee (ICC) to investigate workplace sexual harassment confidentially.',
  },
  {
    title: 'Right Against Arrest After Sunset',
    detail:
      'Except in extraordinary circumstances with prior magistrate permission, women cannot be arrested between sunset and sunrise.',
  },
  {
    title: 'Rapid Cyber Takedown Rights',
    detail:
      'Non-consensual imagery, AI-morphed content, and online stalking can be escalated immediately via 1930 and cybercrime.gov.in.',
  },
];

export default function AboutPage() {
  useScrollReveal('about');

  return (
    <div className="about-page">
      <PageHeader
        eyebrow="About Women Safety 2026"
        currentLabel="About Women Safety"
        title="Building Safer Cities, Campuses & Digital Spaces"
        subtitle="Women Safety Awareness 2026 exists to bridge the gap between emergency resources, legal rights, and everyday confidence."
      />

      {/* Mission & Vision */}
      <section className="section">
        <div className="container about-mission-grid">
          <div className="about-mission-copy reveal">
            <span className="eyebrow">Our 2026 Mission</span>
            <h2>Safety Should Never Restrict Freedom</h2>
            <p>
              True safety is not about staying indoors or shrinking daily ambitions. It is about ensuring every
              woman has the information, community backing, legal knowledge, and instant emergency connections
              to study, work, commute, and travel on her own terms.
            </p>
            <p>
              In 2026, safety challenges span both physical environments and fast-evolving digital spaces. This
              platform brings verified response numbers, practical prevention habits, and self-protection
              principles together in one calm, accessible place.
            </p>
            <div className="about-mission-actions">
              <Link to="/awareness" className="btn btn--primary">
                Explore Safety Awareness
                <ArrowRight size={16} />
              </Link>
              <Link to="/helplines" className="btn btn--secondary">
                Browse Helpline Directory
              </Link>
            </div>
          </div>

          <div className="about-vision-card reveal">
            <div className="icon-box icon-box--accent">
              <Target size={26} />
            </div>
            <h3>Vision for 2026 &amp; Beyond</h3>
            <ul className="about-vision-list">
              <li>
                <CheckCircle2 size={18} />
                <span>Every citizen knows <strong>112</strong>, <strong>181</strong>, and <strong>1930</strong> by heart.</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Digital literacy protects women from AI impersonation, stalking, and coercion.</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Workplaces and campuses enforce visible, trusted reporting channels.</span>
              </li>
              <li>
                <CheckCircle2 size={18} />
                <span>Bystanders step up safely using structured intervention techniques.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow eyebrow--teal">Four Pillars</span>
            <h2>How This Initiative Approaches Safety</h2>
            <p>
              Sustainable safety blends proactive awareness, strong institutions, and accessible tools.
            </p>
          </div>

          <div className="grid grid-2">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="card card--interactive reveal">
                  <div className={`icon-box icon-box--${val.tone}`}>
                    <Icon size={24} />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Myths vs Facts */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Changing the Narrative</span>
            <h2>Common Safety Myths vs. Verified Reality</h2>
            <p>
              Outdated assumptions create hesitation when clarity matters most. Here is what every woman and
              ally should know.
            </p>
          </div>

          <div className="grid grid-2">
            {MYTHS_VS_FACTS.map((item, idx) => (
              <div key={idx} className="card myth-card reveal">
                <div className="myth-card__block myth-card__block--myth">
                  <span className="myth-label">
                    <XCircle size={15} />
                    Myth
                  </span>
                  <p>{item.myth}</p>
                </div>
                <div className="myth-card__block myth-card__block--fact">
                  <span className="fact-label">
                    <CheckCircle2 size={15} />
                    Verified Fact
                  </span>
                  <p>{item.fact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Know Your Legal Rights */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow eyebrow--glass">
              <Sparkles size={14} />
              Legal Empowerment
            </span>
            <h2>Essential Legal Rights Every Woman Should Know</h2>
            <p>
              Understanding statutory safeguards strengthens confidence when interacting with authorities or
              workplace committees.
            </p>
          </div>

          <div className="grid grid-3">
            {LEGAL_RIGHTS.map((right) => (
              <div key={right.title} className="card--glass-dark reveal">
                <h3>{right.title}</h3>
                <p>{right.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
