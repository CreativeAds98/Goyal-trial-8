import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero({ onRequestQuote }) {
  const heroRef = useRef(null);

  // Parallax on mouse move
  useEffect(() => {
    const el = heroRef.current;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 10;
      el.style.setProperty('--hero-x', `${x}px`);
      el.style.setProperty('--hero-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="hero" className="hero industrial-grid" ref={heroRef}>
      {/* Gradient overlays */}
      <div className="hero__gradient-top" />
      <div className="hero__gradient-bottom" />

      {/* Decorative accent lines */}
      <div className="hero__accent-left" />
      <div className="hero__accent-right" />

      {/* Content */}
      <div className="container hero__content">
        <div className="hero__badge animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>verified</span>
          Industry Leaders Since 1994
        </div>

        <h1 className="hero__title animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          WE'RE SWEEPING<br />
          TOWARDS A{' '}
          <span className="hero__title-accent">CLEANER FUTURE</span>
        </h1>

        <p className="hero__subtitle animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          America's Most Trusted Power Sweeping and Environmental Services Company.
          Leveraging advanced heavy-duty technology for a sustainable industrial tomorrow.
        </p>

        <div className="hero__cta animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <button
            className="btn btn-primary btn-lg"
            id="hero-quote-btn"
            onClick={onRequestQuote}
          >
            Request a Quote
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <button
            className="btn btn-secondary btn-lg"
            id="hero-fleet-btn"
            onClick={() => document.querySelector('#solutions')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Solutions
          </button>
        </div>

        {/* Stats row */}
        <div className="hero__stats animate-fade-in-up" style={{ animationDelay: '1.0s' }}>
          {[
            { value: '6M+', label: 'Miles Serviced' },
            { value: '1,750+', label: 'Fleet Vehicles' },
            { value: '600+', label: 'Municipalities' },
            { value: '30+', label: 'Years Experience' },
          ].map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero image */}
      <div className="hero__image-wrap animate-fade-in-up" style={{ animationDelay: '1.1s' }}>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaK3A6mRjg_BkenwNTabvqD6NUBiJI6K9J1U6IyWte3OErqIm8s7z3AtD-Zj-hjE1BSFqvXtO9_HZ5Iwin9OH0yVbFEjbYsNUFkGnJ_mJl_iC9qKjN_0V_oOC5vKyJS_RsSeBOMyUnE9BoSW0EgEXDNBLD3mpDAnLLmzcNZJ4VMKDb6Eb_FwKFRkXbkx_4EJ9XEblmyJ5d9fxOMMPoIMnPAIKy95JBANaP4cKa8IJmbnsU3h6P-lJRPaFx0wlsspRywasGirA1"
          alt="Goyal Group industrial sweeping fleet"
          className="hero__image"
          loading="eager"
        />
        <div className="hero__image-glow" />
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator">
        <span className="hero__scroll-text">Scroll to explore</span>
        <div className="hero__scroll-line">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}
