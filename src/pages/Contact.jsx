import { useState } from 'react';
import PageHero from '../components/PageHero';
import Alert from '../components/Alert';
import { load, save } from '../lib/storage';
import { useTitle } from '../lib/useTitle';

const EMPTY = { name: '', email: '', subject: '', message: '' };

const INFO = [
  { icon: '☏', title: 'Phone', text: '+91 98765 43210' },
  { icon: '✉', title: 'Email', text: 'hello@foreverwale.com' },
  { icon: '⚑', title: 'Address', text: 'SCO 42, Sector 17, Chandigarh, India' }
];

export default function Contact() {
  useTitle('Contact Us — ForeverWale');
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState(null);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const text = form.message.trim();
    if (text.length < 10) {
      return setMessage({ text: 'Please write a little more (at least 10 characters).', type: 'error' });
    }

    // Keep the message in the browser (a real site would e-mail it or store it on a server)
    const messages = load('fw-messages', []);
    messages.push({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: text,
      date: new Date().toLocaleString()
    });
    save('fw-messages', messages);

    setForm(EMPTY);
    setMessage({ text: 'Thank you! We will reply within 24 hours.', type: 'success' });
  }

  return (
    <>
      <PageHero eyebrow="We'd love to hear from you" title="Contact Us" crumb="Contact Us"
        text="Questions about your profile, a match, or your privacy settings? Our team is here to help." />

      <section>
        <div className="wrap">
          <div className="contact-layout">
            <div className="panel">
              <Alert message={message} />
              <form onSubmit={handleSubmit}>
                <div className="form-grid cols-2">
                  <div className="field">
                    <label htmlFor="c-name">Name</label>
                    <input type="text" id="c-name" name="name" value={form.name} onChange={change} required />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Email</label>
                    <input type="email" id="c-email" name="email" value={form.email} onChange={change} required />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-subject">Subject</label>
                    <input type="text" id="c-subject" name="subject" value={form.subject} onChange={change} required />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-message">Message</label>
                    <textarea id="c-message" name="message" value={form.message} onChange={change} required />
                  </div>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-solid">Send message</button>
                </div>
              </form>
            </div>

            <div>
              <div className="contact-info">
                {INFO.map(function (item) {
                  return (
                    <div className="icon-card" key={item.title}>
                      <div className="icon">{item.icon}</div>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                className="map-placeholder"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  height: '300px'
                }}
              >
                <iframe
                  title="ForeverWale Office Location"
                  src="https://maps.google.com/maps?q=Sector%2017%20Chandigarh%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
