import './Footer.css';

const footerLinks = {
  'Quick Links': ['Our Solutions', 'Markets We Serve', 'Career Openings', 'Contact Us', 'News & Updates'],
  'Legal & Standards': ['Privacy Policy', 'Terms of Service', 'Safety Standards', 'Fleet Access', 'Sustainability Report'],
  'Solutions': ['Street Sweeping', 'Parking Lots', 'Jetvac Services', 'Construction Sites', 'Special Events'],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="news" className="footer">
      {/* Top CTA strip */}
      <div className="footer__cta-strip">
        <div className="container footer__cta-strip-inner">
          <div>
            <h3 className="font-headline-lg" style={{ color: '#fff' }}>Nationwide Coverage, Local Expertise</h3>
            <p className="font-body-md" style={{ color: 'rgba(255,255,255,0.6)', marginTop: '8px' }}>
              Available 24/7 for emergency response across all 50 states.
            </p>
          </div>
          <div className="footer__cta-actions">
            <a href="tel:1-888-793-3746" className="btn btn-primary">
              <span className="material-symbols-outlined">call</span>
              1-888-793-3746
            </a>
            <button
              className="btn btn-ghost-white"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-text">Goyal</span>
              <span className="footer__logo-accent"> Group</span>
            </div>
            <p className="font-body-md footer__tagline">
              Providing heavy-duty environmental solutions across North America since 1994.
              America's most trusted power sweeping company.
            </p>
            <div className="footer__social">
              {[
                { icon: 'public', label: 'Website' },
                { icon: 'mail', label: 'Email' },
                { icon: 'group', label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="footer__social-link"
                  aria-label={s.label}
                >
                  <span className="material-symbols-outlined">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="footer__links-col">
              <h5 className="font-label footer__links-title">{title}</h5>
              <ul className="footer__links-list">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer__link font-body-md">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div className="footer__contact-col">
            <h5 className="font-label footer__links-title">Corporate HQ</h5>
            <p className="font-body-md" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '20px' }}>
              800 Industrial Parkway<br />
              Suite 500<br />
              Cleveland, OH 44114
            </p>
            <div className="footer__dispatch">
              <p className="font-label" style={{ color: 'var(--color-secondary-container)', fontSize: '10px', marginBottom: '4px' }}>
                Dispatch 24/7
              </p>
              <p className="font-headline-lg" style={{ color: '#fff', fontSize: '20px' }}>
                1-888-793-3746
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="font-body-md footer__copyright">
            © {currentYear} Goyal Group. All Rights Reserved. Heavy-duty environmental solutions.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__bottom-link font-label">Privacy</a>
            <a href="#" className="footer__bottom-link font-label">Terms</a>
            <a href="#" className="footer__bottom-link font-label">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
