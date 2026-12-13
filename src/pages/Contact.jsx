import { useState } from 'react';
import Seo from '../components/Seo';
import { config } from '../data/config';
import { listedCars } from '../data/inventory';
import { carName } from '../data/helpers';
import { whatsappLink, generalMessage } from '../data/whatsapp';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', car: '', message: '' });
  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  const send = (e) => {
    e.preventDefault();
    const text = [`Hello, my name is ${form.name}.`, `My phone number: ${form.phone}`,
      form.car && `I am interested in: ${form.car}`, form.message].filter(Boolean).join('\n');
    window.open(whatsappLink(text), '_blank', 'noopener');
  };

  return (
    <div className="wrap section">
      <Seo title="Contact us" description={`Contact ${config.businessName} by WhatsApp or phone about cars for sale in Namibia.`} />
      <h1>Contact us</h1>
      <div className="contact">
        <div>
          <a className="btn wa" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
          <dl>
            <div><dt>WhatsApp</dt><dd>{config.whatsappDisplay}</dd></div>
            <div><dt>Direct calls</dt><dd><a href={`tel:${config.phoneNumber}`}>{config.phoneDisplay}</a></dd></div>
            {config.email && <div><dt>Email</dt><dd><a href={`mailto:${config.email}`}>{config.email}</a></dd></div>}
            <div><dt>Location</dt><dd>{config.location}</dd></div>
            {config.hours && <div><dt>Hours</dt><dd>{config.hours}</dd></div>}
          </dl>
        </div>
        <form onSubmit={send} className="enquiry">
          <h2>Send an enquiry</h2>
          <label>Your name<input required autoComplete="name" {...bind('name')} /></label>
          <label>Your phone number<input required type="tel" autoComplete="tel" {...bind('phone')} /></label>
          <label>Car (optional)
            <select {...bind('car')}>
              <option value="">Not sure yet</option>
              {listedCars.map((c) => <option key={c.id} value={`${c.year} ${carName(c)} (ref ${c.id})`}>{c.year} {carName(c)}</option>)}
            </select>
          </label>
          <label>Message<textarea rows="4" {...bind('message')} /></label>
          <button className="btn">Continue in WhatsApp</button>
          <p className="fine">This opens WhatsApp with your message filled in. Press send there to reach us. We pass your details to the dealer to handle your enquiry.</p>
        </form>
      </div>
    </div>
  );
}
