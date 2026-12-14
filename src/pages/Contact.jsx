import { useState } from 'react';
import PageHero from '../components/PageHero';
import Alert from '../components/Alert';
import { useTitle } from '../lib/useTitle';

const EMPTY = { name: '', email: '', subject: '', message: '' };

// EmailJS REST API endpoint (we send a POST request to this address)
const EMAILJS_URL = 'https://api.emailjs.com/api/v1.0/email/send';

// Simple email pattern: something@something.something (no spaces)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INFO = [
  { icon: '☏', title: 'Phone', text: '+91 98765 43210' },
  { icon: '✉', title: 'Email', text: 'hello@foreverwale.com' },
  { icon: '⚑', title: 'Address', text: 'SCO 42, Sector 17, Chandigarh, India' }
];

// Checks the form and returns an error text, or '' when everything is fine.
// trim() removes spaces, so a field with only spaces counts as empty.
function validateForm(form) {
  const name = form.name.trim();
  const email = form.email.trim();
  const subject = form.subject.trim();
  const message = form.message.trim();

  if (!name || !email || !subject || !message) return 'Please fill in all the fields.';
  if (!EMAIL_PATTERN.test(email)) return 'Please enter a valid email address.';
  if (message.length < 10) return 'Please write a little more (at least 10 characters).';
  return '';
}

export default function Contact() {
  useTitle('Contact Us — ForeverWale');
  const [form, setForm] = useState(EMPTY);          // what the user has typed (controlled inputs)
  const [alertMessage, setAlertMessage] = useState(null); // { text, type } shown in the Alert box
  const [isSending, setIsSending] = useState(false); // true while the request is in progress

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  // async function: lets us use "await" to wait for the network request
  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return; // ignore a second click while a request is running

    // 1. Validation
    const problem = validateForm(form);
    if (problem) {
      return setAlertMessage({ text: problem, type: 'error' });
    }

    // 2. Read the EmailJS settings from the .env file
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS settings are missing. Check your .env file.');
      return setAlertMessage({ text: 'Failed to send message. Please try again.', type: 'error' });
    }

    // 3. Send the email
    setIsSending(true);
    setAlertMessage(null);

    try {
      // fetch() returns a Promise; "await" waits until the server replies.
      const response = await fetch(EMAILJS_URL, {
        method: 'POST', // POST = we are sending data to the server
        headers: { 'Content-Type': 'application/json' }, // the body is JSON text
        // JSON.stringify() converts the JavaScript object into a JSON string
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey, // EmailJS calls the public key "user_id" in the REST API
          template_params: {
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim()
          }
        })
      });

      // response.ok is true only for status codes 200-299
      if (!response.ok) {
        throw new Error('EmailJS replied with status ' + response.status);
      }

      setForm(EMPTY); // clear the form
      setAlertMessage({ text: 'Message sent successfully!', type: 'success' });
    } catch (error) {
      // Runs for network problems and for the error thrown above
      console.error('Sending the message failed:', error);
      setAlertMessage({ text: 'Failed to send message. Please try again.', type: 'error' });
    } finally {
      // Runs always (success or failure): enable the button again
      setIsSending(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="We'd love to hear from you" title="Contact Us" crumb="Contact Us"
        text="Questions about your profile, a match, or your privacy settings? Our team is here to help." />

      <section>
        <div className="wrap">
          <div className="contact-layout">
            <div className="panel">
              <Alert message={alertMessage} />
              {/* noValidate: our own validation shows the messages instead of the browser's pop-ups */}
              <form onSubmit={handleSubmit} noValidate>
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
                  <button type="submit" className="btn btn-solid" disabled={isSending}>
                    {isSending ? 'Sending...' : 'Send message'}
                  </button>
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
