import SectionHead from './SectionHead';

const STORIES = [
  { names: 'Riya & Aman', meta: 'Married March 2026 · Delhi',
    quote: '"Our families connected within a week of registering. Everything felt unhurried."' },
  { names: 'Simran & Karan', meta: 'Married January 2026 · Chandigarh',
    quote: '"We appreciated how much control we had over who could see our profile."' },
  { names: 'Priya & Nikhil', meta: 'Married November 2025 · Mumbai',
    quote: '"What started as a family search turned into the easiest decision we made together."' }
];

// "Recently married" section — used on Home and About Us.
export default function Stories({ eyebrow }) {
  return (
    <section className="stories" id={eyebrow === 'Real beginnings' ? 'stories' : undefined}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title="Recently married, here"
          text="A few of the families who found each other through ForeverWale." />
        <div className="story-grid">
          {STORIES.map(function (story) {
            return (
              <div className="story-card" key={story.names}>
                <h3>{story.names}</h3>
                <span className="meta">{story.meta}</span>
                <p className="quote">{story.quote}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
