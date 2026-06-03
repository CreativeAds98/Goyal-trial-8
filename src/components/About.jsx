import { useEffect, useRef } from 'react';
import './About.css';

const leadership = [
  {
    name: 'Raj Goyal',
    title: 'Founder & CEO',
    bio: 'With over 30 years in environmental services, Raj founded Goyal Group on a vision of merging industrial strength with environmental responsibility.',
    initials: 'RG',
  },
  {
    name: 'Priya Goyal',
    title: 'Chief Operating Officer',
    bio: 'Priya oversees fleet operations and service delivery across 600+ municipalities, ensuring the highest standards of quality and compliance.',
    initials: 'PG',
  },
  {
    name: 'Michael Torres',
    title: 'VP of Business Development',
    bio: 'Michael drives strategic growth, forging partnerships with municipalities and industrial clients to expand Goyal Group\'s national footprint.',
    initials: 'MT',
  },
  {
    name: 'Sarah Chen',
    title: 'Director of Sustainability',
    bio: 'Sarah leads the company\'s environmental initiatives, ensuring all operations align with the highest ecological standards and NPDES compliance.',
    initials: 'SC',
  },
];

const values = [
  { icon: 'verified_user', title: 'Safety First', desc: 'Rigorous safety protocols protect our teams and the communities we serve — always.' },
  { icon: 'eco', title: 'Sustainability', desc: 'Modern fleet technology minimizes our footprint while maximizing environmental impact.' },
  { icon: 'precision_manufacturing', title: 'Precision', desc: 'Surgical accuracy in every operation, from route planning to equipment calibration.' },
  { icon: 'handshake', title: 'Trust', desc: 'Built on 30 years of delivering on our promises to clients and communities alike.' },
];

export default function About() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    cardsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      {/* Section intro */}
      <div className="container about__intro">
        <div
          className="reveal"
          ref={(el) => { cardsRef.current[0] = el; }}
        >
          <p className="font-label" style={{ color: 'var(--color-secondary)', marginBottom: '12px' }}>
            Our Story
          </p>
          <h2 className="font-headline-xl" style={{ color: 'var(--color-primary)' }}>
            POWERING CLEANER COMMUNITIES FOR OVER 30 YEARS
          </h2>
        </div>
        <div
          className="about__intro-right reveal reveal-delay-2"
          ref={(el) => { cardsRef.current[1] = el; }}
        >
          <p className="font-body-lg" style={{ color: 'var(--color-on-surface-variant)', marginBottom: '24px' }}>
            Founded in 1994 by Raj Goyal, we started with a single sweeper and a bold vision:
            make industrial environmental services scalable, reliable, and sustainable.
          </p>
          <p className="font-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
            Today, Goyal Group is America's most trusted name in power sweeping, jetvac services,
            and environmental solutions — operating 1,750+ vehicles across all 50 states.
          </p>
        </div>
      </div>

      {/* Mission/Vision split */}
      <div className="about__mission-grid container">
        <div
          className="about__mission-card about__mission-card--primary reveal from-left"
          ref={(el) => { cardsRef.current[2] = el; }}
        >
          <span className="material-symbols-outlined about__mission-icon">flag</span>
          <h3 className="font-headline-lg" style={{ color: '#fff', marginBottom: '16px' }}>Our Mission</h3>
          <p className="font-body-lg" style={{ color: 'rgba(255,255,255,0.8)', lineHeight: 1.7 }}>
            To deliver industry-leading environmental and sweeping services that protect communities,
            preserve infrastructure, and pioneer sustainable industrial practices.
          </p>
        </div>
        <div
          className="about__mission-card about__mission-card--accent reveal from-right"
          ref={(el) => { cardsRef.current[3] = el; }}
        >
          <span className="material-symbols-outlined about__mission-icon">visibility</span>
          <h3 className="font-headline-lg" style={{ color: 'var(--color-primary)', marginBottom: '16px' }}>Our Vision</h3>
          <p className="font-body-lg" style={{ color: 'var(--color-on-surface-variant)', lineHeight: 1.7 }}>
            A world where industrial operations and environmental stewardship work in harmony —
            powered by technology, driven by purpose, and trusted by all.
          </p>
        </div>
        <div
          className="about__image-block reveal reveal-delay-3"
          ref={(el) => { cardsRef.current[4] = el; }}
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS8B-JvQPQPFfCeolHUmetP_m-M3heTWG2vAS7CqkKc-sO6YJvJsxaXkwIy5YCvEc9GAXVDmdZCGLDmOq30MIfyvtl11gAV_3kO7JpvDZgNGvjVfVAl_hotWSI3SwELBUTy8Oi3yd6Ig14_KxohQGeTOnXQZnoyGAFlMAsQyAkD235TMWBCY5lBmoRfaM_VXEYXMYz7V5qcpl5yI0l1SNH7T4Y-xOahQuq8xPVvrTDIr1N_AQ-yIWpC0Rlj58gf40Fi8otjkO5"
            alt="Goyal Group fleet in action"
            className="about__image"
          />
          <div className="about__image-badge">
            <span className="font-label" style={{ color: 'var(--color-secondary-container)' }}>Est.</span>
            <span className="about__image-year">1994</span>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="about__values">
        <div className="container">
          <h3
            className="font-headline-xl text-center reveal"
            style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-xl)' }}
            ref={(el) => { cardsRef.current[5] = el; }}
          >
            OUR CORE VALUES
          </h3>
          <div className="about__values-grid">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`about__value-card reveal reveal-delay-${i + 1}`}
                ref={(el) => { cardsRef.current[6 + i] = el; }}
                id={`value-${v.title.toLowerCase().replace(' ', '-')}`}
              >
                <div className="about__value-icon">
                  <span className="material-symbols-outlined">{v.icon}</span>
                </div>
                <h4 className="font-headline-lg about__value-title">{v.title}</h4>
                <p className="font-body-md about__value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership */}
      <div id="service-areas" className="container about__leadership">
        <h3
          className="font-headline-xl reveal"
          style={{ color: 'var(--color-primary)', marginBottom: 'var(--space-xl)' }}
          ref={(el) => { cardsRef.current[10] = el; }}
        >
          LEADERSHIP TEAM
        </h3>
        <div className="about__leadership-grid">
          {leadership.map((person, i) => (
            <div
              key={person.name}
              className={`about__leader-card reveal reveal-delay-${i + 1}`}
              ref={(el) => { cardsRef.current[11 + i] = el; }}
              id={`leader-${person.name.toLowerCase().replace(' ', '-')}`}
            >
              <div className="about__leader-avatar">
                <span className="font-headline-lg" style={{ color: 'var(--color-on-primary)' }}>
                  {person.initials}
                </span>
              </div>
              <h4 className="font-headline-lg about__leader-name">{person.name}</h4>
              <p className="font-label about__leader-title">{person.title}</p>
              <p className="font-body-md about__leader-bio">{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
