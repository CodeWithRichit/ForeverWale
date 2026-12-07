import { Link } from 'react-router-dom';

// The small banner at the top of every inner page.
export default function PageHero({ eyebrow, title, text, crumb }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{text}</p>
        <p className="breadcrumb"><Link to="/">Home</Link> &nbsp;/&nbsp; {crumb}</p>
      </div>
    </section>
  );
}
