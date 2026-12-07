import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
  const onHome = useLocation().pathname === '/';

  function goToTrust(event) {
    event.preventDefault();
    const section = document.getElementById('trust');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <footer className="site-footer">
      <Link to="/" className="logo">Forever<span style={{ color: 'var(--rose)' }}>Wale</span></Link>
      <ul className="foot-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/find-matches">Find Matches</Link></li>
        <li><Link to="/post-your-details">Post Your Details</Link></li>
        <li><Link to="/about-us">About Us</Link></li>
        <li><Link to="/contact-us">Contact Us</Link></li>
        {onHome && <li><a href="#trust" onClick={goToTrust}>Trust &amp; safety</a></li>}
      </ul>
      <p className="copy">© 2026 ForeverWale. All rights reserved.</p>
    </footer>
  );
}
