import { useState, useRef, useEffect } from 'react';
import './Contact.css';

const formFields = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Smith', icon: 'person', required: true },
  { id: 'company', label: 'Company', type: 'text', placeholder: 'Acme Corp.', icon: 'business' },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com', icon: 'mail', required: true },
  { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(555) 000-0000', icon: 'phone' },
];

const services = [
  'Street & Highway Sweeping',
  'Parking Lot Maintenance',
  'Jetvac / Hydro Services',
  'Construction Site Cleaning',
  'Industrial Facility Services',
  'Special Event Support',
  'Emergency Response',
  'Other / Not Sure',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', phone: '', service: '', message: '', area: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);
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

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__bg-grid" />
      <div className="container contact__inner">
        {/* Left info panel */}
        <div className="contact__info">
          <div className="reveal" ref={(el) => { cardsRef.current[0] = el; }}>
            <p className="font-label" style={{ color: 'var(--color-secondary-container)', marginBottom: '12px' }}>
              Get In Touch
            </p>
            <h2 className="font-headline-xl" style={{ color: '#fff', marginBottom: '24px' }}>
              REQUEST A FREE QUOTE
            </h2>
            <p className="font-body-lg" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '48px' }}>
              Our expert team will assess your needs and provide a tailored solution.
              Most quotes delivered within 24 hours.
            </p>
          </div>

          {/* Contact details */}
          <div
            className="contact__details reveal reveal-delay-1"
            ref={(el) => { cardsRef.current[1] = el; }}
          >
            {[
              { icon: 'call', label: '24/7 Dispatch', value: '1-888-793-3746' },
              { icon: 'mail', label: 'Email Us', value: 'info@goyalgroup.com' },
              { icon: 'location_on', label: 'Corporate HQ', value: '800 Industrial Parkway, Suite 500\nCleveland, OH 44114' },
            ].map((item) => (
              <div key={item.label} className="contact__detail-item">
                <div className="contact__detail-icon">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <div>
                  <p className="font-label contact__detail-label">{item.label}</p>
                  <p className="font-body-md contact__detail-value" style={{ whiteSpace: 'pre-line' }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust badges */}
          <div
            className="contact__badges reveal reveal-delay-2"
            ref={(el) => { cardsRef.current[2] = el; }}
          >
            {['NPDES Certified', 'Insured & Bonded', '30+ Years Trusted', 'Nationwide Coverage'].map((badge) => (
              <div key={badge} className="contact__badge">
                <span className="material-symbols-outlined" style={{ fontSize: '14px', color: 'var(--color-secondary-container)' }}>
                  check_circle
                </span>
                <span className="font-label" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px' }}>{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div
          className="contact__form-wrap reveal from-right"
          ref={(el) => { cardsRef.current[3] = el; }}
        >
          {submitted ? (
            <div className="contact__success">
              <div className="contact__success-icon">
                <span className="material-symbols-outlined" style={{ fontSize: '48px' }}>check_circle</span>
              </div>
              <h3 className="font-headline-lg" style={{ color: 'var(--color-primary)', marginBottom: '12px' }}>
                Quote Request Received!
              </h3>
              <p className="font-body-md" style={{ color: 'var(--color-on-surface-variant)' }}>
                Thank you! Our team will contact you within 24 hours with a tailored solution for your needs.
              </p>
              <button
                className="btn btn-primary"
                style={{ marginTop: '24px' }}
                onClick={() => setSubmitted(false)}
              >
                Submit Another
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate id="quote-form">
              <h3 className="font-headline-lg" style={{ color: 'var(--color-primary)', marginBottom: '32px' }}>
                Tell Us About Your Project
              </h3>

              <div className="contact__form-grid">
                {formFields.map((field) => (
                  <div key={field.id} className={`contact__field ${field.id === 'message' ? 'contact__field--full' : ''}`}>
                    <label htmlFor={field.id} className="contact__label font-label">
                      {field.label} {field.required && <span style={{ color: 'var(--color-error)' }}>*</span>}
                    </label>
                    <div className={`contact__input-wrap ${focused === field.id ? 'contact__input-wrap--focused' : ''}`}>
                      <span className="material-symbols-outlined contact__input-icon">{field.icon}</span>
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.id]}
                        onChange={handleChange}
                        onFocus={() => setFocused(field.id)}
                        onBlur={() => setFocused(null)}
                        className="contact__input"
                        required={field.required}
                        autoComplete={field.id}
                      />
                    </div>
                  </div>
                ))}

                {/* Service select */}
                <div className="contact__field">
                  <label htmlFor="service" className="contact__label font-label">Service Needed</label>
                  <div className={`contact__input-wrap ${focused === 'service' ? 'contact__input-wrap--focused' : ''}`}>
                    <span className="material-symbols-outlined contact__input-icon">cleaning_services</span>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onFocus={() => setFocused('service')}
                      onBlur={() => setFocused(null)}
                      className="contact__input contact__select"
                    >
                      <option value="">Select a service...</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Service area */}
                <div className="contact__field">
                  <label htmlFor="area" className="contact__label font-label">Service Area / City</label>
                  <div className={`contact__input-wrap ${focused === 'area' ? 'contact__input-wrap--focused' : ''}`}>
                    <span className="material-symbols-outlined contact__input-icon">location_on</span>
                    <input
                      id="area"
                      name="area"
                      type="text"
                      placeholder="e.g., Chicago, IL"
                      value={formData.area}
                      onChange={handleChange}
                      onFocus={() => setFocused('area')}
                      onBlur={() => setFocused(null)}
                      className="contact__input"
                      autoComplete="address-level2"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="contact__field contact__field--full">
                  <label htmlFor="message" className="contact__label font-label">Project Details</label>
                  <div className={`contact__input-wrap contact__input-wrap--textarea ${focused === 'message' ? 'contact__input-wrap--focused' : ''}`}>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Describe your project scope, frequency, and any special requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocused('message')}
                      onBlur={() => setFocused(null)}
                      className="contact__input contact__textarea"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                id="form-submit-btn"
                style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
              >
                Get My Free Quote
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>

              <p className="font-label contact__privacy">
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>lock</span>
                Your information is secure and will never be shared.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
