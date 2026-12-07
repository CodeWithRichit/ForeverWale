import { Link } from 'react-router-dom';

// "Begin your story" band above the footer.
export default function CtaBand() {
  return (
    <div className="cta-band">
      <h2>Begin your story</h2>
      <p>Registration takes under five minutes. Your first matches follow within a day.</p>
      <Link to="/signup" className="btn">Register free</Link>
    </div>
  );
}
