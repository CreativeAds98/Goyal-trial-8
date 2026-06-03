import { useEffect, useRef, useState } from 'react';
import './Stats.css';

const stats = [
  {
    value: 6000000,
    suffix: '+',
    display: '6,000,000+',
    label: 'Miles Serviced Annually',
    icon: 'route',
    highlight: true,
  },
  {
    value: 1750,
    suffix: '+',
    display: '1,750+',
    label: 'Vehicles in Our Fleet',
    icon: 'local_shipping',
    dark: true,
  },
  {
    value: 600,
    suffix: '+',
    display: '600+',
    label: 'Municipalities Served',
    icon: 'location_city',
  },
  {
    value: 30,
    suffix: '+',
    display: '30+',
    label: 'Years of Excellence',
    icon: 'workspace_premium',
  },
];

const associations = ['NAPSA', 'APWA', 'ARBA', 'NASSCO', 'SWANA', 'AGC'];

function useCountUp(end, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, end, duration]);

  return count;
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    cardsRef.current.forEach((el) => el && revealObserver.observe(el));
    return () => { observer.disconnect(); revealObserver.disconnect(); };
  }, []);

  return (
    <section id="markets" className="stats-section" ref={sectionRef}>
      {/* Associations ticker */}
      <div className="associations-bar">
        <p
          className="font-label"
          style={{ color: 'var(--color-on-surface-variant)', whiteSpace: 'nowrap', marginRight: '32px' }}
        >
          Proud Members:
        </p>
        <div className="associations-ticker">
          <div className="associations-ticker__track">
            {[...associations, ...associations].map((name, i) => (
              <span key={i} className="associations-ticker__item font-headline-lg">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bento grid */}
      <div className="container stats-grid">
        {/* Large highlight stat */}
        <div
          className="stat-card stat-card--highlight reveal"
          ref={(el) => { cardsRef.current[0] = el; }}
          id="stat-miles"
        >
          <div className="stat-card__content">
            <span
              className="material-symbols-outlined stat-card__icon-bg"
              aria-hidden="true"
            >
              route
            </span>
            <p className="font-label stat-card__label">Miles Serviced Annually</p>
            <h3 className="stat-card__value stat-card__value--xl">
              {isVisible ? '6,000,000+' : '0'}
            </h3>
            <p className="stat-card__sub font-body-md">
              Across all 50 states — keeping America's infrastructure clean.
            </p>
          </div>
        </div>

        {/* Small stats */}
        <div className="stats-small-grid">
          {[
            { value: '1,750+', label: 'Fleet Vehicles', icon: 'local_shipping', dark: true },
            { value: '600+', label: 'Municipalities', icon: 'location_city', light: true },
            { value: '30+', label: 'Years Experience', icon: 'workspace_premium', light: true },
          ].map((s, i) => (
            <div
              key={s.label}
              className={`stat-card ${s.dark ? 'stat-card--dark' : 'stat-card--light'} reveal reveal-delay-${i + 1}`}
              ref={(el) => { cardsRef.current[i + 1] = el; }}
              id={`stat-${s.icon}`}
            >
              <span className="material-symbols-outlined stat-card__icon-sm">{s.icon}</span>
              <h3 className="stat-card__value stat-card__value--md">
                {isVisible ? s.value : '0'}
              </h3>
              <p className="stat-card__label font-label">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Full-width CTA banner */}
        <div
          className="stat-card stat-card--cta reveal reveal-delay-4"
          ref={(el) => { cardsRef.current[4] = el; }}
          id="stat-cta"
        >
          <div className="stat-card__cta-content">
            <div>
              <h3 className="font-headline-xl" style={{ color: '#fff', marginBottom: '8px' }}>
                Ready for a Cleaner Future?
              </h3>
              <p className="font-body-lg" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '480px' }}>
                Our environmental services go beyond sweeping. Comprehensive solutions for waste
                management and site maintenance — nationwide.
              </p>
            </div>
            <button
              className="btn btn-primary btn-lg"
              id="stat-connect-btn"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Connect With Us
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <span
            className="material-symbols-outlined stat-card__cta-icon"
            aria-hidden="true"
          >
            cleaning_services
          </span>
        </div>
      </div>
    </section>
  );
}
