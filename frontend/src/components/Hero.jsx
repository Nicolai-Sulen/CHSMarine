import { FaAnchor } from 'react-icons/fa';

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <h1>CHS Marine</h1>
        <p>Din heltidsleverandør for båt og maritim service</p>
        <a href="#contact" className="btn-primary">Be om tilbud</a>
      </div>
      <div className="hero-icon"><FaAnchor size={70} /></div>
    </header>
  );
}
