import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useTitle } from '../lib/useTitle';
import '../styles/loading.css';

// The loading screen: a 5 second progress bar, then it opens the Home page.
export default function Loading() {
  useTitle('ForeverWale — Loading');
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(function () {
    const timer = setTimeout(function () { navigate('/'); }, 5000);
    return function () { clearTimeout(timer); };
  }, [navigate]);

  return (
    <div className="loading-page">
      <button type="button" className="theme-toggle" aria-label="Toggle dark mode"
        title="Toggle light / dark theme" onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
      <div className="loader-wrap">
        <p className="logo">Forever<span>Wale</span></p>
        <p className="eyebrow">Finding your forever&hellip;</p>
        <div className="bar-track">
          <div className="bar-fill"></div>
        </div>
        <p className="percent">Please wait&hellip;</p>
      </div>
    </div>
  );
}
