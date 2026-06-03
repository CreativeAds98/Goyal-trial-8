import { useEffect, useRef } from 'react';
import './Solutions.css';

const services = [
  {
    id: 'street',
    title: 'Street & Highway',
    description: 'High-capacity mechanical sweeping for municipal roads, highways, and arterial streets. Ensuring traffic safety and storm drain protection at scale.',
    icon: 'route',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS8B-JvQPQPFfCeolHUmetP_m-M3heTWG2vAS7CqkKc-sO6YJvJsxaXkwIy5YCvEc9GAXVDmdZCGLDmOq30MIfyvtl11gAV_3kO7JpvDZgNGvjVfVAl_hotWSI3SwELBUTy8Oi3yd6Ig14_KxohQGeTOnXQZnoyGAFlMAsQyAkD235TMWBCY5lBmoRfaM_VXEYXMYz7V5qcpl5yI0l1SNH7T4Y-xOahQuq8xPVvrTDIr1N_AQ-yIWpC0Rlj58gf40Fi8otjkO5',
    tags: ['Municipal', 'NPDES Compliant', '24/7'],
  },
  {
    id: 'parking',
    title: 'Parking Lots',
    description: 'Precision sweeping for commercial and retail parking facilities. Maintaining peak cleanliness for your customers with minimal disruption.',
    icon: 'local_parking',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlVNVPam-XxeqjUYD9yHMy1r1sXXm6E_aDCx8XqJT0g3_5Okswoq1rGvWn_fEtXhnxQYrAzTfqbSZj3amptVsrGIo3ap1POw-0wm2gWpfqtl64XfekmVSI2aFzpuFj_-BOuY7YJ84hNpAbZpD2Q-w1rvJtBb1p5_dhk9FKuRkIhQ6nr_xYcSWYQUw27Qvx_53CLgJeD5UuwH1iELXLPwe3JIkgbxjgp-Lqw_KcP2FCxx41L6CZoibf8orxdyp14TFIa3h-mruI',
    tags: ['Commercial', 'Retail', 'Nightly'],
  },
  {
    id: 'jetvac',
    title: 'Jetvac & Hydro',
    description: 'High-pressure water jetting and vacuum excavation for sewer lines, storm drains, and underground utilities. Precision without excavation.',
    icon: 'water_pump',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpXbmRaHIUYLI_wC2IixS1dlftMWQys5pin1B3PI174uOSmkppKzqZN9StOmdhrhDdCzlA8tCBSmLanRyqoLzrcIA1rL7m2dx6zcnA2M510sT2FpNXFVyfF_lC9b4ooU2KVGLEkqEMxjaK5_ThcPzvplCx0H1L7W24dzjM_WFpJ6Y0jWhFOa15mybGekofEm_v2U1yaWnxHVMtJFuyqedm2ru_ffasVZbccOB1kdmumCiPrTyNFjVZIZr7lOOT4qXuEjJ-BPgR',
    tags: ['Hydro-Jetting', 'Vacuum', 'Storm Drain'],
  },
  {
    id: 'construction',
    title: 'Construction Sites',
    description: 'NPDES permit-compliant dust control and debris management for active construction zones. Keeping the surrounding community safe.',
    icon: 'construction',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCD-SleDiAi-xn3MRc2r3vLhs03ZSRvwc19aE0Mu7iwRDgG7d566wBfyiTnl1om_f6EmdFdui_2WA2Li8KeF1pukSSetoy4ERvvHn584bSRYzowBDUeRl8SUnIrZry5n-Frng-enWm7RBM6EOPkwBHGxeHObzdCYE3z3clu7MAdQeDsBwNHdVhqXCTiap1S_YNcBlNbAW-MtziHFqW6Hbo2id2_vZ5uipdnxv2BiqtJRhlDE6bHpH--UIo-JT4HKMbKzp6fdsVg',
    tags: ['NPDES', 'Dust Control', 'Site Safety'],
  },
  {
    id: 'industrial',
    title: 'Industrial Facilities',
    description: 'Specialized sweeping solutions for warehouses, factories, ports, and logistics centers. Heavy-duty machines for heavy-duty environments.',
    icon: 'factory',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCS8B-JvQPQPFfCeolHUmetP_m-M3heTWG2vAS7CqkKc-sO6YJvJsxaXkwIy5YCvEc9GAXVDmdZCGLDmOq30MIfyvtl11gAV_3kO7JpvDZgNGvjVfVAl_hotWSI3SwELBUTy8Oi3yd6Ig14_KxohQGeTOnXQZnoyGAFlMAsQyAkD235TMWBCY5lBmoRfaM_VXEYXMYz7V5qcpl5yI0l1SNH7T4Y-xOahQuq8xPVvrTDIr1N_AQ-yIWpC0Rlj58gf40Fi8otjkO5',
    tags: ['Warehouses', 'Ports', 'Logistics'],
  },
  {
    id: 'events',
    title: 'Special Events',
    description: 'Rapid-deployment sweeping before, during, and after large-scale events, festivals, and parades. Lightning-fast mobilization nationwide.',
    icon: 'celebration',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlVNVPam-XxeqjUYD9yHMy1r1sXXm6E_aDCx8XqJT0g3_5Okswoq1rGvWn_fEtXhnxQYrAzTfqbSZj3amptVsrGIo3ap1POw-0wm2gWpfqtl64XfekmVSI2aFzpuFj_-BOuY7YJ84hNpAbZpD2Q-w1rvJtBb1p5_dhk9FKuRkIhQ6nr_xYcSWYQUw27Qvx_53CLgJeD5UuwH1iELXLPwe3JIkgbxjgp-Lqw_KcP2FCxx41L6CZoibf8orxdyp14TFIa3h-mruI',
    tags: ['Events', 'Festivals', 'Rapid Deploy'],
  },
];

export default function Solutions() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const section = sectionRef.current;
    if (section) observer.observe(section);
    cardsRef.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="solutions" className="solutions">
      {/* Header */}
      <div className="solutions__header container">
        <div
          className="reveal"
          ref={(el) => { cardsRef.current[0] = el; }}
        >
          <p className="font-label" style={{ color: 'var(--color-secondary)', marginBottom: '12px' }}>
            Our Capabilities
          </p>
          <h2 className="font-headline-xl" style={{ color: 'var(--color-primary)', maxWidth: '560px' }}>
            FIND THE SOLUTION THAT'S RIGHT FOR YOU
          </h2>
        </div>
        <p
          className="solutions__header-desc font-body-lg reveal reveal-delay-2"
          ref={(el) => { cardsRef.current[1] = el; }}
        >
          From municipal streets to industrial complexes — our specialized fleet and
          expert crews can handle any environmental challenge, any time, anywhere.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="solutions__grid container">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`solution-card reveal reveal-delay-${(index % 3) + 1}`}
            ref={(el) => { cardsRef.current[index + 2] = el; }}
            id={`solution-${service.id}`}
          >
            <div className="solution-card__image-wrap">
              <img
                src={service.image}
                alt={service.title}
                className="solution-card__image"
                loading="lazy"
              />
              <div className="solution-card__image-overlay" />
              <div className="solution-card__image-title">
                <h3 className="font-headline-lg" style={{ color: '#fff' }}>{service.title}</h3>
                <div className="solution-card__arrow">
                  <span className="material-symbols-outlined">north_east</span>
                </div>
              </div>
            </div>
            <div className="solution-card__body">
              <div className="solution-card__icon">
                <span className="material-symbols-outlined">{service.icon}</span>
              </div>
              <p className="font-body-md solution-card__desc">{service.description}</p>
              <div className="solution-card__tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="solution-card__tag font-label">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dark services list banner */}
      <div className="solutions__banner">
        <div className="container solutions__banner-inner">
          <div
            className="reveal"
            ref={(el) => { cardsRef.current[cardsRef.current.length] = el; }}
          >
            <h3 className="font-headline-xl" style={{ color: '#fff' }}>
              OUR SPECIALIZED TEAM CAN HANDLE{' '}
              <span style={{ color: 'var(--color-secondary-container)' }}>ANY JOB, BIG OR SMALL</span>
            </h3>
          </div>
          <div className="solutions__service-list">
            {['Streets & Highways', 'Construction Sites', 'Industrial Facilities', 'Special Events', 'Parking Lots', 'Storm Drain Cleaning', 'Hydro Excavation', 'Emergency Response'].map((item, i) => (
              <div
                key={item}
                className={`solutions__service-item reveal reveal-delay-${(i % 4) + 1}`}
                ref={(el) => { cardsRef.current[cardsRef.current.length] = el; }}
              >
                <span style={{ color: '#fff', fontFamily: 'var(--font-headline)', fontSize: '22px', fontWeight: '700' }}>
                  {item}
                </span>
                <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary-container)' }}>
                  trending_flat
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* Decorative sweeper image */}
        <div className="solutions__banner-image">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD-SleDiAi-xn3MRc2r3vLhs03ZSRvwc19aE0Mu7iwRDgG7d566wBfyiTnl1om_f6EmdFdui_2WA2Li8KeF1pukSSetoy4ERvvHn584bSRYzowBDUeRl8SUnIrZry5n-Frng-enWm7RBM6EOPkwBHGxeHObzdCYE3z3clu7MAdQeDsBwNHdVhqXCTiap1S_YNcBlNbAW-MtziHFqW6Hbo2id2_vZ5uipdnxv2BiqtJRhlDE6bHpH--UIo-JT4HKMbKzp6fdsVg"
            alt="Night operation"
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.3)', opacity: 0.7 }}
          />
        </div>
      </div>
    </section>
  );
}
