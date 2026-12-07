import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SectionHead from '../components/SectionHead';
import Stories from '../components/Stories';
import CtaBand from '../components/CtaBand';
import { useTitle } from '../lib/useTitle';

const STEPS = [
  { num: '01', title: 'Create a profile', text: "Share your story, your family, and what you're looking for — verified and private by default." },
  { num: '02', title: 'Receive matches', text: 'We surface compatible profiles based on community, values, and preferences you set.' },
  { num: '03', title: 'Connect, at your pace', text: 'Message, involve family, and take the conversation forward — entirely on your terms.' }
];

const TRUST = [
  { mark: '✓', title: 'Verified profiles', text: 'ID and family details checked before a profile goes live.' },
  { mark: '◐', title: 'Photo privacy', text: 'Choose exactly who can view your photos and contact details.' },
  { mark: '♥', title: 'Community-first', text: 'Filter by community, city, and values that matter to your family.' },
  { mark: '✦', title: 'No spam, ever', text: 'Every interest and message is from a genuine, verified profile.' }
];

export default function Home() {
  useTitle('ForeverWale — Find Your Forever');
  const navigate = useNavigate();

  // The four boxes of the search card
  const [search, setSearch] = useState({ gender: 'Bride', age: '21–26', community: '', city: '' });

  function change(event) {
    setSearch({ ...search, [event.target.name]: event.target.value });
  }

  // Sends the chosen options to the Find Matches page through the web address
  function handleSearch() {
    let community = search.community.trim();
    if (community.toLowerCase() === 'any') community = '';

    const params = new URLSearchParams({
      gender: search.gender,
      age: search.age,
      caste: community,
      city: search.city.trim()
    });
    navigate('/find-matches?' + params.toString());
  }

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="eyebrow">A meeting place for two families</p>
          <h1>Where <em>forever</em> quietly<br />begins</h1>
          <p className="sub">ForeverWale connects families and individuals looking for a life partner — thoughtfully,
            privately, and on your own terms.</p>

          <div className="search-card">
            <div className="field">
              <label htmlFor="looking-for">Looking for</label>
              <select id="looking-for" name="gender" value={search.gender} onChange={change}>
                <option>Bride</option>
                <option>Groom</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="age">Age range</label>
              <select id="age" name="age" value={search.age} onChange={change}>
                <option>21–26</option>
                <option>27–32</option>
                <option>33–38</option>
                <option>39+</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="community">Community</label>
              <input type="text" id="community" name="community" placeholder="e.g. Punjabi, Jain, Any"
                value={search.community} onChange={change} />
            </div>
            <div className="field">
              <label htmlFor="city">City</label>
              <input type="text" id="city" name="city" placeholder="e.g. Chandigarh"
                value={search.city} onChange={change} />
            </div>
            <button type="button" className="btn btn-solid" onClick={handleSearch}>Search matches</button>
          </div>
        </div>
      </section>

      <p className="divider" aria-hidden="true">❖</p>

      <section id="how">
        <div className="wrap">
          <SectionHead eyebrow="The process" title="Three quiet steps"
            text="No noise, no swiping. Just a considered path from profile to partner." />
          <div className="steps">
            {STEPS.map(function (step) {
              return (
                <div className="step" key={step.num}>
                  <p className="num">{step.num}</p>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Stories eyebrow="Real beginnings" />

      <p className="divider" aria-hidden="true">❖</p>

      <section id="trust">
        <div className="wrap">
          <SectionHead eyebrow="Why families trust us" title="Built around privacy" />
          <div className="trust">
            {TRUST.map(function (item) {
              return (
                <div className="trust-item" key={item.title}>
                  <p className="mark">{item.mark}</p>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
