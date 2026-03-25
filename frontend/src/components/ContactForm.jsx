import { useState } from 'react';
import { sendContact } from '../api';

export default function ContactForm({ status, onStatusChange }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    onStatusChange('loading');

    try {
      const result = await sendContact(form);
      onStatusChange('success: ' + result.message);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      onStatusChange('error: ' + (err.response?.data?.error || 'Serverfeil'));
    }
  };

  return (
    <section className="contact" id="contact">
      <h2>Kontakt oss</h2>
      <p>Send oss en melding og vi svarer samme dag.</p>
      <form onSubmit={handleSubmit}>
        <label>Navn</label>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Ditt navn" required />
        <label>E-post</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Din e-post" required />
        <label>Telefon</label>
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Telefon (valgfritt)" />
        <label>Melding</label>
        <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Hva kan vi hjelpe med?" />
        <button type="submit">Send</button>
      </form>
      {status && <div className={`status ${status.startsWith('success') ? 'success' : status.startsWith('error') ? 'error' : ''}`}>{status}</div>}
    </section>
  );
}
