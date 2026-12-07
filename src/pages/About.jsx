import PageHero from '../components/PageHero';
import SectionHead from '../components/SectionHead';
import Stories from '../components/Stories';
import CtaBand from '../components/CtaBand';
import { useTitle } from '../lib/useTitle';

const FEATURES = [
  { icon: '✓', title: 'Verified Profiles', text: 'ID and family details are checked by our team before any profile is published.' },
  { icon: '◐', title: 'Complete Privacy', text: 'You choose exactly who can view your photos, contact details, and full profile.' },
  { icon: '♥', title: 'Community-First Matching', text: 'Filter by community, city, education, and the values that matter most to your family.' },
  { icon: '✦', title: 'No Spam, Ever', text: 'Every interest and message comes from a genuine, verified member — nothing else.' },
  { icon: '☏', title: 'Dedicated Support', text: 'A real team is available to guide your family through every step of the process.' },
  { icon: '✎', title: 'Thoughtful Design', text: 'An elegant, uncluttered experience built for a decision this important.' }
];

const VALUES = [
  { icon: '◆', title: 'Respect', text: 'Every family and every profile is treated with dignity, regardless of background.' },
  { icon: '◈', title: 'Transparency', text: 'Clear information, honest matches, and no hidden terms — for every member.' },
  { icon: '❖', title: 'Trust', text: 'Privacy and verification are built into everything we do, not added as an afterthought.' }
];

// A grid of icon cards (used twice on this page)
function IconGrid({ items }) {
  return (
    <div className="value-grid">
      {items.map(function (item) {
        return (
          <div className="icon-card" key={item.title}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function About() {
  useTitle('About Us — ForeverWale');

  return (
    <>
      <PageHero eyebrow="Our story" title="About ForeverWale" crumb="About Us"
        text="A meeting place for two families — built on trust, privacy, and a genuinely human approach to matchmaking." />

      <section>
        <div className="wrap">
          <div className="mission-block">
            <div>
              <p className="eyebrow">Our Mission</p>
              <h2 style={{ marginBottom: '16px' }}>Helping families find each other, unhurried</h2>
              <p style={{ color: '#5c4e51', marginBottom: '14px' }}>ForeverWale exists to make the search for a life partner feel considered rather than chaotic. We bring families together around shared values, verified information, and genuine intent — not endless swiping.</p>
              <p style={{ color: '#5c4e51' }}>Every profile is reviewed by our team before it goes live, and every family stays in control of who can see their details and photos.</p>
            </div>
            <img src="https://images.unsplash.com/photo-1756190564669-215843660e93?fm=jpg&q=80&w=1200&auto=format&fit=crop"
              alt="A couple in traditional wedding attire holding hands" />
          </div>
        </div>
      </section>

      <p className="divider" aria-hidden="true">❖</p>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Why choose us" title="What sets ForeverWale apart" />
          <IconGrid items={FEATURES} />
        </div>
      </section>

      <Stories eyebrow="Success stories" />

      <p className="divider" aria-hidden="true">❖</p>

      <section>
        <div className="wrap">
          <SectionHead eyebrow="Our values" title="What we stand for" />
          <IconGrid items={VALUES} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
