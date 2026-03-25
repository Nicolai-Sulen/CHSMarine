const services = [
  { title: 'Motorservice', description: 'Grundig motorjobb og diagnose, både innen- og utenbordsmotorer.' },
  { title: 'Elektronikk', description: 'Installering, oppgradering og feilsøking av navigasjon og sikkerhet.' },
  { title: 'Vinsjer og propeller', description: 'Montering og vedlikehold, balansering og utskiftning.' },
  { title: 'Kundesupport', description: 'Rask utrykning, support og små skipstjenester for driftstans' }
];

export default function Services() {
  return (
    <section className="services" id="services">
      <h2>Tjenester</h2>
      <div className="services-grid">
        {services.map((service) => (
          <article key={service.title} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
