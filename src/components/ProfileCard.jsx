import { initials, showHeight } from '../lib/validation';

// One profile card in the Find Matches grid.
export default function ProfileCard({ profile, interestSent, onView, onInterest }) {
  return (
    <article className="profile-card">
      <div className="profile-photo" style={{ background: profile.gradient }}>
        <div className="avatar">{initials(profile.name)}</div>
        <span className="age-badge">{profile.age} yrs</span>
      </div>
      <div className="profile-body">
        <h3>{profile.name}</h3>
        <p className="profile-meta">{[showHeight(profile.height), profile.job, profile.city].join(' · ')}</p>
        <p className="profile-bio">{profile.bio}</p>
        <div className="profile-actions">
          <button type="button" className="btn" onClick={function () { onView(profile); }}>View Profile</button>
          <button type="button" className={'btn' + (interestSent ? '' : ' btn-solid')}
            onClick={function () { onInterest(profile); }}>
            {interestSent ? 'Interest sent ✓' : 'Interest'}
          </button>
        </div>
      </div>
    </article>
  );
}
