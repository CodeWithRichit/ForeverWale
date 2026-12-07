import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Alert from '../components/Alert';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../context/AuthContext';
import { cleanMobile, isValidMobile, passwordProblems } from '../lib/validation';
import { useTimeouts } from '../lib/useTimeouts';
import { useTitle } from '../lib/useTitle';

export default function SignUp() {
  useTitle('Sign Up — ForeverWale');
  const { users, addUser } = useAuth();
  const navigate = useNavigate();
  const later = useTimeouts();

  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', confirm: '', remember: false });
  const [message, setMessage] = useState(null);          // { text, type } shown above the form

  function change(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  // Live password check while typing
  const problems = passwordProblems(form.password);
  let hint = <span className="hint">At least 8 characters, with a capital letter, a small letter and a number.</span>;
  if (form.password !== '') {
    hint = problems.length === 0
      ? <span className="hint" style={{ color: '#2E6B3E' }}>Strong password ✓</span>
      : <span className="hint" style={{ color: 'var(--red)' }}>Still needs: {problems.join(', ')}</span>;
  }

  function error(text) {
    setMessage({ text: text, type: 'error' });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const mobile = cleanMobile(form.mobile);

    // Check everything, stop at the first problem
    if (name.length < 2) return error('Please enter your full name.');
    if (!isValidMobile(mobile)) return error('Enter a valid 10-digit mobile number.');
    if (problems.length > 0) return error('Password needs: ' + problems.join(', ') + '.');
    if (form.password !== form.confirm) return error('Passwords do not match.');
    if (users.some(function (u) { return u.email === email; })) {
      return error('This email is already registered. Please sign in.');
    }
    if (users.some(function (u) { return u.mobile === mobile; })) {
      return error('This mobile number is already registered.');
    }

    // All good: save the new account
    addUser({ name: name, email: email, mobile: mobile, password: form.password });

    // "Remember me" -> pre-fill the email on the Sign In page
    if (form.remember) localStorage.setItem('fw-prefill', email);

    setMessage({ text: 'Account created! Taking you to Sign In…', type: 'success' });
    later(function () { navigate('/signin'); }, 1200);
  }

  return (
    <>
      <PageHero eyebrow="Join ForeverWale" title="Create your account" crumb="Sign Up"
        text="It takes under five minutes. Your first matches follow within a day." />

      <section>
        <div className="auth-wrap">
          <div className="panel auth-card">
            <Alert message={message} />
            <form onSubmit={handleSubmit}>
              <div className="form-grid cols-2" style={{ marginBottom: '22px' }}>
                <div className="field full">
                  <label htmlFor="su-name">Full Name</label>
                  <input type="text" id="su-name" name="name" value={form.name} onChange={change} required />
                </div>
                <div className="field full">
                  <label htmlFor="su-email">Email</label>
                  <input type="email" id="su-email" name="email" value={form.email} onChange={change} required />
                </div>
                <div className="field full">
                  <label htmlFor="su-mobile">Mobile Number</label>
                  <input type="tel" id="su-mobile" name="mobile" value={form.mobile} onChange={change} required />
                </div>
                <PasswordField id="su-password" label="Password" value={form.password}
                  onChange={function (e) { setForm({ ...form, password: e.target.value }); }}>
                  {hint}
                </PasswordField>
                <PasswordField id="su-confirm" label="Confirm Password" value={form.confirm}
                  onChange={function (e) { setForm({ ...form, confirm: e.target.value }); }} />
              </div>
              <label className="check-row">
                <input type="checkbox" id="su-remember" name="remember" checked={form.remember} onChange={change} />
                Remember me on this device
              </label>
              <div className="form-actions">
                <button type="submit" className="btn btn-solid btn-block">Register</button>
              </div>
            </form>
            <p className="auth-switch">Already have an account? <Link to="/signin">Sign In</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
