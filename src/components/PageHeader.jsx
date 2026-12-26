import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  currentLabel,
  variant = 'default',
  children,
}) {
  return (
    <section
      className={`page-hero ${variant === 'emergency' ? 'page-hero--emergency' : ''}`}
    >
      <div className="page-hero__orb page-hero__orb--1" />
      <div className="page-hero__orb page-hero__orb--2" />
      <div className="container">
        <div className="page-hero__content animate-in">
          <div className="page-hero__breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>{currentLabel}</span>
          </div>

          {eyebrow && (
            <span
              className={`eyebrow ${
                variant === 'emergency' ? 'eyebrow--emergency' : 'eyebrow--glass'
              }`}
            >
              {eyebrow}
            </span>
          )}

          <h1>{title}</h1>
          <p>{subtitle}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
