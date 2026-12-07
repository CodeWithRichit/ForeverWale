import { Fragment, useEffect, useRef } from 'react';
import { initials, showHeight } from '../lib/validation';

// The "View Profile" pop-up. Closes with the ✕ button, the Esc key or a click on the dark area.
export default function ProfileModal({ profile, interestSent, onClose, onInterest }) {
  const closeButton = useRef(null);

  // Put the focus on the ✕ button when the pop-up opens
  useEffect(function () { closeButton.current.focus(); }, []);

  useEffect(function () {
    function onKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('keydown', onKey); };
  }, [onClose]);

  const rows = [
    ['Height', showHeight(profile.height)],
    ['Profession', profile.job],
    ['Education', profile.edu],
    ['Religion', profile.religion],
    ['Community', profile.caste],
    ['City', profile.city]
  ];

  return (
    <div className="modal" onClick={function (event) { if (event.target === event.currentTarget) onClose(); }}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="pm-name">
        <button type="button" className="modal-close" aria-label="Close" ref={closeButton} onClick={onClose}>&times;</button>
        <div className="modal-avatar">{initials(profile.name)}</div>
        <h2 id="pm-name">{profile.name}</h2>
        <p className="profile-meta">{profile.age} years · {profile.city}</p>
        <dl className="modal-details">
          {rows.map(function (row) {
            return (
              <Fragment key={row[0]}>
                <dt>{row[0]}</dt>
                <dd>{row[1]}</dd>
              </Fragment>
            );
          })}
        </dl>
        <p className="profile-bio">{profile.bio}</p>
        <button type="button" className="btn btn-solid btn-block" onClick={function () { onInterest(profile); }}>
          {interestSent ? 'Withdraw interest' : 'Send interest'}
        </button>
      </div>
    </div>
  );
}
