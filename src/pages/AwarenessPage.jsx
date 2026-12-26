import { useState } from 'react';
import {
  CheckSquare,
  Square,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Car,
  Laptop,
  Building2,
  Luggage,
  Wallet,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { AWARENESS_PILLARS, SAFETY_CHECKLIST } from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './AwarenessPage.css';

const PILLAR_ICONS = {
  commute: Car,
  digital: Laptop,
  workplace: Building2,
  travel: Luggage,
  financial: Wallet,
  bystander: Users,
};

const CATEGORIES = ['All', ...AWARENESS_PILLARS.map((p) => p.category)];

const RED_FLAGS = [
  {
    context: 'In Transit & Ride-Shares',
    signal: 'Driver asks you to cancel the app ride for cash, refuses to start OTP tracking, or repeatedly ignores route prompts.',
    action: 'Step out immediately in a busy lit zone and book another ride or call 112.',
  },
  {
    context: 'Digital & Online Contacts',
    signal: 'Sudden urgency for private photos, threats of morphed media, or unsolicited requests to disable 2FA / share OTPs.',
    action: 'Screenshot profiles and URLs, lock privacy settings, never pay, and report on 1930.',
  },
  {
    context: 'Public & Social Settings',
    signal: 'Someone repeatedly matches your walking pace, blocks exits during conversation, or insists on isolating you from friends.',
    action: 'Move toward staff/crowds, say "Step back!" loudly, and keep your phone ready.',
  },
];

export default function AwarenessPage() {
  useScrollReveal('awareness');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [checkedIds, setCheckedIds] = useState(['chk-helplines', 'chk-commute']);

  const filteredPillars =
    selectedCategory === 'All'
      ? AWARENESS_PILLARS
      : AWARENESS_PILLARS.filter((p) => p.category === selectedCategory);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progress = Math.round((checkedIds.length / SAFETY_CHECKLIST.length) * 100);

  return (
    <div className="awareness-page">
      <PageHeader
        eyebrow="Proactive Safety Awareness"
        currentLabel="Safety Awareness"
        title="Practical Strategies for Streets, Workplaces & Screens"
        subtitle="Filter safety playbooks by environment and test your personal readiness with our interactive 2026 checklist."
      />

      {/* Filterable Awareness Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">Environment Playbooks</span>
            <h2>Safety Frameworks Across Daily Life</h2>
            <p>
              Select a category below to focus on specific daily situations—from solo commutes to digital
              privacy and bystander action.
            </p>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter awareness topics">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-chip ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-2">
            {filteredPillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || ShieldCheck;
              return (
                <article key={pillar.id} className="card card--interactive awareness-card animate-in">
                  <div className="awareness-card__top">
                    <div className={`icon-box icon-box--${pillar.color}`}>
                      <Icon size={24} />
                    </div>
                    <span className={`badge badge--${pillar.color}`}>{pillar.badge}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.summary}</p>
                  <ul className="awareness-card__list">
                    {pillar.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Readiness Checklist */}
      <section className="section section--tinted">
        <div className="container checklist-layout">
          <div className="checklist-summary reveal">
            <span className="eyebrow eyebrow--teal">Interactive Self-Audit</span>
            <h2>2026 Personal Safety Readiness Score</h2>
            <p>
              Small preparatory habits eliminate panic during unexpected moments. Check off the safeguards you
              have already set up.
            </p>

            <div className="score-box">
              <div className="score-box__head">
                <strong>{progress}% Ready</strong>
                <span>
                  {checkedIds.length} of {SAFETY_CHECKLIST.length} safeguards active
                </span>
              </div>
              <div className="score-bar" aria-hidden="true">
                <div className="score-bar__fill" style={{ width: `${progress}%` }} />
              </div>
              <p className="score-box__status">
                {progress === 100
                  ? 'Outstanding! All key physical, digital, and emergency safeguards are active.'
                  : progress >= 60
                  ? 'Strong foundation—complete the remaining items to maximize everyday readiness.'
                  : 'Good start! Prioritize setting up SOS shortcuts and saving 112/181 contacts first.'}
              </p>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => setCheckedIds([])}
              >
                <RotateCcw size={14} />
                Reset Checklist
              </button>
            </div>
          </div>

          <div className="checklist-items reveal">
            {SAFETY_CHECKLIST.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`checklist-row ${isChecked ? 'is-checked' : ''}`}
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={isChecked}
                >
                  <span className="checklist-row__icon">
                    {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
                  </span>
                  <span className="checklist-row__text">{item.label}</span>
                  <span className="badge badge--primary">{item.category}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Early Red Flags */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header--center reveal">
            <span className="eyebrow eyebrow--emergency">Early Recognition</span>
            <h2>Recognizing Red Flags Before Escalation</h2>
            <p>
              Trusting your intuition early gives you maximum options and space to disengage safely.
            </p>
          </div>

          <div className="grid grid-3">
            {RED_FLAGS.map((rf) => (
              <div key={rf.context} className="card redflag-card reveal">
                <div className="icon-box icon-box--amber">
                  <AlertTriangle size={22} />
                </div>
                <h3>{rf.context}</h3>
                <p className="redflag-card__signal">
                  <strong>Warning Signal:</strong> {rf.signal}
                </p>
                <p className="redflag-card__action">
                  <strong>Immediate Response:</strong> {rf.action}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
