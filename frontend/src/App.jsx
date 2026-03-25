import { useState } from 'react';
import { FaShip, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [status, setStatus] = useState(null);

  return (
    <div className="app">
      <Hero />
      <main>
        <About />
        <Services />
        <section className="contact-summary">
          <div className="contact-box">
            <h2>Kontaktinformasjon</h2>
            <p><FaPhoneAlt /> +47 50 12 34 56</p>
            <p><FaEnvelope /> post@chsmarine.no</p>
            <p><FaMapMarkerAlt /> 1450 Nesoddtangen, Norge</p>
          </div>
          <div className="info-box">
            <h2>Trenger du rask hjelp?</h2>
            <p>
              CHS Marine tilbyr moderne marinservice, vedlikehold, og support for
              båt og industrimaskiner med dokumentert kvalitet.
            </p>
          </div>
        </section>
        <ContactForm onStatusChange={setStatus} status={status} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
