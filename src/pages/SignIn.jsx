import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageHero from '../components/PageHero';
import Alert from '../components/Alert';
import PasswordField from '../components/PasswordField';
import { useAuth } from '../context/AuthContext';
import { cleanMobile, passwordProblems } from '../lib/validation';
import { useTimeouts } from '../lib/useTimeouts';
import { useTitle } from '../lib/useTitle';

export default function SignIn() {
  useTitle('Sign In — ForeverWale');
  const { findUser, logIn, changePassword } = useAuth();
  const navigate = useNavigate();
  const later = useTimeouts();

  // Pre-fill the email if "Remember me" was ticked on Sign Up
  const [id, setId] = useState(function () { return localStorage.getItem('fw-prefill') || ''; });
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState(null);

  // Login button
  function handleSubmit(event) {
    event.preventDefault();

    const account = findUser(id, cleanMobile);
    if (!account || account.password !== password) {
      return setMessage({ text: 'Wrong email / mobile or password.', type: 'error' });
    }

    logIn(account, remember);
    setMessage({ text: 'Welcome back, ' + account.name.split(' ')[0] + '! Redirecting…', type: 'success' });

    // Go back to the page the user came from (if any), otherwise Home
    const back = sessionStorage.getItem('fw-return');
    sessionStorage.removeItem('fw-return');
    later(function () { navigate(back || '/'); }, 900);
  }

  // "Forgot password?" link.
  // A real site would e-mail a reset link; here we ask for a new password directly.
  function handleForgot(event) {
    event.preventDefault();

    const account = findUser(id, cleanMobile);
    if (!account) {
      return setMessage({ text: 'Type your registered email or mobile above, then click "Forgot password?".', type: 'error' });
    }

    const newPassword = window.prompt('Create a new password for ' + account.email +
      '\n(8+ characters, a capital letter, a small letter and a number)');
    if (newPassword === null) return;                      // user pressed Cancel

    const problems = passwordProblems(newPassword);
    if (problems.length > 0) {
      return setMessage({ text: 'New password needs: ' + problems.join(', ') + '.', type: 'error' });
    }

    changePassword(account.email, newPassword);
    setMessage({ text: 'Password changed. You can now sign in.', type: 'success' });
  }

  return (
    <>
      <PageHero eyebrow="Welcome back" title="Sign in to your account" crumb="Sign In"
        text="Pick up where you left off — your matches are waiting." />

      <section>
        <div className="auth-wrap">
          <div className="panel auth-card">
            <Alert message={message} />
            <form onSubmit={handleSubmit}>
              <div className="form-grid cols-2" style={{ marginBottom: '10px' }}>
                <div className="field full">
                  <label htmlFor="si-id">Email or Mobile Number</label>
                  <input type="text" id="si-id" value={id} onChange={function (e) { setId(e.target.value); }} required />
                </div>
                <PasswordField id="si-password" label="Password" value={password}
                  onChange={function (e) { setPassword(e.target.value); }} />
              </div>
              <div className="field-row-between">
                <label className="check-row">
                  <input type="checkbox" id="si-remember" checked={remember}
                    onChange={function (e) { setRemember(e.target.checked); }} />
                  Remember me
                </label>
                <a href="#" onClick={handleForgot}>Forgot password?</a>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-solid btn-block">Login</button>
              </div>
            </form>
            <p className="auth-switch">New to ForeverWale? <Link to="/signup">Sign Up</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
