import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldAlert,
  ChevronDown,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ContactPage.css';

const FAQS = [
  {
    q: 'Can colleges or companies request a Women Safety & Digital Awareness workshop?',
    a: 'Yes! Use the contact form with the "Workshop / Campus Session" topic to coordinate awareness talks, self-protection seminars, or POSH literacy drives.',
  },
  {
    q: 'Should I use this contact form during an active emergency?',
    a: 'No. Web forms are for community outreach, feedback, and partnerships only. For any urgent safety threat, immediately call 112, 181, or 1091.',
  },
  {
    q: 'How can I contribute verified regional helpline updates?',
    a: 'Select "Helpline Update / Resource Suggestion" in the form and include the official agency name and verified public link so our editorial checklist can review it.',
  },
];

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'Community Partnership',
  organization: '',
  message: '',
};

export default function ContactPage() {
  useScrollReveal('contact');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief message (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <PageHeader
        eyebrow="Connect & Collaborate"
        currentLabel="Contact"
        title="Contact Women Safety Awareness 2026"
        subtitle="Reach out to organize campus or workplace awareness sessions, suggest verified resources, or collaborate with community safety volunteers."
      />

      <section className="section">
        <div className="container">
          <div className="alert-banner alert-banner--emergency contact-urgent-banner reveal">
            <ShieldAlert size={22} />
            <p>
              <strong>In immediate danger or distress?</strong> Do not wait for an email reply—{' '}
              <Link to="/emergency" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                open the Emergency Help Center
              </Link>{' '}
              or dial <strong>112</strong> / <strong>181</strong> immediately.
            </p>
          </div>

          <div className="contact-grid">
            {/* Form Column */}
            <div className="card contact-form-card reveal">
              {submitted ? (
                <div className="contact-success">
                  <div className="icon-box icon-box--teal">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3>Thank You, {form.name}!</h3>
                  <p>
                    Your <strong>{form.topic}</strong> inquiry has been recorded locally for this
                    demonstration session. Our awareness team typically responds to outreach requests within
                    1–2 business days.
                  </p>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2>Send an Outreach Message</h2>
                  <p className="contact-form-intro">
                    Interested in hosting a safety workshop, volunteering, or updating community resources?
                  </p>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g., Ananya Sharma"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.org"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="topic">Inquiry Category</label>
                      <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
                        <option value="Community Partnership">Community Partnership</option>
                        <option value="Workshop / Campus Session">Workshop / Campus Session</option>
                        <option value="Helpline Update / Resource Suggestion">
                          Helpline Update / Resource Suggestion
                        </option>
                        <option value="Volunteer & Advocacy">Volunteer &amp; Advocacy</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="organization">School / Organization (Optional)</label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={form.organization}
                        onChange={handleChange}
                        placeholder="University, NGO, or Workplace"
                      />
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can collaborate on women safety awareness..."
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn--primary">
                    <Send size={16} />
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>

            {/* Info Column */}
            <div className="contact-info-col">
              <div className="card reveal">
                <div className="icon-box icon-box--primary">
                  <Users size={24} />
                </div>
                <h3>Awareness Desk &amp; Outreach</h3>
                <ul className="contact-meta-list">
                  <li>
                    <Mail size={17} />
                    <div>
                      <strong>Outreach Email</strong>
                      <span>outreach@womensafety2026.org</span>
                    </div>
                  </li>
                  <li>
                    <MapPin size={17} />
                    <div>
                      <strong>Community Hub Network</strong>
                      <span>Regional Campus &amp; Civic Safety Chapters</span>
                    </div>
                  </li>
                  <li>
                    <Clock size={17} />
                    <div>
                      <strong>Outreach Desk Hours</strong>
                      <span>Mon – Sat, 9:30 AM – 6:30 PM (Helplines 24/7)</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="card reveal">
                <h3>Frequently Asked Questions</h3>
                <div className="faq-list">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="faq-question"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                        >
                          <span>{item.q}</span>
                          <ChevronDown size={17} />
                        </button>
                        {isOpen && <p className="faq-answer">{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
