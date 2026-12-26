import { useState, useMemo } from 'react';
import {
  PhoneCall,
  Search,
  Copy,
  Check,
  Clock,
  Globe,
  ShieldCheck,
  Info,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { HELPLINES, HELPLINE_CATEGORIES } from '../data/safetyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './HelplinesPage.css';

export default function HelplinesPage() {
  useScrollReveal('helplines');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const filteredLines = useMemo(() => {
    return HELPLINES.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.number.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const handleCopyNumber = async (id, number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleCopySummary = async () => {
    const text = HELPLINES.map((h) => `${h.number} — ${h.title} (${h.availability})`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="helplines-page">
      <PageHeader
        eyebrow="Verified Support Directory"
        currentLabel="Important Helpline Numbers"
        title="Important Women Safety Helpline Numbers"
        subtitle="Search, filter, copy, or dial essential 24/7 national emergency, women support, cybercrime, transit, legal aid, and trauma numbers."
      />

      <section className="section">
        <div className="container">
          <div className="helpline-toolbar reveal">
            <div className="helpline-search">
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by number (e.g. 181, 1930) or service (cyber, legal, train)..."
                aria-label="Search helpline numbers"
              />
            </div>

            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={handleCopySummary}
            >
              {copiedAll ? <Check size={15} /> : <Copy size={15} />}
              {copiedAll ? 'Copied All 12 Numbers' : 'Copy Emergency List'}
            </button>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter helplines by category">
            {HELPLINE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-chip ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredLines.length === 0 ? (
            <div className="card empty-helplines">
              <h3>No matching helpline found</h3>
              <p>Try clearing your search query or selecting the "All" category filter.</p>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-3">
              {filteredLines.map((line) => (
                <article
                  key={line.id}
                  className={`card card--interactive helpline-card ${
                    line.priority ? 'helpline-card--priority' : ''
                  } animate-in`}
                >
                  <div className="helpline-card__head">
                    <span
                      className={`badge ${
                        line.category === 'Emergency'
                          ? 'badge--emergency'
                          : line.category === 'Cyber Safety'
                          ? 'badge--teal'
                          : 'badge--primary'
                      }`}
                    >
                      {line.category}
                    </span>
                    {line.priority && <span className="badge badge--accent">Priority</span>}
                  </div>

                  <div className="helpline-card__number">{line.number}</div>
                  <h3>{line.title}</h3>
                  <p className="helpline-card__desc">{line.description}</p>

                  <div className="helpline-card__meta">
                    <span>
                      <Clock size={14} /> {line.availability}
                    </span>
                    <span>
                      <Globe size={14} /> {line.languages}
                    </span>
                  </div>

                  <div className="helpline-card__hint">
                    <Info size={14} /> {line.actionHint}
                  </div>

                  <div className="helpline-card__actions">
                    <a href={`tel:${line.number}`} className="btn btn--primary btn--sm">
                      <PhoneCall size={14} />
                      Call {line.number}
                    </a>
                    <button
                      type="button"
                      className="btn btn--secondary btn--sm"
                      onClick={() => handleCopyNumber(line.id, line.number)}
                      aria-label={`Copy ${line.number}`}
                    >
                      {copiedId === line.id ? <Check size={14} /> : <Copy size={14} />}
                      {copiedId === line.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="alert-banner alert-banner--teal helpline-global-note reveal">
            <ShieldCheck size={22} />
            <p>
              <strong>Traveling Internationally?</strong> Save universal emergency equivalents alongside
              these numbers: <strong>911</strong> (USA/Canada), <strong>999</strong> (UK/Singapore/Malaysia),
              <strong>112</strong> (European Union &amp; India), and <strong>000</strong> (Australia).
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
