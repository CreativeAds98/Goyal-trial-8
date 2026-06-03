import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Stats from './components/Stats';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`app ${isLoaded ? 'app--loaded' : 'app--loading'}`}>
      {/* Page loader */}
      {!isLoaded && (
        <div className="page-loader" aria-hidden="true">
          <div className="page-loader__inner">
            <span className="page-loader__logo">Goyal Group</span>
            <div className="page-loader__bar">
              <div className="page-loader__progress" />
            </div>
          </div>
        </div>
      )}

      <Navbar />
      <main id="main-content">
        <Hero onRequestQuote={scrollToContact} />
        <Solutions />
        <Stats />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Scroll to top FAB */}
      <ScrollToTop />
    </div>
  );
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      className={`scroll-to-top ${visible ? 'scroll-to-top--visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      id="scroll-to-top-btn"
    >
      <span className="material-symbols-outlined">arrow_upward</span>
    </button>
  );
}
