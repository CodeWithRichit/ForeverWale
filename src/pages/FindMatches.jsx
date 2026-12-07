import { useCallback, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProfileCard from '../components/ProfileCard';
import ProfileModal from '../components/ProfileModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SAMPLE_PROFILES, POSTED_GRADIENT } from '../data/profiles';
import { load, save } from '../lib/storage';
import { ageInRange, toInches } from '../lib/validation';
import { useTitle } from '../lib/useTitle';

const EMPTY_FILTERS = {
  search: '', age: 'Any', gender: 'Any', religion: 'Any',
  caste: '', city: '', job: '', edu: '', height: ''
};

// Does one profile pass every filter?
function matches(profile, f) {
  const everything = [profile.name, profile.gender, profile.age, profile.religion, profile.caste,
    profile.city, profile.job, profile.edu, profile.height].join(' ').toLowerCase();

  return (
    everything.includes(f.search.trim().toLowerCase()) &&
    ageInRange(profile.age, f.age) &&
    (f.gender === 'Any' || profile.gender === f.gender) &&
    (f.religion === 'Any' || profile.religion === f.religion) &&
    profile.caste.toLowerCase().includes(f.caste.trim().toLowerCase()) &&
    profile.city.toLowerCase().includes(f.city.trim().toLowerCase()) &&
    profile.job.toLowerCase().includes(f.job.trim().toLowerCase()) &&
    profile.edu.toLowerCase().includes(f.edu.trim().toLowerCase()) &&
    profile.height >= toInches(f.height)
  );
}

export default function FindMatches() {
  useTitle('Find Matches — ForeverWale');
  const { user, requireLogin } = useAuth();
  const toast = useToast();
  const [params] = useSearchParams();
  const countRef = useRef(null);

  // Sample profiles + the ones people posted on "Post Your Details"
  const [profiles] = useState(function () {
    const posted = load('fw-profiles', [])
      .filter(function (p) { return p.name && p.age; })
      .map(function (p) { return { ...p, gradient: POSTED_GRADIENT }; });
    return [...SAMPLE_PROFILES, ...posted];
  });

  // Fill the filters from the Home page search (web address like ?gender=Bride&city=Delhi)
  const [filters, setFilters] = useState(function () {
    return {
      ...EMPTY_FILTERS,
      gender: params.get('gender') || 'Any',
      age: params.get('age') || 'Any',
      caste: params.get('caste') || '',
      city: params.get('city') || ''
    };
  });

  const [openProfile, setOpenProfile] = useState(null);   // the profile shown in the pop-up

  // Names of the profiles this user sent an interest to (saved under their own email)
  const interestKey = user ? 'fw-interests-' + user.email : null;
  const sent = interestKey ? load(interestKey, []) : [];
  const [, refresh] = useState(0);                      // changing it redraws the page after saving

  const closeProfile = useCallback(function () { setOpenProfile(null); }, []);

  function change(event) {
    setFilters({ ...filters, [event.target.name]: event.target.value });
  }

  const shown = profiles.filter(function (p) { return matches(p, filters); });

  // Click once to send, click again to withdraw
  function toggleInterest(profile) {
    if (!requireLogin('Please sign in to send an interest.')) return;

    let next;
    if (sent.includes(profile.name)) {
      next = sent.filter(function (name) { return name !== profile.name; });
      toast('Interest withdrawn.');
    } else {
      next = [...sent, profile.name];
      toast('Interest sent to ' + profile.name + '!');
    }
    save(interestKey, next);
    refresh(function (n) { return n + 1; });
  }

  function handleSubmit(event) {
    event.preventDefault();      // results already update while typing; just scroll to them
    countRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <PageHero eyebrow="Browse profiles" title="Find your matches" crumb="Find Matches"
        text="Search and filter verified profiles by community, city, education, and more." />

      <section>
        <div className="wrap">
          <form className="search-toolbar" onSubmit={handleSubmit}>
            <div className="field search-main">
              <label htmlFor="fm-search">Search by name, community, or keyword</label>
              <input type="text" id="fm-search" name="search" placeholder="e.g. Riya, Punjabi, Software Engineer"
                value={filters.search} onChange={change} />
            </div>

            <div className="filters-grid">
              <div className="field">
                <label htmlFor="f-age">Age</label>
                <select id="f-age" name="age" value={filters.age} onChange={change}>
                  <option>Any</option>
                  <option>21–26</option>
                  <option>27–32</option>
                  <option>33–38</option>
                  <option>39+</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-gender">Gender</label>
                <select id="f-gender" name="gender" value={filters.gender} onChange={change}>
                  <option>Any</option>
                  <option>Bride</option>
                  <option>Groom</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-religion">Religion</label>
                <select id="f-religion" name="religion" value={filters.religion} onChange={change}>
                  <option>Any</option>
                  <option>Hindu</option>
                  <option>Sikh</option>
                  <option>Muslim</option>
                  <option>Christian</option>
                  <option>Jain</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-caste">Caste</label>
                <input type="text" id="f-caste" name="caste" placeholder="Any" value={filters.caste} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="f-city">City</label>
                <input type="text" id="f-city" name="city" placeholder="e.g. Chandigarh" value={filters.city} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="f-occupation">Occupation</label>
                <input type="text" id="f-occupation" name="job" placeholder="e.g. Doctor" value={filters.job} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="f-education">Education</label>
                <input type="text" id="f-education" name="edu" placeholder="e.g. MBA" value={filters.edu} onChange={change} />
              </div>
              <div className="field">
                <label htmlFor="f-height">Height</label>
                <input type="text" id="f-height" name="height" placeholder="e.g. 5 ft 4 in+" value={filters.height} onChange={change} />
              </div>
            </div>

            <div className="form-actions" style={{ marginTop: '26px' }}>
              <button type="submit" className="btn btn-solid">Search matches</button>
              <button type="button" className="btn" onClick={function () { setFilters(EMPTY_FILTERS); }}>Clear filters</button>
            </div>
          </form>

          <p className="result-count" aria-live="polite" ref={countRef}>
            Showing {shown.length} of {profiles.length} profiles
          </p>

          <div className="profile-grid">
            {shown.map(function (profile) {
              return (
                <ProfileCard key={profile.name + profile.age} profile={profile}
                  interestSent={sent.includes(profile.name)}
                  onView={setOpenProfile} onInterest={toggleInterest} />
              );
            })}
          </div>

          {shown.length === 0 && (
            <p className="no-results">No profiles match your search. Try clearing a filter.</p>
          )}
        </div>
      </section>

      {openProfile && (
        <ProfileModal profile={openProfile} interestSent={sent.includes(openProfile.name)}
          onClose={closeProfile} onInterest={toggleInterest} />
      )}
    </>
  );
}
