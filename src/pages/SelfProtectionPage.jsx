import { useState } from 'react';
import {
  Shield,
  Eye,
  Volume2,
  Smartphone,
  Flashlight,
  Zap,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  SELF_PROTECTION_COLOR_CODES,
  SELF_PROTECTION_PRINCIPLES,
} from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './SelfProtectionPage.css';

const SAFETY_TOOLS = [
  {
    icon: Volume2,
    tone: 'accent',
    name: '120–130 dB Personal Alarm / Whistle',
    purpose: 'Pull-pin audible siren or pealess rescue whistle breaks isolation fast and draws immediate crowd attention.',
    tip: 'Clip externally on bag straps or keys—never bury at the bottom of a purse.',
  },
  {
    icon: Flashlight,
    tone: 'amber',
    name: 'High-Lumen Compact Flashlight',
    purpose: 'Temporarily disrupts night vision in dark parking lots and illuminates blind corners before you step in.',
    tip: 'Useful in areas where chemical sprays are restricted (airports, campuses, metro gates).',
  },
  {
    icon: Shield,
    tone: 'primary',
    name: 'Pepper Spray (Where Permitted)',
    purpose: 'Non-lethal deterrent creating a temporary respiratory/vision barrier so you can flee to safety.',
    tip: 'Check local transit rules, practice safety-cap thumb flip, and aim upwind across the eyes.',
  },
  {
    icon: Smartphone,
    tone: 'teal',
    name: 'Configured Phone SOS Shortcut',
    purpose: 'Rapidly triggers emergency calls and silent GPS/photo alerts to trusted ICE contacts from your pocket.',
    tip: 'Android & iOS: Enable 5-tap Power Button Emergency SOS and keep Medical ID / ICE visible.',
  },
];

const VERBAL_SCRIPTS = [
  {
    situation: 'Unwanted Physical Proximity',
    phrase: '"Stop! Step back right now. You are too close."',
    why: 'Loud, firm eye-contact removes ambiguity and signals to onlookers that this is not friendly banter.',
  },
  {
    situation: 'Someone Following You',
    phrase: '"Do not follow me! Security—this person is following me!"',
    why: 'Directing your voice toward nearby staff or pedestrians immediately recruits witnesses.',
  },
  {
    situation: 'Pressured into Isolating Spaces',
    phrase: '"No, I am staying right here in public. Wait outside."',
    why: 'Never accept a "helpful" ride or follow a stranger into a private office or back corridor.',
  },
];

export default function SelfProtectionPage() {
  useScrollReveal('self-protection');
  const [activeCode, setActiveCode] = useState('Yellow');

  const selectedLevel =
    SELF_PROTECTION_COLOR_CODES.find((c) => c.code === activeCode) ||
    SELF_PROTECTION_COLOR_CODES[1];

  return (
    <div className="self-protection-page">
      <PageHeader
        eyebrow="Empowerment & Preparedness"
        currentLabel="Self Protection Awareness"
        title="Self Protection Awareness & Situational Readiness"
        subtitle="Real self-protection starts long before physical contact—combining calm awareness, assertive boundaries, breakaway principles, and smart everyday tools."
      />

      {/* Interactive Awareness Color Code */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow eyebrow--teal">Mental Readiness</span>
            <h2>The Situational Awareness Color Scale</h2>
            <p>
              Adapted from personal safety training worldwide: select each level to understand how staying
              calmly observant prevents surprises without living in fear.
            </p>
          </div>

          <div className="color-code-tabs" role="tablist" aria-label="Awareness readiness states">
            {SELF_PROTECTION_COLOR_CODES.map((item) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={activeCode === item.code}
                className={`color-tab color-tab--${item.tone} ${
                  activeCode === item.code ? 'is-active' : ''
                }`}
                onClick={() => setActiveCode(item.code)}
              >
                <span className="color-dot" />
                <span>Condition {item.code}</span>
              </button>
            ))}
          </div>

          <div className={`card color-detail-panel color-detail-panel--${selectedLevel.tone} reveal`}>
            <div className="color-detail-panel__head">
              <div>
                <span className="badge badge--primary">Condition {selectedLevel.code}</span>
                <h3>{selectedLevel.level}</h3>
              </div>
              <Eye size={28} />
            </div>
            <p className="color-detail-panel__summary">{selectedLevel.summary}</p>
            <div className="color-detail-panel__action">
              <Zap size={18} />
              <span>
                <strong>Recommended Mindset:</strong> {selectedLevel.action}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Breakaway & Defense Principles */}
      <section className="section section--tinted">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Core Principles</span>
            <h2>Awareness, Boundaries &amp; Breakaway Escape</h2>
            <p>
              The single goal of physical self-protection is creating a brief opening to break free and run to
              a populated, well-lit location.
            </p>
          </div>

          <div className="grid grid-2">
            {SELF_PROTECTION_PRINCIPLES.map((principle) => (
              <article key={principle.title} className="card card--interactive principle-card reveal">
                <span className="badge badge--accent">{principle.tag}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
                <ul className="principle-steps">
                  {principle.steps.map((step, i) => (
                    <li key={i}>
                      <CheckCircle2 size={16} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verbal Boundary Scripts */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow eyebrow--accent">Assertive Voice</span>
            <h2>Clear Verbal Boundary Scripts</h2>
            <p>
              Practice saying these aloud. Direct, firm language removes social politeness barriers and draws
              immediate witness attention.
            </p>
          </div>

          <div className="grid grid-3">
            {VERBAL_SCRIPTS.map((script) => (
              <div key={script.situation} className="card script-card reveal">
                <span className="badge badge--primary">{script.situation}</span>
                <blockquote>{script.phrase}</blockquote>
                <p>{script.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everyday Safety Tools & Device SOS */}
      <section className="section section--dark">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow eyebrow--glass">Everyday Carry &amp; Tech</span>
            <h2>Practical Legal Safety Gear &amp; Device Shortcuts</h2>
            <p>
              Tools only work when accessible in under two seconds and practiced calmly beforehand.
            </p>
          </div>

          <div className="grid grid-2">
            {SAFETY_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <div key={tool.name} className="card--glass-dark reveal">
                  <div className={`icon-box icon-box--${tool.tone}`}>
                    <Icon size={24} />
                  </div>
                  <h3>{tool.name}</h3>
                  <p>{tool.purpose}</p>
                  <p className="tool-tip">
                    <AlertCircle size={15} /> {tool.tip}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
